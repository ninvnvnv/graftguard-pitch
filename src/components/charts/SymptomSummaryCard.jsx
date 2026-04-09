/**
 * 症状摘要卡片 - 展示最近7天症状记录
 * @param {Object} props
 * @param {Array} props.dailySymptoms - 最近7天的症状记录数组
 */
export default function SymptomSummaryCard({ dailySymptoms = [] }) {
  // 症状指标定义
  const symptomFields = [
    { key: 'chest_tightness', label: '胸闷', color: 'bg-red-400' },
    { key: 'binding_feeling', label: '束缚感', color: 'bg-orange-400' },
    { key: 'dyspnea', label: '气短', color: 'bg-amber-400' },
    { key: 'pain', label: '疼痛', color: 'bg-yellow-400' },
    { key: 'body_heaviness', label: '身体沉重', color: 'bg-lime-400' },
    { key: 'leg_heaviness', label: '下肢沉重', color: 'bg-green-400' },
    { key: 'sleep_quality', label: '睡眠质量', color: 'bg-teal-400' },
    { key: 'appetite', label: '食欲', color: 'bg-blue-400' },
  ];

  // 按日期排序（最新的在前）
  const sortedSymptoms = [...dailySymptoms].sort((a, b) =>
    new Date(b.recorded_date) - new Date(a.recorded_date)
  );

  // 限制最近7天
  const recentSymptoms = sortedSymptoms.slice(0, 7);

  if (recentSymptoms.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">最近7天症状记录</h3>
        <p className="text-gray-500 text-sm">暂无症状记录</p>
      </div>
    );
  }

  // 格式化日期
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return '今日';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return '昨日';
    } else {
      return `${date.getMonth() + 1}/${date.getDate()}`;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200">
        <h3 className="text-sm font-medium text-gray-700">最近7天症状记录</h3>
      </div>

      <div className="p-4">
        {/* 图例 */}
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">图例（有数据时显示彩色点）</p>
          <div className="flex flex-wrap gap-2">
            {symptomFields.map(field => (
              <div key={field.key} className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${field.color}`}></div>
                <span className="text-xs text-gray-600">{field.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 症状记录表格 */}
        <div className="space-y-3">
          {recentSymptoms.map((record, index) => (
            <div key={record.id || index} className="pb-3 border-b border-gray-100 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {formatDate(record.recorded_date)}
                </span>
                <span className="text-xs text-gray-500">
                  {record.recorded_date}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {symptomFields.map(field => {
                  const value = record[field.key];
                  const hasData = value !== null && value !== undefined;

                  return (
                    <div key={field.key} className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${hasData ? field.color : 'bg-gray-200'}`}
                        title={`${field.label}: ${hasData ? value : '未记录'}`}
                      ></div>
                      <div className="text-xs text-gray-600">
                        <span className="font-medium">{field.label}</span>
                        {hasData && (
                          <span className="ml-1 text-gray-500">({value})</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 简要总结 */}
              {Object.values(record).some(v => v !== null && v !== undefined) && (
                <div className="mt-2 text-xs text-gray-500">
                  {(() => {
                    const filledFields = symptomFields.filter(f =>
                      record[f.key] !== null && record[f.key] !== undefined
                    ).length;
                    return `记录了 ${filledFields} 项指标`;
                  })()}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 统计信息 */}
        <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
          <p>总计 {recentSymptoms.length} 天记录</p>
          <p className="mt-1">注：仅显示最近7天的症状记录，未填写的指标不显示</p>
        </div>
      </div>
    </div>
  );
}