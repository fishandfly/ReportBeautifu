/**
 * ChartBuilder.js - 图表构建器
 * 
 * 提供链式 API 来构建图表配置，
 * 简化图表创建流程
 */

import {
    createBaseOptions,
    createBarOptions,
    createLineOptions,
    createAreaOptions,
    createPieOptions,
    createDonutOptions,
    createRadarOptions,
    createRadialBarOptions,
    createHeatmapOptions
} from './baseChartOptions.js';
import { createPictorialEvents } from './pictorialRenderer.js';
import { COLORS, FILL_EFFECTS, STROKES } from '../config/theme.js';
import { CHART_TYPES } from '../config/constants.js';

/**
 * 图表构建器类
 * 使用链式 API 构建图表配置
 */
export class ChartBuilder {
    constructor(type = CHART_TYPES.BAR) {
        this.type = type;
        this.config = this._getBaseConfig(type);
        this._seriesData = [];
        this._annotations = [];
    }

    /**
     * 获取基础配置
     * @private
     */
    _getBaseConfig(type) {
        const configMap = {
            [CHART_TYPES.BAR]: createBarOptions,
            [CHART_TYPES.LINE]: createLineOptions,
            [CHART_TYPES.AREA]: createAreaOptions,
            [CHART_TYPES.PIE]: createPieOptions,
            [CHART_TYPES.DONUT]: createDonutOptions,
            [CHART_TYPES.RADAR]: createRadarOptions,
            [CHART_TYPES.RADIALBAR]: createRadialBarOptions,
            [CHART_TYPES.HEATMAP]: createHeatmapOptions
        };

        const factory = configMap[type] || createBaseOptions;
        return factory();
    }

    /**
     * 设置标题
     * @param {string} title - 图表标题
     * @returns {ChartBuilder} this
     */
    title(title) {
        this.config.title = {
            ...this.config.title,
            text: title
        };
        this._title = title;
        return this;
    }

    /**
     * 添加数据系列
     * @param {string} name - 系列名称
     * @param {number[]} data - 数据数组
     * @returns {ChartBuilder} this
     */
    addSeries(name, data) {
        this._seriesData.push({ name, data });
        return this;
    }

    /**
     * 设置多个数据系列
     * @param {Array<{name: string, data: number[]}>} series - 系列数组
     * @returns {ChartBuilder} this
     */
    series(series) {
        this._seriesData = series;
        return this;
    }

    /**
     * 设置 X 轴类目
     * @param {string[]} categories - 类目数组
     * @returns {ChartBuilder} this
     */
    categories(categories) {
        this.config.xaxis = {
            ...this.config.xaxis,
            categories
        };
        this._categories = categories;
        return this;
    }

    /**
     * 设置颜色
     * @param {string[]} colors - 颜色数组
     * @returns {ChartBuilder} this
     */
    colors(colors) {
        this.config.colors = colors;
        return this;
    }

    /**
     * 使用年度对比色
     * @returns {ChartBuilder} this
     */
    yearColors() {
        return this.colors(COLORS.charts.yearComparison);
    }

    /**
     * 使用单系列默认色
     * @returns {ChartBuilder} this
     */
    singleColor() {
        return this.colors(COLORS.charts.single);
    }

    /**
     * 使用分类色板
     * @param {number} count - 需要的颜色数量
     * @returns {ChartBuilder} this
     */
    categoricalColors(count) {
        return this.colors(COLORS.charts.categorical.slice(0, count));
    }

    /**
     * 显示数据标签
     * @param {boolean} show - 是否显示
     * @returns {ChartBuilder} this
     */
    showDataLabels(show = true) {
        this.config.dataLabels = {
            ...this.config.dataLabels,
            enabled: show
        };
        return this;
    }

    /**
     * 显示图例
     * @param {boolean} show - 是否显示
     * @param {string} position - 位置: 'top' | 'right' | 'bottom' | 'left'
     * @returns {ChartBuilder} this
     */
    showLegend(show = true, position = 'bottom') {
        this.config.legend = {
            ...this.config.legend,
            show,
            position
        };
        return this;
    }

    /**
     * 设置柱状图宽度
     * @param {string} width - 宽度百分比，如 '35%'
     * @returns {ChartBuilder} this
     */
    columnWidth(width) {
        if (this.config.plotOptions?.bar) {
            this.config.plotOptions.bar.columnWidth = width;
        }
        return this;
    }

    /**
     * 设置为分组柱状图模式
     * @returns {ChartBuilder} this
     */
    grouped() {
        if (this.config.chart) {
            this.config.chart.stacked = false;
        }
        if (this.config.plotOptions?.bar) {
            this.config.plotOptions.bar.columnWidth = '70%';
        }
        this.config.stroke = STROKES.grouped;
        return this;
    }

    /**
     * 设置为堆叠柱状图模式
     * @returns {ChartBuilder} this
     */
    stacked() {
        if (this.config.chart) {
            this.config.chart.stacked = true;
        }
        return this;
    }

    /**
     * 启用象形图模式
     * @param {Object} options - 象形图选项
     * @returns {ChartBuilder} this
     */
    pictorial(options = {}) {
        const color = this.config.colors?.[0] || COLORS.primary;

        // 设置浅色底
        this.config.fill = FILL_EFFECTS.pictorialBase(color);

        // 调整柱宽
        if (this.config.plotOptions?.bar) {
            this.config.plotOptions.bar.columnWidth = '55%';
        }

        // 调整数据标签位置
        if (this.config.dataLabels) {
            this.config.dataLabels.offsetY = -50;
        }

        // 添加象形图事件
        this._pictorialOptions = {
            color,
            ...options
        };

        return this;
    }

    /**
     * 添加平均值线
     * @param {number} value - 平均值（如不提供，将自动计算）
     * @param {string} label - 标签文本
     * @returns {ChartBuilder} this
     */
    averageLine(value, label = '平均') {
        this._autoAverage = value === undefined;
        if (!this._autoAverage) {
            this._addYAxisAnnotation(value, `${label}${value}`);
        }
        this._averageLabel = label;
        return this;
    }

    /**
     * 添加 Y 轴注释线
     * @param {number} y - Y 轴值
     * @param {string} text - 标签文本
     * @returns {ChartBuilder} this
     */
    _addYAxisAnnotation(y, text) {
        this._annotations.push({
            y,
            borderColor: COLORS.annotation,
            strokeDashArray: 6,
            borderWidth: 2,
            label: {
                show: true,
                text,
                position: 'right',
                textAnchor: 'end',
                borderColor: 'transparent',
                style: {
                    color: COLORS.annotation,
                    background: 'transparent',
                    fontSize: '16px',
                    fontWeight: 600,
                    opacity: 0.9
                },
                offsetX: -10,
                offsetY: -10
            }
        });
        return this;
    }

    /**
     * 启用显示数据表格标志
     * @returns {ChartBuilder} this
     */
    showTable() {
        this._showTable = true;
        return this;
    }

    /**
     * 设置网格配置
     * @param {Object} padding - padding 配置
     * @returns {ChartBuilder} this
     */
    gridPadding(padding) {
        this.config.grid = {
            ...this.config.grid,
            padding: { ...this.config.grid?.padding, ...padding }
        };
        return this;
    }

    /**
     * 隐藏 X 轴标签
     * @returns {ChartBuilder} this
     */
    hideXAxisLabels() {
        this.config.xaxis = {
            ...this.config.xaxis,
            labels: { ...this.config.xaxis?.labels, show: false },
            axisBorder: { show: false },
            axisTicks: { show: false }
        };
        return this;
    }

    /**
     * 设置环形图中心大小
     * @param {string} size - 中心空洞大小，如 '55%'
     * @returns {ChartBuilder} this
     */
    donutSize(size) {
        if (this.config.plotOptions?.pie?.donut) {
            this.config.plotOptions.pie.donut.size = size;
        }
        return this;
    }

    /**
     * 设置雷达图尺寸
     * @param {number} size - 雷达图半径
     * @returns {ChartBuilder} this
     */
    radarSize(size) {
        if (this.config.plotOptions?.radar) {
            this.config.plotOptions.radar.size = size;
        }
        return this;
    }

    /**
     * 自定义配置合并
     * @param {Object} options - 自定义配置
     * @returns {ChartBuilder} this
     */
    customize(options) {
        this.config = this._deepMerge(this.config, options);
        return this;
    }

    /**
     * 深度合并对象
     * @private
     */
    _deepMerge(target, source) {
        const result = { ...target };
        for (const key of Object.keys(source)) {
            if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                result[key] = this._deepMerge(target[key] || {}, source[key]);
            } else {
                result[key] = source[key];
            }
        }
        return result;
    }

    /**
     * 构建最终配置
     * @returns {Object} ApexCharts 完整配置
     */
    build() {
        const finalConfig = { ...this.config };

        // 应用系列数据（仅当有数据时，避免覆盖customize()设置的series）
        if (this._seriesData.length > 0) {
            finalConfig.series = this._seriesData;
        }

        // 处理自动平均值
        if (this._autoAverage && this._seriesData.length > 0) {
            const allData = this._seriesData.flatMap(s => s.data);
            const avg = parseFloat((allData.reduce((a, b) => a + b, 0) / allData.length).toFixed(1));
            this._addYAxisAnnotation(avg, `${this._averageLabel || '平均'}${avg}`);
        }

        // 应用注释
        if (this._annotations.length > 0) {
            finalConfig.annotations = {
                yaxis: this._annotations
            };
        }

        // 处理象形图事件
        if (this._pictorialOptions) {
            const events = createPictorialEvents(
                this._title || '',
                this._pictorialOptions.color,
                this._pictorialOptions
            );
            finalConfig.chart = {
                ...finalConfig.chart,
                events: {
                    ...finalConfig.chart?.events,
                    ...events
                }
            };
        }

        // 添加元数据
        finalConfig._meta = {
            showTable: this._showTable || false,
            categories: this._categories || []
        };

        return finalConfig;
    }
}

/**
 * 快捷创建函数
 */
export function bar() { return new ChartBuilder(CHART_TYPES.BAR); }
export function line() { return new ChartBuilder(CHART_TYPES.LINE); }
export function area() { return new ChartBuilder(CHART_TYPES.AREA); }
export function pie() { return new ChartBuilder(CHART_TYPES.PIE); }
export function donut() { return new ChartBuilder(CHART_TYPES.DONUT); }
export function radar() { return new ChartBuilder(CHART_TYPES.RADAR); }
export function radialBar() { return new ChartBuilder(CHART_TYPES.RADIALBAR); }
export function heatmap() { return new ChartBuilder(CHART_TYPES.HEATMAP); }

export default {
    ChartBuilder,
    bar,
    line,
    area,
    pie,
    donut,
    radar,
    radialBar,
    heatmap
};
