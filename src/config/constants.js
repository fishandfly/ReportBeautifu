/**
 * constants.js - 通用常量配置
 * 
 * 存放全局使用的常量数据：
 * - 年份列表
 * - 地区列表
 * - 其他共享常量
 */

// ============================================
// 时间常量
// ============================================
export const YEARS = ['2023年', '2024年', '2025年'];
export const YEARS_SHORT = ['2023', '2024', '2025'];

// ============================================
// 地区常量
// ============================================
export const REGIONS = [
    '白城市', '白山市', '吉林市', '辽源市', '梅河口',
    '四平市', '松原市', '通化市', '延边州', '长春市'
];

// 地区简称映射
export const REGION_SHORT_NAMES = {
    '白城市': '白城',
    '白山市': '白山',
    '吉林市': '吉林',
    '辽源市': '辽源',
    '梅河口': '梅河口',
    '四平市': '四平',
    '松原市': '松原',
    '通化市': '通化',
    '延边州': '延边',
    '长春市': '长春'
};

// ============================================
// 图表类型常量
// ============================================
export const CHART_TYPES = {
    BAR: 'bar',                    // 柱状图
    LINE: 'line',                  // 折线图
    AREA: 'area',                  // 面积图
    PIE: 'pie',                    // 饼图
    DONUT: 'donut',                // 环形图
    RADIALBAR: 'radialBar',        // 环形柱状图
    RADAR: 'radar',                // 雷达图
    POLARAREA: 'polarArea',        // 极坐标面积图
    TREEMAP: 'treemap',            // 树图
    HEATMAP: 'heatmap',            // 热力图
    SCATTER: 'scatter',            // 散点图
    BUBBLE: 'bubble',              // 气泡图
    CANDLESTICK: 'candlestick',    // 蜡烛图
    BOXPLOT: 'boxPlot',            // 箱线图
    RANGEAREA: 'rangeArea',        // 范围面积图
    RANGEBAR: 'rangeBar'           // 范围柱状图
};

// ============================================
// 图表变体/模式常量
// ============================================
export const CHART_VARIANTS = {
    // 柱状图变体
    BAR_SINGLE: 'bar-single',          // 单系列柱状图
    BAR_GROUPED: 'bar-grouped',        // 分组柱状图
    BAR_STACKED: 'bar-stacked',        // 堆叠柱状图
    BAR_PICTORIAL: 'bar-pictorial',    // 象形柱状图
    BAR_HORIZONTAL: 'bar-horizontal',  // 水平柱状图

    // 饼图/环形图变体
    PIE_STANDARD: 'pie-standard',
    DONUT_STANDARD: 'donut-standard',
    DONUT_SEMI: 'donut-semi',          // 半环形图

    // 雷达图变体
    RADAR_STANDARD: 'radar-standard',
    RADAR_MULTIPLE: 'radar-multiple',

    // 线图变体
    LINE_SMOOTH: 'line-smooth',
    LINE_STEP: 'line-step',
    LINE_AREA: 'line-area'
};

// ============================================
// 数据格式常量
// ============================================
export const DATA_FORMATS = {
    NUMBER: 'number',
    PERCENTAGE: 'percentage',
    CURRENCY: 'currency',
    DATE: 'date',
    TIME: 'time'
};

// ============================================
// 导出格式常量
// ============================================
export const EXPORT_FORMATS = {
    PNG: 'png',
    SVG: 'svg',
    JPEG: 'jpeg',
    PDF: 'pdf'
};

// ============================================
// 动画配置常量
// ============================================
export const ANIMATION = {
    ENABLED: false,  // 生产模式一般禁用动画以支持截图
    SPEED: 800,
    EASING: 'easeinout'
};

// ============================================
// 工具函数
// ============================================

/**
 * 获取地区简称
 * @param {string} fullName - 地区全名
 * @returns {string} 地区简称
 */
export function getRegionShortName(fullName) {
    return REGION_SHORT_NAMES[fullName] || fullName;
}

/**
 * 判断是否为有效的图表类型
 * @param {string} type - 图表类型
 * @returns {boolean}
 */
export function isValidChartType(type) {
    return Object.values(CHART_TYPES).includes(type);
}

export default {
    YEARS,
    YEARS_SHORT,
    REGIONS,
    REGION_SHORT_NAMES,
    CHART_TYPES,
    CHART_VARIANTS,
    DATA_FORMATS,
    EXPORT_FORMATS,
    ANIMATION,
    getRegionShortName,
    isValidChartType
};
