import { useState } from 'react';
import { Smile, ChevronDown } from 'lucide-react';

const DailySymptomsForm = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [symptoms, setSymptoms] = useState({
    fatigue: 3, // 疲劳感
    nausea: 2,  // 恶心感
    pain: 1,    // 疼痛
    swelling: 2, // 水肿
    appetite: 4, // 食欲
  });
  const [spo2, setSpo2] = useState({
    morning: '',
    afternoon: '',
    evening: '',
  });

  const handleSymptomChange = (name, value) => {
    setSymptoms(prev => ({
      ...prev,
      [name]: parseInt(value, 10),
    }));
  };

  const handleSpo2Change = (time, value) => {
    setSpo2(prev => ({
      ...prev,
      [time]: value,
    }));
  };

  const handleSubmit = () => {
    // 这里应该处理数据提交逻辑
    console.log('提交日常症状数据:', { symptoms, spo2 });
    alert('今日状态已记录！');
  };

  const handleSmoothSubmit = () => {
    // 一键记录平稳状态
    console.log('一键记录平稳状态');
    alert('今日平稳状态已记录！');
  };

  return (
    <div className="p-4">
      <div className="max-w-md mx-auto">
        {/* 顶部免责声明 */}
        <div className="text-xs text-gray-400 bg-gray-100/50 p-3 rounded-lg mb-6 leading-relaxed">
          本记录仅为个人健康日志，不构成医学诊断。所有数据变化请及时与主治医生沟通。
        </div>

        <h2 className="text-lg font-medium text-gray-800 mb-4">今日状态记录</h2>

        {/* 核心按钮 "今日状态平稳" */}
        <button
          onClick={handleSmoothSubmit}
          className="w-full min-h-[4rem] bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-2xl shadow-lg font-bold text-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-transform mb-4"
        >
          <Smile className="w-6 h-6" />
          今日状态平稳
        </button>

        {/* "记录详细不适" 展开按钮 */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-3 bg-white border-2 border-gray-200 text-gray-600 rounded-xl font-medium flex items-center justify-center gap-2 active:bg-gray-50"
        >
          <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          记录详细不适
        </button>

        {isExpanded && (
          <>
            {/* 症状滑块区 */}
            <div className="space-y-4 mt-6 animate-in slide-in-from-top-4 fade-in duration-300">
              {[
                { name: 'fatigue', label: '疲劳感', value: symptoms.fatigue },
                { name: 'nausea', label: '恶心感', value: symptoms.nausea },
                { name: 'pain', label: '疼痛', value: symptoms.pain },
                { name: 'swelling', label: '水肿', value: symptoms.swelling },
                { name: 'appetite', label: '食欲', value: symptoms.appetite },
              ].map(({ name, label, value }) => (
                <div key={name} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">{label}</span>
                    <span className={`${value >= 7 ? 'text-red-500 text-xl font-bold' : 'text-sky-600 text-lg font-semibold'}`}>
                      {value}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="1"
                    value={value}
                    onChange={(e) => handleSymptomChange(name, e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-500 mt-4"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>无</span>
                    <span>轻微</span>
                    <span>中等</span>
                    <span>严重</span>
                    <span>极重</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 血氧输入区 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm mt-6">
              <h3 className="text-sky-800 font-bold mb-4">血氧饱和度 (%)</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { time: 'morning', label: '晨间' },
                  { time: 'afternoon', label: '午间' },
                  { time: 'evening', label: '晚间' },
                ].map(({ time, label }) => (
                  <div key={time}>
                    <div className="text-xs text-gray-500 text-center mb-1">{label}</div>
                    <input
                      type="number"
                      min="80"
                      max="100"
                      value={spo2[time]}
                      onChange={(e) => handleSpo2Change(time, e.target.value)}
                      placeholder="--"
                      className="w-full border border-gray-200 p-3 rounded-xl text-center text-xl font-mono text-gray-800 focus:ring-2 focus:ring-sky-500 outline-none bg-gray-50"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 提交按钮 */}
            <button
              onClick={handleSubmit}
              className="w-full py-4 mt-6 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-md active:scale-[0.98] transition-transform"
            >
              保存今日记录
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default DailySymptomsForm;