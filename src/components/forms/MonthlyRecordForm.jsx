import { useState } from 'react';

const MonthlyRecordForm = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [labValues, setLabValues] = useState({
    fk506: '',
    creatinine: '',
  });
  const [medications, setMedications] = useState({
    tacrolimus: '',
    myfortic: '',
    prednisone: '',
  });

  const handleLabChange = (name, value) => {
    setLabValues(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMedicationChange = (name, value) => {
    setMedications(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    // 这里应该处理数据提交逻辑
    console.log('提交月度记录数据:', { date, labValues, medications });
    alert('月度记录已保存！');
  };

  return (
    <div className="p-4">
      <div className="max-w-md mx-auto">
        <h2 className="text-lg font-medium text-gray-800 mb-4">月度化验记录</h2>

        {/* 日期选择器 */}
        <div className="bg-white p-5 rounded-2xl shadow-sm flex justify-between items-center mb-6">
          <span className="text-gray-700 font-medium">检测日期</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="font-bold text-sky-700 bg-sky-50 border-none p-2 rounded-lg"
          />
        </div>

        {/* 化验指标卡片 */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
          <h3 className="text-sky-800 font-bold mb-4">化验指标</h3>
          <div className="space-y-1">
            {/* 他克莫司浓度 */}
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <div>
                <span className="text-gray-700 font-medium">他克莫司浓度</span>
                <div className="text-xs text-gray-500">(ng/mL)</div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.1"
                  value={labValues.fk506}
                  onChange={(e) => handleLabChange('fk506', e.target.value)}
                  placeholder="输入值"
                  className="w-32 text-right border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <span className="text-gray-500">ng/mL</span>
              </div>
            </div>

            {/* 血清肌酐 */}
            <div className="flex justify-between items-center py-3">
              <div>
                <span className="text-gray-700 font-medium">血清肌酐</span>
                <div className="text-xs text-gray-500">(μmol/L)</div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.1"
                  value={labValues.creatinine}
                  onChange={(e) => handleLabChange('creatinine', e.target.value)}
                  placeholder="输入值"
                  className="w-32 text-right border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <span className="text-gray-500">μmol/L</span>
              </div>
            </div>
          </div>
        </div>

        {/* 用药剂量卡片 */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
          <h3 className="text-sky-800 font-bold mb-4">用药剂量</h3>
          <div className="space-y-1">
            {/* 他克莫司 */}
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-gray-700 font-medium">他克莫司</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.1"
                  value={medications.tacrolimus}
                  onChange={(e) => handleMedicationChange('tacrolimus', e.target.value)}
                  placeholder="剂量"
                  className="w-32 text-right border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <span className="text-gray-500">mg</span>
              </div>
            </div>

            {/* 吗替麦考酚酯 */}
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-gray-700 font-medium">吗替麦考酚酯</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="10"
                  value={medications.myfortic}
                  onChange={(e) => handleMedicationChange('myfortic', e.target.value)}
                  placeholder="剂量"
                  className="w-32 text-right border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <span className="text-gray-500">mg</span>
              </div>
            </div>

            {/* 泼尼松 */}
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-700 font-medium">泼尼松</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.5"
                  value={medications.prednisone}
                  onChange={(e) => handleMedicationChange('prednisone', e.target.value)}
                  placeholder="剂量"
                  className="w-32 text-right border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <span className="text-gray-500">mg</span>
              </div>
            </div>
          </div>
        </div>

        {/* 提交按钮 */}
        <button
          onClick={handleSubmit}
          className="w-full py-4 mt-6 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-md active:scale-[0.98] transition-transform"
        >
          保存本月记录
        </button>
      </div>
    </div>
  );
};

export default MonthlyRecordForm;