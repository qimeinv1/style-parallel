import {z} from 'zod';
export class AppError extends Error{constructor(public status:number,message:string){super(message)}}
export type ModelConfig={baseUrl:string;model:string;key:string;timeout:number};
export async function generate<T>(config:ModelConfig,system:string,text:string,schema:z.ZodType<T>,validate:(v:T)=>T,transport:typeof fetch=fetch):Promise<T>{
 if(!config.key||!config.model)throw new AppError(503,'模型尚未配置，请联系管理员。教学示例仍可使用。');
 let url:URL;try{url=new URL(config.baseUrl.replace(/\/+$/,'')+'/chat/completions');if(!['http:','https:'].includes(url.protocol)||url.username||url.password)throw 0}catch{throw new AppError(503,'模型接口配置无效');}
 for(let attempt=0;attempt<2;attempt++){
  let response:Response;try{response=await transport(url,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+config.key},body:JSON.stringify({model:config.model,messages:[{role:'system',content:system+(attempt?' Previous output failed validation. Recheck JSON fields, exact quotes, counts and line breaks.':'')},{role:'user',content:JSON.stringify({input:text})}],response_format:{type:'json_object'},max_tokens:6500,stream:false}),signal:AbortSignal.timeout(config.timeout)});}catch{throw new AppError(504,'模型连接失败或超时，请稍后重试');}
  if(!response.ok){await response.body?.cancel();throw new AppError(response.status===429?429:502,response.status===429?'模型服务繁忙或额度受限，请稍后重试':'模型服务暂时不可用，请联系管理员检查配置');}
  try{const body=await response.json() as {choices?:{finish_reason?:string;message?:{content?:unknown}}[]};const c=body.choices?.[0];if(c?.finish_reason!=='stop'||typeof c.message?.content!=='string'||!c.message.content.trim())throw 0;const data=schema.parse(JSON.parse(c.message.content));return validate(data);}catch{if(attempt===1)throw new AppError(502,'模型结果未通过结构或引用校验，请重新生成');}
 }
 throw new AppError(502,'模型结果无效');
}
