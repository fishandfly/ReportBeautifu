/**
 * chartManager.js - 图表管理器
 * 
 * 负责图表的生命周期管理：
 * - 创建和销毁图表实例
 * - 管理当前激活的图表
 * - 处理图表切换逻辑
 */

import { renderTable, clearTable } from './tableRenderer.js';

/**
 * 图表管理器类
 */
export class ChartManager {
    constructor(containerSelector, tableContainerSelector = null) {
        this.container = document.querySelector(containerSelector);
        this.tableContainer = tableContainerSelector
            ? document.querySelector(tableContainerSelector)
            : null;
        this.currentChart = null;
        this.chartData = {};
        this.onRenderCallbacks = [];
    }

    /**
     * 注册图表数据
     * @param {string} key - 图表键名
     * @param {Object} config - 图表配置
     */
    register(key, config) {
        this.chartData[key] = config;
    }

    /**
     * 批量注册图表数据
     * @param {Object} dataMap - 图表数据映射对象
     */
    registerAll(dataMap) {
        Object.entries(dataMap).forEach(([key, config]) => {
            this.register(key, config);
        });
    }

    /**
     * 获取所有已注册的图表键
     * @returns {string[]}
     */
    getKeys() {
        return Object.keys(this.chartData);
    }

    /**
     * 获取图表配置
     * @param {string} key - 图表键名
     * @returns {Object|null}
     */
    getConfig(key) {
        return this.chartData[key] || null;
    }

    /**
     * 渲染指定图表
     * @param {string} key - 图表键名
     * @returns {ApexCharts|null}
     */
    render(key) {
        const config = this.getConfig(key);
        if (!config) {
            console.warn(`Chart config not found for key: ${key}`);
            return null;
        }

        // 销毁当前图表
        this.destroy();

        // 处理卡片样式（是否显示表格）
        this._updateCardStyle(config);

        // 创建新图表
        this.currentChart = new ApexCharts(this.container, config);
        this.currentChart.render();

        // 渲染表格
        this._renderTable(config);

        // 触发回调
        this.onRenderCallbacks.forEach(cb => cb(key, config, this.currentChart));

        return this.currentChart;
    }

    /**
     * 销毁当前图表
     */
    destroy() {
        if (this.currentChart) {
            this.currentChart.destroy();
            this.currentChart = null;
        }
        clearTable(this.tableContainer);
    }

    /**
     * 更新当前图表数据
     * @param {Array} series - 新的数据系列
     */
    updateSeries(series) {
        if (this.currentChart) {
            this.currentChart.updateSeries(series);
        }
    }

    /**
     * 更新当前图表配置
     * @param {Object} options - 新的配置选项
     */
    updateOptions(options) {
        if (this.currentChart) {
            this.currentChart.updateOptions(options);
        }
    }

    /**
     * 注册渲染完成回调
     * @param {Function} callback - 回调函数
     */
    onRender(callback) {
        this.onRenderCallbacks.push(callback);
    }

    /**
     * 获取当前图表实例
     * @returns {ApexCharts|null}
     */
    getCurrentChart() {
        return this.currentChart;
    }

    /**
     * 更新卡片样式
     * @private
     */
    _updateCardStyle(config) {
        const card = document.querySelector('.chart-card');
        if (!card) return;

        const showTable = config._meta?.showTable || config.showTable;
        if (showTable) {
            card.classList.add('has-table');
        } else {
            card.classList.remove('has-table');
        }
    }

    /**
     * 渲染表格
     * @private
     */
    _renderTable(config) {
        if (!this.tableContainer) return;

        const showTable = config._meta?.showTable || config.showTable;
        if (!showTable) {
            clearTable(this.tableContainer);
            return;
        }

        const labels = config._meta?.categories ||
            config.xaxis?.categories ||
            config.labels || [];

        renderTable(this.tableContainer, {
            series: config.series,
            labels,
            colors: config.colors || []
        });
    }
}

/**
 * 创建图表选择器下拉框
 * @param {HTMLSelectElement} selectElement - 下拉框元素
 * @param {ChartManager} chartManager - 图表管理器实例
 * @param {Function} labelFormatter - 标签格式化函数
 */
export function setupChartSelector(selectElement, chartManager, labelFormatter = null) {
    if (!selectElement || !chartManager) return;

    // 清空现有选项
    selectElement.innerHTML = '';

    // 填充选项
    chartManager.getKeys().forEach(key => {
        const option = document.createElement('option');
        option.value = key;

        const config = chartManager.getConfig(key);
        const title = config?.title?.text || config?.title || key;

        option.textContent = labelFormatter
            ? labelFormatter(key, title)
            : `${key} - ${title}`;

        selectElement.appendChild(option);
    });

    // 绑定切换事件
    selectElement.addEventListener('change', (e) => {
        chartManager.render(e.target.value);
    });

    // 初始渲染第一个图表
    const keys = chartManager.getKeys();
    if (keys.length > 0) {
        chartManager.render(keys[0]);
    }
}

/**
 * 创建单例图表管理器
 */
let instance = null;

export function getChartManager(containerSelector, tableContainerSelector) {
    if (!instance) {
        instance = new ChartManager(containerSelector, tableContainerSelector);
    }
    return instance;
}

export default {
    ChartManager,
    setupChartSelector,
    getChartManager
};
