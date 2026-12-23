import 'dotenv/config';
import request from 'supertest';
import {writeFile,mkdir,readFile,unlink} from 'node:fs/promises';
import {createApp} from '../server/app.js';
import {exampleInput,exampleSpeech,exampleMotion} from '../shared/examples.js';
const kind=process.cwd().endsWith('debate-coach')?'debate':'style';
const app=createApp({kind,username:process.env.APP_USERNAME!,passwordHash:process.env.APP_PASSWORD_HASH!,sessionSecret:process.env.SESSION_SECRET!,secure:false,trustProxy:0,maxConcurrent:4,rateMax:100,model:{baseUrl:process.env.DEEPSEEK_BASE_URL!,key:process.env.DEEPSEEK_API_KEY!,model:process.env.DEEPSEEK_MODEL!,timeout:90000}});
const loginPassword=(await readFile('.local/live-password','utf8')).trim(); await unlink('.local/live-password');
const agent=request.agent(app);await agent.post('/api/auth/login').send({username:process.env.APP_USERNAME,password:loginPassword}).expect(200);
const tasks=kind==='style'?['shakespeare','hemingway','dickens','news'].map(style=>({name:style,path:'/api/rewrite',body:{text:exampleInput,style}})):[
{name:'false-dilemma',path:'/api/analyze',body:{text:exampleSpeech,format:'BP'}},
{name:'straw-man',path:'/api/analyze',body:{text:'My opponent proposes limiting homework to one hour a day. So she wants students to stop studying altogether. We must reject her plan to abolish education.',format:'BP'}},
{name:'ad-hominem',path:'/api/analyze',body:{text:'You should reject his proposal for a school library because he is an unpleasant person. His character alone proves that the library would be useless.',format:'AP'}},
{name:'slippery-slope',path:'/api/analyze',body:{text:'If we let students submit one assignment a day late, soon all deadlines will disappear, then nobody will study, and finally the entire education system will collapse. There is no evidence needed for these inevitable steps.',format:'AP'}},
{name:'sound-argument',path:'/api/analyze',body:{text:'All students enrolled in this course must submit an essay. Maya is enrolled in this course. Therefore, Maya must submit an essay.',format:'BP'}},
{name:'insufficient-context',path:'/api/analyze',body:{text:'Therefore, we should reject it.',format:'BP'}},
{name:'BP-matrix',path:'/api/matrix',body:{text:exampleMotion,format:'BP'}},
{name:'AP-matrix',path:'/api/matrix',body:{text:exampleMotion,format:'AP'}}];
const report:any[]=[];for(let i=0;i<tasks.length;i+=4){await Promise.all(tasks.slice(i,i+4).map(async task=>{const start=Date.now();const r=await agent.post(task.path).send(task.body);report.push({name:task.name,input:task.body,status:r.status,ms:Date.now()-start,result:r.body});console.log(task.name+': HTTP '+r.status+' '+(Date.now()-start)+'ms'+(r.body.verdict?' '+r.body.verdict:''));}));}
await mkdir('.local',{recursive:true});await writeFile('.local/live-check.json',JSON.stringify(report,null,2));if(report.some(r=>r.status!==200))process.exitCode=1;
