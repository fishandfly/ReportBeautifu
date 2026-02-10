/**
 * App.jsx - 主应用组件
 * 
 * 将原静态 HTML 项目转换为 React 应用，
 * 复用现有的图表数据和配置模块
 */
import { useState, useRef, useCallback } from 'react';
import ChartDashboard from './components/ChartDashboard.jsx';
import allChartData from './data/index.js';
import './App.css';

function App() {
  // 获取所有图表键名
  const chartKeys = Object.keys(allChartData);
  const [selectedChart, setSelectedChart] = useState(chartKeys[0] || '');
  const chartCardRef = useRef(null);

  // 获取当前图表标题（安全提取字符串）
  const getChartTitle = useCallback((key) => {
    const config = allChartData[key];
    if (!config) return key;
    const title = config.title;
    if (typeof title === 'string') return title;
    if (title && typeof title === 'object') return title.text || key;
    return key;
  }, []);

  // 处理图表选择切换
  const handleChartChange = useCallback((e) => {
    setSelectedChart(e.target.value);
  }, []);

  // 处理复制图表到剪贴板
  const handleCopy = useCallback(async (btnRef) => {
    const card = chartCardRef.current;
    if (!card || !btnRef.current) return;

    const btn = btnRef.current;
    const originalHTML = btn.innerHTML;

    // 设置加载状态
    btn.innerHTML = `
      <svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 12a9 9 0 11-6.219-8.56"></path>
      </svg>
      处理中...
    `;
    btn.disabled = true;

    try {
      // 动态导入 html2canvas
      const html2canvas = (await import('html2canvas')).default;

      const canvas = await html2canvas(card, {
        backgroundColor: '#ffffff',
        scale: 3,
        logging: false,
        useCORS: true,
        allowTaint: true,
        onclone: (clonedDoc) => {
          const clonedCard = clonedDoc.querySelector('.chart-card');
          if (clonedCard) {
            clonedCard.style.boxShadow = 'none';
            clonedCard.style.border = 'none';
          }
        }
      });

      await new Promise((resolve, reject) => {
        canvas.toBlob(async (blob) => {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob })
            ]);
            // 成功状态
            btn.innerHTML = `
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              已复制全图
            `;
            resolve();
          } catch (err) {
            reject(err);
          }
        }, 'image/png');
      });
    } catch (err) {
      console.error('复制图表失败:', err);
      btn.textContent = '复制失败';
    } finally {
      btn.disabled = false;
      setTimeout(() => {
        btn.innerHTML = originalHTML;
      }, 2000);
    }
  }, []);

  return (
    <>
      {/* 动态背景光斑 */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>

      <div className="dashboard-container">
        {/* 顶部导航栏 */}
        <header className="header">
          <div className="controls">
            <label htmlFor="chartSelector">选择图表视图</label>
            <div className="select-wrapper">
              <select
                id="chartSelector"
                value={selectedChart}
                onChange={handleChartChange}
              >
                {chartKeys.map((key) => (
                  <option key={key} value={key}>
                    {key} - {getChartTitle(key)}
                  </option>
                ))}
              </select>
            </div>
            <CopyButton onCopy={handleCopy} />
          </div>
        </header>

        {/* 图表主区域 */}
        <ChartDashboard
          ref={chartCardRef}
          chartKey={selectedChart}
          chartData={allChartData}
        />
      </div>
    </>
  );
}

/**
 * 复制按钮组件
 */
function CopyButton({ onCopy }) {
  const btnRef = useRef(null);

  const handleClick = () => {
    onCopy(btnRef);
  };

  return (
    <button
      ref={btnRef}
      id="copyBtn"
      className="btn-primary"
      onClick={handleClick}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M16 12.9V17.1C16 20.6 14.6 22 11.1 22H6.9C3.4 22 2 20.6 2 17.1V12.9C2 9.4 3.4 8 6.9 8H11.1C14.6 8 16 9.4 16 12.9Z"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        />
        <path
          d="M22 6.9V11.1C22 14.6 20.6 16 17.1 16H16V12.9C16 9.4 14.6 8 11.1 8H8V6.9C8 3.4 9.4 2 12.9 2H17.1C20.6 2 22 3.4 22 6.9Z"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        />
      </svg>
      复制图表
    </button>
  );
}

export default App;
