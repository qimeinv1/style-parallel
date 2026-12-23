/** Remove tool self-description while preserving evidence about the actual text. */
export function cleanCommentary(text:string):string{
 return text.split(/(?<=[。！？；;])\s*/u).filter(sentence=>!/(?:DeepSeek|\bCEFR\b|\bAI\b|人工智能|本回答|本工具|模型(?:生成|输出|判断)|教学(?:用途|辅助|目的|标注)|官方.*(?:等级|评级)|权威.*(?:评级|等级)|不是.*(?:原文|引文)|并非.*(?:原文|引文)|所有.*(?:引号|quote|引文)|引文均|术语.*(?:中英|双语)|解释.*(?:中文为主|以中文)|定性(?:评估|判断|描述)|不构成.*评级|不保证.*格律|结果需.*(?:复核|判断)|发送给.*服务商)/iu.test(sentence)).join('').trim();
}
const explanationKeys=new Set(['explanation','formNote','qualification','summary','formatAdvice','definition','advice','point']);
export function cleanReport<T>(value:T):T{if(Array.isArray(value))return value.map(v=>cleanReport(v)) as T;if(value&&typeof value==='object'){return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,typeof v==='string'&&explanationKeys.has(k)?cleanCommentary(v):cleanReport(v)])) as T;}return value;}
