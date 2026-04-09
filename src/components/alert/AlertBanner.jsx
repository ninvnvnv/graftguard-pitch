import { AlertTriangle, CheckCircle2 } from 'lucide-react';

const AlertBanner = ({ alerts, onDismiss }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* 卡片头部 */}
        <div className="bg-red-50 p-6 flex flex-col items-center border-b border-red-100">
          <AlertTriangle className="w-12 h-12 text-red-600 mb-3" />
          <h2 className="text-xl font-bold text-red-900 text-center">
            需要关注的指标提示
          </h2>
        </div>

        {/* 内容区域 */}
        <div className="p-6 space-y-4 max-h-[50vh] overflow-y-auto">
          {alerts.map((alert, index) => (
            <div
              key={index}
              className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-sm text-gray-700 font-medium leading-relaxed"
            >
              {alert.message}
            </div>
          ))}
        </div>

        {/* 底部按钮区 */}
        <div className="p-6 pt-2">
          <button
            onClick={onDismiss}
            className="w-full py-4 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 transition-all text-white font-bold text-base shadow-md shadow-red-600/20 flex justify-center items-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            我已知晓，将复核并联系医生
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertBanner;