// 医学阈值常量 - 唯一真相来源
// 禁止在其他文件中硬编码这些数值

export const FK506_RANGE = {
  MIN: 5.0,
  MAX: 15.0,
};

export const CREATININE = {
  CRITICAL_RISE: 1.5, // 较基线上涨50%
};

export const SPO2 = {
  MORNING_MIN: 93, // 早晨SpO₂下限
};

// 引擎激活所需最少记录数
export const HEURISTIC_MIN_RECORDS = 5; // 引擎B激活所需记录数
export const RULE_CREATININE_MIN_RECORDS = 5; // 引擎A肌酐规则激活所需记录数