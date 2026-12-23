import type {Rewrite,StyleKey,Analysis,Matrix} from './contracts.js';
export const exampleInput="I walked home in the rain. The streets were quiet. I missed my friend, but I hoped we would meet again.";
export const exampleSpeech="Either we ban all phones at school, or students will never learn anything. Anyone who disagrees is just lazy.";
export const exampleMotion="This House would ban smartphones in secondary schools.";
export const styleExamples:Record<StyleKey,Rewrite>={
  "shakespeare": {
    "text": "When rain draws silver threads across the night,\nI take the road that leads me home alone;\nThe windows hold their little worlds of light,\nAnd every silent step recalls thine own.\nThe empty street becomes a patient sea,\nIts stones remember footsteps now apart;\nThough distance keeps thy gentle voice from me,\nThy name still warms the chambers of my heart.\nI count no stars beneath this cloak of rain,\nYet hope keeps watch where darker shadows lie;\nThe road shall bring our wandering paths again,\nAs morning lifts its lantern to the sky.\nTill then, let rain fall softly on the stone;\nI walk toward home, but never walk alone.",
    "explanation": "以海洋与心室的意象具象化思念，并用末尾对句收束“独行而不孤独”的转折。",
    "annotations": [
      {
        "category": "rhetoric",
        "term": "Personification / metaphor 拟人或隐喻",
        "quote": "The empty street becomes a patient sea",
        "explanation": "用具体语言体现文体特征，可在上方文本中定位。"
      },
      {
        "category": "syntax",
        "term": "Subordination 从属结构",
        "quote": "Though distance keeps thy gentle voice from me,\nThy name still warms the chambers of my heart.",
        "explanation": "观察句子长度与分句组织如何影响阅读节奏。"
      },
      {
        "category": "vocabulary",
        "term": "Archaic diction 古体词",
        "quote": "thine",
        "explanation": "对词汇正式程度或文学色彩作定性判断，并非权威等级。"
      }
    ],
    "formNote": "教学示例为 14 行，尝试 ABAB CDCD EFEF GG 韵式；不保证每行严格符合五音步抑扬格。"
  },
  "hemingway": {
    "text": "It rained. I walked home. The street was empty. I thought of my friend. We would meet again. I kept walking.",
    "explanation": "短句直接陈述动作，结尾通过继续行走暗示克制的希望。",
    "annotations": [
      {
        "category": "rhetoric",
        "term": "Understatement 克制表达",
        "quote": "I kept walking.",
        "explanation": "用具体语言体现文体特征，可在上方文本中定位。"
      },
      {
        "category": "syntax",
        "term": "Simple sentence 简单句",
        "quote": "It rained.",
        "explanation": "观察句子长度与分句组织如何影响阅读节奏。"
      },
      {
        "category": "vocabulary",
        "term": "Register 语域",
        "quote": "home",
        "explanation": "对词汇正式程度或文学色彩作定性判断，并非权威等级。"
      }
    ],
    "formNote": "教学示例侧重风格对比，不是作家原文或真实新闻。"
  },
  "dickens": {
    "text": "It was on one of those rain-soaked evenings, when even the windows seemed to guard their modest portions of warmth against the street, that I made my way home; and the quiet, which lay upon the stones as though the whole town had agreed to hold its breath, left room for the thought of my absent friend, and for that small, obstinate hope that we should meet again.",
    "explanation": "通过插入从句、拟人化街景与层层铺陈，扩展简短事件的情绪和环境。",
    "annotations": [
      {
        "category": "rhetoric",
        "term": "Personification / metaphor 拟人或隐喻",
        "quote": "the whole town had agreed to hold its breath",
        "explanation": "用具体语言体现文体特征，可在上方文本中定位。"
      },
      {
        "category": "syntax",
        "term": "Subordination 从属结构",
        "quote": "when even the windows seemed to guard their modest portions of warmth against the street",
        "explanation": "观察句子长度与分句组织如何影响阅读节奏。"
      },
      {
        "category": "vocabulary",
        "term": "Register 语域",
        "quote": "obstinate",
        "explanation": "对词汇正式程度或文学色彩作定性判断，并非权威等级。"
      }
    ],
    "formNote": "教学示例侧重风格对比，不是作家原文或真实新闻。"
  },
  "news": {
    "text": "A person walked home through quiet streets in the rain and reported missing a friend while hoping for another meeting. The account does not specify a date or location.",
    "explanation": "将个人经历压缩成导语，并明确指出缺少日期、地点，避免补造细节。",
    "annotations": [
      {
        "category": "rhetoric",
        "term": "Explicit limitation 信息缺口提示",
        "quote": "does not specify a date or location",
        "explanation": "用具体语言体现文体特征，可在上方文本中定位。"
      },
      {
        "category": "syntax",
        "term": "Lead sentence 导语句",
        "quote": "A person walked home through quiet streets in the rain",
        "explanation": "观察句子长度与分句组织如何影响阅读节奏。"
      },
      {
        "category": "vocabulary",
        "term": "Register 语域",
        "quote": "reported",
        "explanation": "对词汇正式程度或文学色彩作定性判断，并非权威等级。"
      }
    ],
    "formNote": "教学示例侧重风格对比，不是作家原文或真实新闻。"
  }
};
export const analysisExample:Analysis={
  "verdict": "fallacies_found",
  "summary": "存在假两难与人身攻击的明显线索；对学习效果的判断仍需证据。",
  "fallacies": [
    {
      "type": "False Dilemma 假两难",
      "quote": "Either we ban all phones at school, or students will never learn anything.",
      "explanation": "把选择限定为全面禁用或完全无法学习，忽略受限使用等方案。",
      "qualification": "若对方另有排除中间方案的论证，需要一并评估。"
    },
    {
      "type": "Ad Hominem 人身攻击",
      "quote": "Anyone who disagrees is just lazy.",
      "explanation": "以对反对者品格的评价代替对其论据的回应。",
      "qualification": "应回到对方的理由，不推测其个人动机。"
    }
  ],
  "strategies": [
    {
      "target": "premise",
      "point": "检验手机使用必然阻止学习的前提",
      "english": "What evidence establishes that any phone use necessarily prevents learning?",
      "explanation": "要求对方证明普遍化前提。"
    },
    {
      "target": "logic",
      "point": "指出非此即彼忽略中间方案",
      "english": "The choice is not limited to an unrestricted ban or unrestricted use; supervised use is a third option.",
      "explanation": "引入中间选项，不必接受二分框架。"
    },
    {
      "target": "conclusion",
      "point": "比较全面禁令与受限使用的后果",
      "english": "Even if distraction is a concern, the conclusion requires a comparison with less restrictive alternatives.",
      "explanation": "从问题存在转向政策比较。"
    }
  ],
  "formatAdvice": "先指出不成立的二分，再提供可比较方案；党鞭应围绕已有交锋总结，不新增实质论点。"
};
export const matrixExample:Matrix={
  "definition": "将辩题暂定为中学在校期间的智能手机禁令；应明确紧急情况与无障碍需求的例外。",
  "pro": [
    {
      "claim": "Reduce classroom distraction",
      "reasoning": "Restrictions reduce opportunities to switch attention away from lessons.",
      "supportType": "example",
      "support": "A hypothetical class stores phones during lessons and retrieves them at dismissal.",
      "counterargument": "Students may still be distracted by other things.",
      "response": "A policy can reduce one important source without eliminating every distraction."
    },
    {
      "claim": "Protect time for face-to-face interaction",
      "reasoning": "Removing easy digital alternatives may encourage pupils to interact during breaks.",
      "supportType": "example",
      "support": "Consider a hypothetical lunch break where students join shared activities.",
      "counterargument": "Some students use phones to maintain social support.",
      "response": "Schools should offer accessible alternative support and proportionate exceptions."
    },
    {
      "claim": "Make classroom rules easier to enforce",
      "reasoning": "A clear rule may reduce disputes about whether a specific use is educational.",
      "supportType": "reasoning",
      "support": "This is a comparison of enforcement incentives, not an empirical estimate.",
      "counterargument": "A blanket rule is too rigid.",
      "response": "A narrow emergency exception can preserve clarity while addressing urgent needs."
    }
  ],
  "con": [
    {
      "claim": "Preserve legitimate learning uses",
      "reasoning": "Phones can support supervised research and accessibility.",
      "supportType": "example",
      "support": "A hypothetical teacher asks pupils to compare dictionary examples.",
      "counterargument": "School devices could replace phones.",
      "response": "Replacement requires access and resources that should be compared explicitly."
    },
    {
      "claim": "Prefer proportionate restrictions",
      "reasoning": "A targeted restriction addresses distraction without excluding all beneficial use.",
      "supportType": "reasoning",
      "support": "Compare a lesson-only restriction with an all-day ban as policy alternatives.",
      "counterargument": "Targeted rules may be difficult to enforce.",
      "response": "Specify clear permitted activities and evaluate enforcement costs on both sides."
    },
    {
      "claim": "Preserve emergency communication",
      "reasoning": "Limited access can help pupils coordinate urgent changes with caregivers.",
      "supportType": "example",
      "support": "A hypothetical transport disruption requires a pupil to contact a caregiver.",
      "counterargument": "School offices can relay messages.",
      "response": "Compare speed and accessibility rather than assuming one channel always suffices."
    }
  ],
  "clashes": [
    "Does the restriction improve learning enough to justify its costs?",
    "Is a blanket ban better than supervised access?"
  ],
  "roleNotes": [
    {
      "role": "PM",
      "advice": "界定政策边界，展开或回应注意力与学习价值的论证。"
    },
    {
      "role": "LO",
      "advice": "界定政策边界，展开或回应注意力与学习价值的论证。"
    },
    {
      "role": "DPM",
      "advice": "界定政策边界，展开或回应注意力与学习价值的论证。"
    },
    {
      "role": "DLO",
      "advice": "界定政策边界，展开或回应注意力与学习价值的论证。"
    },
    {
      "role": "MG",
      "advice": "用执行成本与规则清晰度建立区别于开篇的延伸。"
    },
    {
      "role": "MO",
      "advice": "用紧急沟通和无障碍需求建立反方延伸。"
    },
    {
      "role": "GW",
      "advice": "围绕比例原则和替代方案比较已有交锋，不新增实质论点。"
    },
    {
      "role": "OW",
      "advice": "围绕比例原则和替代方案比较已有交锋，不新增实质论点。"
    }
  ]
};
export const matrixExampleAP:Matrix={...matrixExample,roleNotes:[{"role":"PM","advice":"围绕定义、学习价值和比例原则进行立论或反驳。"},{"role":"LO","advice":"围绕定义、学习价值和比例原则进行立论或反驳。"},{"role":"DPM","advice":"围绕定义、学习价值和比例原则进行立论或反驳。"},{"role":"DLO","advice":"围绕定义、学习价值和比例原则进行立论或反驳。"},{"role":"GW","advice":"总结双方交锋并比较政策影响，不新增实质论点。"},{"role":"OW","advice":"总结双方交锋并比较政策影响，不新增实质论点。"},{"role":"GR","advice":"总结比较已有论点，不引入新实质论证；反方总结先于正方。"},{"role":"OR","advice":"总结比较已有论点，不引入新实质论证；反方总结先于正方。"}]};
