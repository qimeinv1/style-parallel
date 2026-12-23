import 'dotenv/config';
import {createApp} from './app.js';
const number=(key:string,fallback:number)=>{const n=Number(process.env[key]||fallback);if(!Number.isInteger(n)||n<0)throw new Error(key+' 配置无效');return n};
const app=createApp({kind:'style',username:process.env.APP_USERNAME||'',passwordHash:process.env.APP_PASSWORD_HASH||'',sessionSecret:process.env.SESSION_SECRET||'',secure:process.env.COOKIE_SECURE==='true',trustProxy:number('TRUST_PROXY',0),maxConcurrent:Math.max(1,number('MAX_CONCURRENT',4)),model:{baseUrl:process.env.DEEPSEEK_BASE_URL||'https://api.deepseek.com',model:process.env.DEEPSEEK_MODEL||'',key:process.env.DEEPSEEK_API_KEY||'',timeout:Math.max(1000,number('MODEL_TIMEOUT_MS',90000))}});
app.listen(number('PORT',3000),'0.0.0.0',()=>console.log('style-parallel 服务已启动'));
