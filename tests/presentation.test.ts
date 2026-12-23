import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cleanCommentary,cleanReport} from '../shared/presentation.js';
test('commentary keeps text evidence and removes process disclaimers',()=>{
 const text='并列短句形成克制的节奏。所有引号内文字均取自改写文本。词汇说明是定性评估，不是官方 CEFR 等级；解释以中文为主。';
 assert.equal(cleanCommentary(text),'并列短句形成克制的节奏。');
 assert.equal(cleanCommentary('本回答仅为风格化仿写与教学标注，不是狄更斯原文或引文；长句中的分号连接两个叙事层次。'),'长句中的分号连接两个叙事层次。');
});
test('nested report cleaning preserves exact quotations and original prose',()=>{
 const output=cleanReport({text:'The word AI appears in this input.',annotations:[{quote:'AI',explanation:'这是中性名词。AI 输出需要复核。'}],formNote:'本工具用于教学辅助。'});
 assert.equal(output.text,'The word AI appears in this input.');assert.equal(output.annotations[0].quote,'AI');assert.equal(output.annotations[0].explanation,'这是中性名词。');assert.equal(output.formNote,'');
});
