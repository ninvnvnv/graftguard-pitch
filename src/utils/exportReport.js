// 动态导入html2canvas和jspdf，避免SSR问题
let html2canvas;
let jsPDF;

// 异步加载库
async function loadLibraries() {
  if (!html2canvas) {
    html2canvas = (await import('html2canvas')).default;
  }
  if (!jsPDF) {
    jsPDF = (await import('jspdf')).default;
  }
}

/**
 * 生成周报PDF
 * @param {Array} monthlyRecords - 月度记录数组
 * @param {Array} trendFlags - 趋势标签数组
 * @returns {Promise<void>}
 */
export async function generateWeeklyReport(monthlyRecords, trendFlags) {
  // 防御：records 为空时 alert 提示
  if (!monthlyRecords || monthlyRecords.length === 0) {
    alert('暂无化验记录，无法生成报告');
    return;
  }

  try {
    // 加载库
    await loadLibraries();

    // 创建临时div（不挂载到页面）
    const tempDiv = document.createElement('div');
    tempDiv.style.width = '210mm'; // A4宽度
    tempDiv.style.padding = '20mm';
    tempDiv.style.fontFamily = "'SimSun', '宋体', sans-serif";
    tempDiv.style.color = '#333';
    tempDiv.style.backgroundColor = 'white';
    tempDiv.style.boxSizing = 'border-box';

    // 生成日期
    const now = new Date();
    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    // 构建HTML内容
    tempDiv.innerHTML = `
      <div style="margin-bottom: 24px;">
        <h1 style="font-size: 24px; font-weight: bold; margin: 0 0 8px 0; color: #2c3e50;">
          GraftGuard 健康趋势报告
        </h1>
        <p style="font-size: 14px; color: #7f8c8d; margin: 0 0 16px 0;">
          生成日期：${formatDate(now)}
        </p>
        <div style="font-size: 12px; color: #e74c3c; padding: 8px 12px; background-color: #fdf2f2; border-left: 4px solid #e74c3c; margin-bottom: 20px;">
          本报告为患者自记录数据，仅供医生参考
        </div>
      </div>

      <div style="margin-bottom: 32px;">
        <h2 style="font-size: 18px; font-weight: 600; margin: 0 0 16px 0; color: #2c3e50; border-bottom: 1px solid #eee; padding-bottom: 8px;">
          近 3 个月化验记录
        </h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <thead>
            <tr style="background-color: #f8f9fa;">
              <th style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: left; font-weight: 600;">检测日期</th>
              <th style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: left; font-weight: 600;">他克莫司浓度<br>(ng/mL)</th>
              <th style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: left; font-weight: 600;">血清肌酐<br>(μmol/L)</th>
              <th style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: left; font-weight: 600;">他克莫司日剂量<br>(mg)</th>
              <th style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: left; font-weight: 600;">米芙日剂量<br>(mg)</th>
              <th style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: left; font-weight: 600;">泼尼松日剂量<br>(mg)</th>
            </tr>
          </thead>
          <tbody>
            ${monthlyRecords
              .slice(-3) // 最近3个月
              .map(record => {
                const date = new Date(record.measured_at);
                const dateStr = formatDate(date);
                const formatValue = (value) => {
                  if (value === null || value === undefined || isNaN(value)) return '-';
                  return value.toFixed(2);
                };
                return `
                  <tr style="border-bottom: 1px solid #dee2e6;">
                    <td style="border: 1px solid #dee2e6; padding: 10px 12px;">${dateStr}</td>
                    <td style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: center;">${formatValue(record.fk506_concentration)}</td>
                    <td style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: center;">${formatValue(record.creatinine)}</td>
                    <td style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: center;">${formatValue(record.tacrolimus_dose)}</td>
                    <td style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: center;">${formatValue(record.myfortic_dose)}</td>
                    <td style="border: 1px solid #dee2e6; padding: 10px 12px; text-align: center;">${formatValue(record.prednisone_dose)}</td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>

      <div style="margin-bottom: 32px;">
        <h2 style="font-size: 18px; font-weight: 600; margin: 0 0 16px 0; color: #2c3e50; border-bottom: 1px solid #eee; padding-bottom: 8px;">
          趋势提示
        </h2>
        ${
          trendFlags && trendFlags.length > 0
            ? `
              <div style="font-size: 14px;">
                ${trendFlags
                  .map(flag => {
                    const date = new Date(flag.flagged_at);
                    const dateStr = formatDate(date);
                    let color = '#3498db';
                    if (flag.trend === 'RISING') color = '#e74c3c';
                    if (flag.trend === 'DEVIATED') color = '#f39c12';

                    return `
                      <div style="margin-bottom: 12px; padding: 12px; background-color: #f8f9fa; border-left: 4px solid ${color};">
                        <div style="font-weight: 600; margin-bottom: 4px; color: #2c3e50;">
                          ${flag.field === 'fk506_concentration' ? '他克莫司浓度' : '肌酐'}趋势
                        </div>
                        <div style="font-size: 13px; color: #555; margin-bottom: 4px;">${flag.label}</div>
                        <div style="font-size: 12px; color: #7f8c8d;">标记时间：${dateStr}</div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            `
            : `
              <div style="text-align: center; padding: 24px; background-color: #f8f9fa; border: 1px dashed #dee2e6; color: #7f8c8d;">
                暂无趋势提示
              </div>
            `
        }
      </div>

      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; font-size: 11px; color: #95a5a6; text-align: center;">
        数据存储于本地设备，未上传任何服务器
      </div>
    `;

    // 临时添加到body用于截图（隐藏）
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px';
    document.body.appendChild(tempDiv);

    try {
      // 使用html2canvas转换为图片
      const canvas = await html2canvas(tempDiv, {
        scale: 2, // 高清
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      // 创建PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 210; // A4宽度
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      // 添加图片到PDF
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

      // 生成文件名并下载
      const fileName = `GraftGuard_报告_${formatDate(now)}.pdf`;
      pdf.save(fileName);

    } finally {
      // 移除临时div
      document.body.removeChild(tempDiv);
    }

  } catch (error) {
    console.error('生成PDF报告失败:', error);
    alert('报告生成失败，请重试');
  }
}