import express from 'express';
import session from 'cookie-session';
import bcrypt from 'bcryptjs';
import helmet from 'helmet';
import {rateLimit} from 'express-rate-limit';
import {z} from 'zod';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {inputText,styleKey,formatKey,rewriteSchema,analysisSchema,matrixSchema,validateRewrite,validateAnalysis,validateMatrix} from '../shared/contracts.js';
import {rewritePrompt,analysisPrompt,matrixPrompt} from './prompts.js';
import {generate,AppError,type ModelConfig} from './model.js';
import {styleExamples,analysisExample,matrixExample,exampleSpeech,exampleInput,exampleMotion} from '../shared/examples.js';
export type Config={kind:'style'|'debate';username:string;passwordHash:string;sessionSecret:string;secure:boolean;trustProxy:number;maxConcurrent:number;model:ModelConfig;rateMax?:number;loginMax?:number};
export function createApp(config:Config,transport:typeof fetch=fetch){
 if(!config.username||!/^\$2[aby]\$/.test(config.passwordHash)||config.sessionSecret.length<32)throw new Error('请配置 APP_USERNAME、有效 bcrypt APP_PASSWORD_HASH 和至少 32 字符的 SESSION_SECRET');
 const app=express();app.disable('x-powered-by');app.set('trust proxy',config.trustProxy);
 app.use(helmet({contentSecurityPolicy:{directives:{'script-src':["'self'"],'upgrade-insecure-requests':config.secure?[]:null}},strictTransportSecurity:config.secure?undefined:false}));
 app.use('/api',(_req,res,next)=>{res.setHeader('Cache-Control','no-store');next();});
 app.use(express.json({limit:'48kb'}));
 app.use('/api',(req,res,next)=>{if(req.method==='POST'){const origin=req.get('origin');if(origin&&origin!==req.protocol+'://'+req.get('host'))return res.status(403).json({error:'请求来源不匹配，请从本站操作'});if(!req.is('application/json'))return res.status(415).json({error:'请使用 JSON 请求'});}next();});
 app.use(session({name:config.kind==='style'?'parallel.sid':'argument.sid',keys:[config.sessionSecret],httpOnly:true,sameSite:'strict',secure:config.secure,maxAge:4*60*60*1000}));
 const authenticated=(req:express.Request)=>req.session?.user===config.username&&typeof req.session?.expires==='number'&&req.session.expires>Date.now();
 app.get('/api/health',(_req,res)=>res.json({status:'ok',project:config.kind}));
 app.get('/api/auth/session',(req,res)=>res.json({authenticated:authenticated(req),modelConfigured:!!config.model.key&&!!config.model.model}));
 const loginLimit=rateLimit({windowMs:15*60*1000,limit:config.loginMax??10,standardHeaders:'draft-8',legacyHeaders:false,skipSuccessfulRequests:true,message:{error:'登录尝试过多，请 15 分钟后重试'}});
 app.post('/api/auth/login',loginLimit,async(req,res)=>{const parsed=z.object({username:z.string().max(100),password:z.string().max(200)}).safeParse(req.body);if(!parsed.success)return res.status(400).json({error:'请输入账号和密码'});const valid=await bcrypt.compare(parsed.data.password,config.passwordHash);if(!valid||parsed.data.username!==config.username)return res.status(401).json({error:'账号或密码错误'});req.session={user:config.username,expires:Date.now()+4*60*60*1000};res.json({ok:true});});
 app.post('/api/auth/logout',(req,res)=>{req.session=null;res.json({ok:true});});
 app.use('/api',(req,res,next)=>authenticated(req)?next():res.status(401).json({error:'请先登录'}));
 app.get('/api/examples',(_req,res)=>res.json(config.kind==='style'?{input:exampleInput,results:styleExamples}:{speech:exampleSpeech,motion:exampleMotion,analysis:analysisExample,matrix:matrixExample}));
 const generationLimit=rateLimit({windowMs:60*1000,limit:config.rateMax??12,standardHeaders:'draft-8',legacyHeaders:false,message:{error:'生成过于频繁，请一分钟后重试'}});
 let active=0;
 const capacity:express.RequestHandler=(_req,res,next)=>{if(active>=config.maxConcurrent)return res.status(429).json({error:'当前生成任务较多，请稍后重试'});active++;let released=false;res.on('finish',()=>{if(!released){active--;released=true}});res.locals.release=()=>{if(!released){active--;released=true}};next();};
 if(config.kind==='style')app.post('/api/rewrite',generationLimit,capacity,async(req,res)=>{const {text,style}=z.object({text:inputText,style:styleKey}).parse(req.body);try{res.json(await generate(config.model,rewritePrompt(style),text,rewriteSchema,v=>validateRewrite(v,style),transport));}finally{res.locals.release();}});
 if(config.kind==='debate'){
 app.post('/api/analyze',generationLimit,capacity,async(req,res)=>{const {text,format}=z.object({text:inputText,format:formatKey}).parse(req.body);try{res.json(await generate(config.model,analysisPrompt(format),text,analysisSchema,v=>validateAnalysis(v,text),transport));}finally{res.locals.release();}});
 app.post('/api/matrix',generationLimit,capacity,async(req,res)=>{const {text,format}=z.object({text:inputText,format:formatKey}).parse(req.body);try{res.json(await generate(config.model,matrixPrompt(format),text,matrixSchema,v=>validateMatrix(v,format),transport));}finally{res.locals.release();}});
 }
 app.use('/api',(_req,res)=>res.status(404).json({error:'接口不存在'}));
 const dist=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../dist');
 app.use(express.static(dist));app.get('/{*path}',(_req,res)=>res.sendFile(path.join(dist,'index.html')));
 app.use((err:unknown,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{res.locals.release?.();if(err instanceof z.ZodError)return res.status(400).json({error:err.issues[0]?.message==='Required'?'请输入完整内容':err.issues[0]?.message||'输入无效'});if(err instanceof AppError)return res.status(err.status).json({error:err.message});if((err as {type?:string}).type==='entity.too.large')return res.status(413).json({error:'输入内容过大'});if(err instanceof SyntaxError)return res.status(400).json({error:'JSON 格式无效'});res.status(500).json({error:'服务暂时异常，请稍后重试'});});
 return app;
}
