import { useState, useEffect } from 'react';
import { Download, AlertCircle } from 'lucide-react';
import { generateWeeklyReport } from '../utils/exportReport';
import { getRecentMonthlyRecords } from '../db/queries';
import db from '../db/db.js';

// 从trend_flags表读取趋势标签数据
async function fetchTrendFlags() {
  try {
    const flags = await db.trend_flags
      .orderBy('flagged_at')
      .reverse()
      .limit(10)
      .toArray();

    return flags.map(flag => ({
      id: flag.id,
      field: flag.field,
      trend: flag.trend,
      label: flag.label || '趋势提示',
      flagged_at: flag.flagged_at,
    }));
  } catch (error) {
    console.error('读取趋势标签失败:', error);
    return [];
  }
}

export default function WeeklyReportPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [monthlyRecords, setMonthlyRecords] = useState([]);
  const [trendFlags, setTrendFlags] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 加载数据
  useEffect(() => {
    async function loadData() {
      try {
        const [recordsResult, flags] = await Promise.all([
          getRecentMonthlyRecords(10), // 获取最近10条记录
          fetchTrendFlags(),
        ]);

        if (recordsResult.success) {
          setMonthlyRecords(recordsResult.records);
        } else {
          console.error('加载月度记录失败:', recordsResult.error);
        }

        setTrendFlags(flags);
      } catch (error) {
        console.error('加载数据失败:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  // 处理导出报告
  const handleExportReport = async () => {
    if (isGenerating) return;

    setIsGenerating(true);
    try {
      await generateWeeklyReport(monthlyRecords, trendFlags);
    } catch (error) {
      console.error('导出报告失败:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  // 渲染趋势标签卡片
  const renderTrendFlags = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
        </div>
      );
    }

    if (trendFlags.length === 0) {
      return (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <AlertCircle className="w-8 h-8 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">暂无趋势提示</p>
          <p className="text-sm text-gray-500 mt-2">
            趋势分析需要至少5次有效记录后才会激活
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {trendFlags.map((flag) => {
          const date = new Date(flag.flagged_at);
          const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
          let bgColor = 'bg-blue-50';
          let borderColor = 'border-blue-200';
          let textColor = 'text-blue-800';
          let titleColor = 'text-blue-700';

          if (flag.trend === 'RISING') {
            bgColor = 'bg-red-50';
            borderColor = 'border-red-200';
            textColor = 'text-red-800';
            titleColor = 'text-red-700';
          } else if (flag.trend === 'DEVIATED') {
            bgColor = 'bg-yellow-50';
            borderColor = 'border-yellow-200';
            textColor = 'text-yellow-800';
            titleColor = 'text-yellow-700';
          }

          return (
            <div
              key={flag.id}
              className={`${bgColor} border ${borderColor} rounded-lg p-4`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className={`font-medium ${titleColor}`}>
                  {flag.field === 'fk506_concentration' ? '他克莫司浓度' : '肌酐'}趋势
                </h3>
                <span className="text-xs text-gray-500">{dateStr}</span>
              </div>
              <p className={`text-sm ${textColor} mb-2`}>{flag.label}</p>
              <div className="text-xs text-gray-600 flex items-center">
                <AlertCircle className="w-3 h-3 mr-1" />
                已包含在周报中
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-800 mb-2">趋势周报</h1>
          <p className="text-gray-600 text-sm">
            汇总最近趋势提示，支持导出为PDF报告供医生参考
          </p>
        </div>

        {/* 趋势提示列表 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-700">趋势提示</h2>
            <span className="text-xs text-gray-500">
              共 {trendFlags.length} 条提示
            </span>
          </div>
          {renderTrendFlags()}
        </div>

        {/* 导出报告按钮 */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-center">
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-3">
                <Download className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">
                导出本月报告
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                生成包含近3个月化验数据和趋势提示的PDF报告，
                可打印后带给主治医生参考
              </p>
              <div className="bg-gray-50 rounded-lg p-4 text-left mb-6">
                <h4 className="font-medium text-gray-700 text-sm mb-2">报告内容包含：</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 近3个月化验数值表格</li>
                  <li>• 趋势提示列表</li>
                  <li>• 生成日期和免责声明</li>
                </ul>
              </div>
            </div>

            <button
              onClick={handleExportReport}
              disabled={isGenerating || isLoading}
              className={`w-full py-3.5 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                isGenerating || isLoading
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-500'
              } text-white flex items-center justify-center gap-2`}
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  生成中...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  导出本月报告
                </>
              )}
            </button>

            <div className="mt-4 text-xs text-gray-500">
              <p>报告将保存为 PDF 文件，文件名为：GraftGuard_报告_YYYY-MM-DD.pdf</p>
            </div>
          </div>
        </div>

        {/* 数据说明 */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h4 className="font-medium text-gray-700 text-sm mb-2">数据说明</h4>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• 趋势分析需要至少5次有效记录后才会激活</li>
            <li>• 报告仅包含已确认保存的数据</li>
            <li>• 所有数据存储于本地设备，未上传任何服务器</li>
            <li>• 本报告为患者自记录数据，仅供医生参考</li>
          </ul>
        </div>
      </div>
    </div>
  );
}