/**
 * ChartDashboard.jsx - 图表仪表板组件
 * 
 * 核心组件：使用 ApexCharts 渲染图表
 * 复用原项目 ChartManager 的逻辑，适配 React 生命周期
 */
import { useEffect, useRef, useCallback, forwardRef } from 'react';
import ApexCharts from 'apexcharts';
import { renderTable, clearTable } from '../ui/tableRenderer.js';

/**
 * 图表仪表板组件
 * 
 * @param {Object} props
 * @param {string} props.chartKey - 当前选中的图表键
 * @param {Object} props.chartData - 所有图表数据
 * @param {React.Ref} ref - 外部引用（用于截图导出）
 */
const ChartDashboard = forwardRef(function ChartDashboard({ chartKey, chartData }, ref) {
    const chartContainerRef = useRef(null);
    const tableContainerRef = useRef(null);
    const chartInstanceRef = useRef(null);

    /**
     * 销毁图表实例
     */
    const destroyChart = useCallback(() => {
        if (chartInstanceRef.current) {
            chartInstanceRef.current.destroy();
            chartInstanceRef.current = null;
        }
        if (tableContainerRef.current) {
            clearTable(tableContainerRef.current);
        }
    }, []);

    /**
     * 渲染图表
     */
    const renderChart = useCallback((key) => {
        const config = chartData[key];
        if (!config || !chartContainerRef.current) return;

        // 先销毁旧图表
        destroyChart();

        // 更新卡片样式
        const card = ref?.current;
        if (card) {
            const showTable = config._meta?.showTable || config.showTable;
            if (showTable) {
                card.classList.add('has-table');
            } else {
                card.classList.remove('has-table');
            }
        }

        // 创建新图表实例
        const chart = new ApexCharts(chartContainerRef.current, config);
        chart.render();
        chartInstanceRef.current = chart;

        // 渲染表格（如果需要）
        if (tableContainerRef.current) {
            const showTable = config._meta?.showTable || config.showTable;
            if (showTable) {
                const labels = config._meta?.categories ||
                    config.xaxis?.categories ||
                    config.labels || [];

                renderTable(tableContainerRef.current, {
                    series: config.series,
                    labels,
                    colors: config.colors || []
                });
            } else {
                clearTable(tableContainerRef.current);
            }
        }
    }, [chartData, destroyChart, ref]);

    /**
     * 监听 chartKey 变化，重新渲染图表
     */
    useEffect(() => {
        if (chartKey) {
            renderChart(chartKey);
        }

        // 组件卸载时销毁图表
        return () => {
            destroyChart();
        };
    }, [chartKey, renderChart, destroyChart]);

    return (
        <main className="chart-card" ref={ref}>
            <div className="chart-header">
                <h2 id="chartTitle" style={{ display: 'none' }}>加载中...</h2>
            </div>
            <div id="chart" className="chart-area" ref={chartContainerRef}></div>
            <div id="tableWrapper" ref={tableContainerRef}></div>
        </main>
    );
});

export default ChartDashboard;
