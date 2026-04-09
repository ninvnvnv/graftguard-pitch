import { useState } from 'react';
import { ChevronRight, AlertCircle, Clock, FileText } from 'lucide-react';

/**
 * 首次启动引导流组件
 * @param {Object} props
 * @param {Function} props.onComplete - 引导完成回调
 * @param {Function} props.onSkipToLab - 跳转到化验Tab回调
 */
export default function OnboardingFlow({ onComplete, onSkipToLab }) {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete?.();
    }
  };

  const handleSkipToLab = () => {
    onSkipToLab?.();
    onComplete?.();
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center px-8">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-6">
                <FileText className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-4">GraftGuard 健康记录</h1>
              <p className="text-gray-600 leading-relaxed mb-6">
                帮助您记录每次化验数值和每日身体状态，
                在复诊时为医生提供完整的趋势参考。
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-left">
                <p className="text-sm text-red-700 font-medium mb-1">重要提示</p>
                <p className="text-sm text-red-600">
                  本应用仅为记录工具，不构成任何医学诊断。
                  用药调整请以主治医生意见为唯一准则。
                </p>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="text-center px-8">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 text-amber-600 mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-4">请先设置手机原生闹钟</h1>
              <div className="space-y-4 text-left">
                <p className="text-gray-600 leading-relaxed">
                  应用内提醒可能因系统限制失效。
                  他克莫司需严格 12 小时间隔，请务必在手机「时钟」
                  应用中设置早晚两个固定闹钟。
                </p>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-700 font-medium text-center">
                    这是唯一可靠的服药提醒方式
                  </p>
                </div>
                <div className="flex items-start gap-3 mt-6">
                  <AlertCircle className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-500">
                    iOS 用户：请到「时钟」应用创建重复闹钟<br />
                    Android 用户：请使用系统「闹钟和时钟」应用
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="text-center px-8">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-6">
                <FileText className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-4">建议现在录入最近一次化验结果</h1>
              <p className="text-gray-600 leading-relaxed mb-8">
                录入后系统才能开始建立您的个人基线，
                趋势分析需要至少 5 次记录后才会启用。
              </p>
              <div className="space-y-4">
                <button
                  onClick={handleSkipToLab}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  现在录入
                </button>
                <button
                  onClick={onComplete}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
                >
                  稍后再说
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 overflow-y-auto">
      <div className="min-h-screen flex flex-col">
        {/* 顶部进度指示器 */}
        <div className="px-8 pt-12 pb-8">
          <div className="flex justify-center mb-8">
            <div className="flex space-x-2">
              {[1, 2, 3].map((stepNum) => (
                <div
                  key={stepNum}
                  className={`w-8 h-2 rounded-full ${stepNum <= step ? 'bg-blue-500' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </div>
          <div className="text-center">
            <span className="text-sm font-medium text-gray-500">
              步骤 {step} / {totalSteps}
            </span>
          </div>
        </div>

        {/* 步骤内容 */}
        <div className="flex-1 flex flex-col justify-center">
          {renderStep()}
        </div>

        {/* 底部导航（仅第1、2步显示"下一步"按钮） */}
        {step < 3 && (
          <div className="px-8 pb-12 pt-8">
            {step === 2 ? (
              <button
                onClick={handleNext}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-medium py-3.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 flex items-center justify-center gap-2"
              >
                我已设置原生闹钟，继续
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2"
              >
                下一步
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* 第3步不需要底部导航按钮 */}
        {step === 3 && (
          <div className="px-8 pb-12 pt-8">
            <p className="text-xs text-gray-400 text-center">
              您可以在「化验」Tab中随时录入历史记录
            </p>
          </div>
        )}
      </div>
    </div>
  );
}