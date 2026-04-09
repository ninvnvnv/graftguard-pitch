import { useEffect, useRef } from 'react';
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from 'chart.js';
import { FK506_RANGE } from '../../constants/thresholds.js';

// 注册Chart.js组件
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

/**
 * 月度趋势图表组件 - 使用Chart.js v4
 * @param {Object} props
 * @param {Array} props.records - 月度记录数组，按时间升序排列
 */
export default function MonthlyTrendChart({ records = [] }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  // 数据为空时的占位显示
  if (!records || records.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-500 text-sm">暂无化验记录</p>
      </div>
    );
  }

  // 处理数据：按时间排序，确保最新的在后
  const sortedRecords = [...records].sort((a, b) =>
    new Date(a.measured_at) - new Date(b.measured_at)
  );

  // 提取图表数据
  const labels = sortedRecords.map(record => {
    const date = new Date(record.measured_at);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  });

  const datasets = [
    // FK506浓度 - 红色系
    {
      label: '他克莫司浓度 (ng/mL)',
      data: sortedRecords.map(record => record.fk506_concentration),
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.1)',
      yAxisID: 'y',
      tension: 0.2,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
    // 肌酐 - 橙色系
    {
      label: '血清肌酐 (μmol/L)',
      data: sortedRecords.map(record => record.creatinine),
      borderColor: 'rgb(255, 159, 64)',
      backgroundColor: 'rgba(255, 159, 64, 0.1)',
      yAxisID: 'y1',
      tension: 0.2,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
    // 他克莫司剂量 - 蓝色
    {
      label: '他克莫司日剂量 (mg)',
      data: sortedRecords.map(record => record.tacrolimus_dose),
      borderColor: 'rgb(54, 162, 235)',
      backgroundColor: 'rgba(54, 162, 235, 0.1)',
      yAxisID: 'y2',
      tension: 0.2,
      pointRadius: 3,
      pointHoverRadius: 5,
    },
    // 米芙剂量 - 绿色
    {
      label: '米芙日剂量 (mg)',
      data: sortedRecords.map(record => record.myfortic_dose),
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.1)',
      yAxisID: 'y2',
      tension: 0.2,
      pointRadius: 3,
      pointHoverRadius: 5,
    },
    // 泼尼松剂量 - 紫色
    {
      label: '泼尼松日剂量 (mg)',
      data: sortedRecords.map(record => record.prednisone_dose),
      borderColor: 'rgb(153, 102, 255)',
      backgroundColor: 'rgba(153, 102, 255, 0.1)',
      yAxisID: 'y2',
      tension: 0.2,
      pointRadius: 3,
      pointHoverRadius: 5,
    },
  ];

  useEffect(() => {
    if (!canvasRef.current) return;

    // 销毁之前的图表实例
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');

    // 创建FK506安全区间参考带
    // 由于Chart.js v4没有内置annotation插件，我们手动绘制
    // 这里使用背景色填充区域
    const gradient = ctx.createLinearGradient(0, 0, 0, canvasRef.current.height);
    gradient.addColorStop(0, 'rgba(76, 175, 80, 0.1)'); // 浅绿
    gradient.addColorStop(1, 'rgba(76, 175, 80, 0.05)');

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              font: {
                size: 12,
              },
              padding: 20,
            },
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            titleFont: { size: 12 },
            bodyFont: { size: 12 },
            padding: 10,
            callbacks: {
              label: function(context) {
                let label = context.dataset.label || '';
                if (label) {
                  label += ': ';
                }
                const value = context.parsed.y;
                if (value === null || value === undefined || isNaN(value)) {
                  label += '未记录';
                } else {
                  label += value.toFixed(2);
                }
                return label;
              }
            }
          },
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(0, 0, 0, 0.05)',
            },
            ticks: {
              font: {
                size: 11,
              },
            },
          },
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: '他克莫司浓度 (ng/mL)',
              font: {
                size: 12,
              },
            },
            min: 0,
            max: Math.max(20, ...sortedRecords.map(r => r.fk506_concentration || 0)) * 1.1,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)',
            },
            ticks: {
              font: {
                size: 11,
              },
            },
            // FK506安全区间参考线
            afterBuildTicks: function(axis) {
              axis.ticks.push({
                value: FK506_RANGE.MIN,
                label: `${FK506_RANGE.MIN} (下限)`
              });
              axis.ticks.push({
                value: FK506_RANGE.MAX,
                label: `${FK506_RANGE.MAX} (上限)`
              });
            }
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: '血清肌酐 (μmol/L)',
              font: {
                size: 12,
              },
            },
            grid: {
              drawOnChartArea: false,
            },
            ticks: {
              font: {
                size: 11,
              },
            },
          },
          y2: {
            type: 'linear',
            display: false, // 隐藏第三个Y轴，药量数据使用y1轴
          },
        },
      },
    });

    // 手动绘制FK506安全区间背景
    const chart = chartRef.current;
    const yScale = chart.scales.y;
    const xScale = chart.scales.x;

    if (yScale && xScale) {
      const safeMin = FK506_RANGE.MIN;
      const safeMax = FK506_RANGE.MAX;

      // 在绘制完成后添加安全区间背景
      chart.draw = (function(originalDraw) {
        return function() {
          originalDraw.apply(this, arguments);

          const ctx = this.ctx;
          const yStart = yScale.getPixelForValue(safeMax);
          const yEnd = yScale.getPixelForValue(safeMin);
          const xStart = xScale.getPixelForValue(0);
          const xEnd = xScale.getPixelForValue(xScale.ticks.length - 1);

          ctx.save();
          ctx.fillStyle = 'rgba(76, 175, 80, 0.1)';
          ctx.fillRect(xStart, yStart, xEnd - xStart, yEnd - yStart);
          ctx.restore();
        };
      })(chart.draw);

      chart.draw();
    }

    // 清理函数
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [records]);

  return (
    <div className="relative h-96">
      <canvas ref={canvasRef} />
    </div>
  );
}