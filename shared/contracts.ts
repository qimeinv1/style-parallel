import { z } from 'zod';
export const styles = {
 shakespeare:{name:'莎士比亚十四行诗',en:'Shakespearean sonnet',tag:'14 行诗 · 意象与韵律',description:'十四行、交替韵与收束对句，观察意象如何承载情绪。'},
 hemingway:{name:'海明威极简',en:'Hemingway minimalism',tag:'短句 · 具体动作',description:'以常用词和克制的叙述，将情绪留在字里行间。'},
 dickens:{name:'狄更斯繁复',en:'Dickensian prose',tag:'长句 · 社会观察',description:'层叠句法与细节描写，让人物置身社会环境。'},
 news:{name:'现代新闻体',en:'Modern news report',tag:'导语 · 客观归因',description:'信息优先，区分已知事实、观点与尚缺的信息。'}
} as const;
export const styleKey=z.enum(['shakespeare','hemingway','dickens','news']);
export type StyleKey=z.infer<typeof styleKey>;
const s=z.string().trim().min(1).max(8000);
export const inputText=z.string().trim().min(5,'请输入至少 5 个字符').max(6000,'最多输入 6000 个字符');
export const annotation=z.object({category:z.enum(['rhetoric','syntax','vocabulary']),term:s,quote:s,explanation:s});
export const rewriteSchema=z.object({text:s,explanation:s,annotations:z.array(annotation).min(3).max(12),formNote:s});
export type Rewrite=z.infer<typeof rewriteSchema>;
export const strategy=z.object({target:z.enum(['premise','logic','conclusion']),point:s,english:s,explanation:s});
export const analysisSchema=z.object({verdict:z.enum(['fallacies_found','no_clear_fallacy','insufficient_context']),summary:s,fallacies:z.array(z.object({type:s,quote:s,explanation:s,qualification:s})).max(12),strategies:z.array(strategy).length(3),formatAdvice:s});
export type Analysis=z.infer<typeof analysisSchema>;
export const formats={BP:{name:'BP 英国议会制',roles:[['PM','首相：界定辩题与开篇立论'],['LO','反对党领袖：回应定义与建立反方立场'],['DPM','副首相：重建立场并发展论证'],['DLO','副反对党领袖：回应与拓展反方论证'],['MG','政府议员：提出与开篇队区分的延伸'],['MO','反对党议员：提出反方延伸'],['GW','政府党鞭：围绕交锋进行比较总结'],['OW','反对党党鞭：比较交锋并总结反方贡献']]},AP:{name:'AP 亚洲议会制',roles:[['PM','首相：定义与正方立论'],['LO','反对党领袖：回应与反方立论'],['DPM','副首相：反驳与发展正方论证'],['DLO','副反对党领袖：反驳与发展反方论证'],['GW','政府党鞭：归纳交锋与比较影响'],['OW','反对党党鞭：归纳交锋与比较影响'],['GR','正方总结陈词：由第一或第二位辩手作全局比较'],['OR','反方总结陈词：由第一或第二位辩手作全局比较']]}} as const;
export const formatKey=z.enum(['BP','AP']); export type FormatKey=z.infer<typeof formatKey>;
export const argument=z.object({claim:s,reasoning:s,supportType:z.enum(['example','reasoning','unverified_fact']),support:s,counterargument:s,response:s});
export const matrixSchema=z.object({definition:s,pro:z.array(argument).min(3).max(5),con:z.array(argument).min(3).max(5),clashes:z.array(s).min(2).max(5),roleNotes:z.array(z.object({role:s,advice:s})).length(8)});
export type Matrix=z.infer<typeof matrixSchema>;
export const templates=[
 {label:'质疑前提',english:'Your argument rests on the assumption that ____. What evidence establishes that assumption?',zh:'指出对方依赖的前提，并要求证明。'},
 {label:'指出逻辑跳跃',english:'Even if we accept ____, it does not follow that ____. The missing link is ____.',zh:'区分接受前提与接受结论，指出缺失的推理环节。'},
 {label:'澄清立场',english:'Our claim is not that ____, but that ____. The distinction matters because ____.',zh:'纠正被歪曲的立场，明确真正的主张。'},
 {label:'比较影响',english:'The decisive question is which side better protects ____. On probability, scale, and reversibility, our case is stronger because ____.',zh:'从发生概率、规模与可逆性比较双方影响。'},
 {label:'提出替代解释',english:'An alternative explanation is ____. Without ruling it out, the proposed causal claim remains unproven.',zh:'提供另一种解释，检验因果关系是否成立。'}
];
export function locate(source:string,quote:string){const start=source.indexOf(quote);return start<0?null:{start,end:start+quote.length};}
export function validateRewrite(data:Rewrite,key:StyleKey){
 if(key==='shakespeare'&&data.text.split(/\r?\n/).filter(x=>x.trim()).length!==14)throw new Error('Sonnet must have 14 non-empty lines');
 for(const category of ['rhetoric','syntax','vocabulary'])if(!data.annotations.some(a=>a.category===category))throw new Error('Missing annotation category');
 for(const a of data.annotations)if(!locate(data.text,a.quote))throw new Error('Quote not in rewrite');
 return data;
}
export function validateAnalysis(data:Analysis,source:string){
 const expected=['premise','logic','conclusion'];if(!expected.every(k=>data.strategies.filter(s=>s.target===k).length===1))throw new Error('Missing unique strategy targets');
 if((data.verdict==='fallacies_found')!==(data.fallacies.length>0))throw new Error('Verdict inconsistent');
 for(const f of data.fallacies)if(!locate(source,f.quote))throw new Error('Quote not in source');return data;
}
export function validateMatrix(data:Matrix,format:FormatKey){const required=formats[format].roles.map(r=>r[0]);if(!required.every(k=>data.roleNotes.filter(r=>r.role===k).length===1))throw new Error('Incorrect role notes');return data;}
