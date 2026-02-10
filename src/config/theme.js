/**
 * theme.js - 主题配置中心
 * 
 * 集中管理所有样式变量，方便快速调整：
 * - 颜色方案
 * - 字体大小
 * - 间距
 * - 动画效果
 */

// ============================================
// 颜色配置
// ============================================
export const COLORS = {
    // 主色调 - 年份映射
    year: {
        '2023': '#E6D5B0',  // 浅沙色
        '2024': '#C99C3E',  // 金沙色
        '2025': '#1d4ed8'   // 蓝色（默认主色）
    },

    // 主题色
    primary: '#1d4ed8',     // 主蓝
    secondary: '#0ea5e9',   // 次蓝
    accent: '#3b82f6',      // 强调色

    // 文本色
    text: {
        primary: '#0f172a',
        secondary: '#475569',
        muted: '#64748b',
        light: '#94a3b8'
    },

    // 背景色
    background: {
        page: '#f1f5f9',
        card: 'rgba(255, 255, 255, 0.75)',
        table: 'rgba(255, 255, 255, 0.4)'
    },

    // 图表专用色板（可扩展）
    charts: {
        // 单系列默认色
        single: ['#1d4ed8'],
        // 多系列年度对比色
        yearComparison: ['#E6D5B0', '#C99C3E', '#1d4ed8'],
        // 分类色板（用于饼图、环形图等）
        categorical: [
            '#1d4ed8', '#0ea5e9', '#22d3ee', '#14b8a6',
            '#10b981', '#22c55e', '#84cc16', '#eab308',
            '#f59e0b', '#f97316', '#ef4444', '#ec4899'
        ],
        // 渐变色板
        gradient: {
            blue: ['#1d4ed8', '#3b82f6', '#60a5fa'],
            green: ['#10b981', '#22c55e', '#4ade80'],
            orange: ['#f59e0b', '#f97316', '#fb923c']
        }
    },

    // 注释线颜色
    annotation: '#1d4ed8',

    // 网格线颜色
    grid: '#e2e8f0'
};

// ============================================
// 字体配置
// ============================================
export const FONTS = {
    family: {
        primary: 'Noto Sans SC, Inter, sans-serif',
        mono: 'Roboto Mono, monospace'
    },

    // 图表标题
    title: {
        size: '36px',
        weight: 900
    },

    // 数据标签（柱状图上的数字）
    dataLabel: {
        size: '28px',
        weight: 800
    },

    // 坐标轴标签
    axis: {
        size: '24px',
        weight: 700
    },

    // 图例
    legend: {
        size: '24px',
        weight: 600
    },

    // 表格
    table: {
        header: { size: '26px', weight: 700 },
        cell: { size: '26px', weight: 500 },
        label: { size: '28px', weight: 800 }
    },

    // 注释/平均值标签
    annotation: {
        size: '16px',
        weight: 600
    }
};

// ============================================
// 间距配置
// ============================================
export const SPACING = {
    grid: {
        top: 40,
        right: 15,
        bottom: 0,
        left: 40
    },

    // 数据标签偏移
    dataLabelOffset: -50,

    // 图例间距
    legend: {
        horizontal: 30,
        vertical: 15
    }
};

// ============================================
// 图表尺寸配置
// ============================================
export const SIZES = {
    // 柱状图配置
    bar: {
        borderRadius: 12,
        columnWidth: {
            single: '35%',      // 单系列
            grouped: '70%',     // 分组
            pictorial: '55%'    // 象形图
        }
    },

    // 象形图标配置
    pictorial: {
        iconSize: 64,      // 图标尺寸（增大）
        iconGap: 4,        // 图标间隙（减小）
        maxCols: 2         // 最大列数（改为2列）
    },

    // 图例标记
    legendMarker: {
        width: 20,
        height: 20,
        radius: 20
    }
};

// ============================================
// 填充效果配置
// ============================================
export const FILL_EFFECTS = {
    // 渐变填充（默认）
    gradient: {
        type: 'gradient',
        gradient: {
            shade: 'light',
            type: 'vertical',
            shadeIntensity: 0.4,
            inverseColors: false,
            opacityFrom: 1,
            opacityTo: 0.85,
            stops: [0, 30, 80, 100]
        }
    },

    // 纯色填充
    solid: (color) => ({
        type: 'solid',
        colors: [color]
    }),

    // 象形图浅色底
    pictorialBase: (color) => ({
        type: 'solid',
        colors: [color + '20']
    })
};

// ============================================
// 阴影配置
// ============================================
export const SHADOWS = {
    chart: {
        enabled: true,
        top: 10,
        left: 5,
        blur: 15,
        opacity: 0.1,
        color: '#000'
    }
};

// ============================================
// 描边配置
// ============================================
export const STROKES = {
    // 玻璃边缘效果
    glass: {
        show: true,
        width: 2,
        colors: ['rgba(255,255,255,0.4)']
    },

    // 分组柱状图透明边
    grouped: {
        width: 2,
        colors: ['transparent']
    }
};

// ============================================
// 工具函数
// ============================================

/**
 * 根据年份获取对应颜色
 * @param {string} year - 年份，如 '2023年' 或 '2023'
 * @returns {string} 颜色值
 */
export function getYearColor(year) {
    const yearNum = year.replace(/[年]/g, '');
    return COLORS.year[yearNum] || COLORS.primary;
}

/**
 * 根据系列数量获取颜色数组
 * @param {number} count - 系列数量
 * @param {string} type - 颜色类型: 'year' | 'categorical'
 * @returns {string[]} 颜色数组
 */
export function getSeriesColors(count, type = 'categorical') {
    if (type === 'year' && count <= 3) {
        return COLORS.charts.yearComparison.slice(0, count);
    }
    return COLORS.charts.categorical.slice(0, count);
}

/**
 * 快速覆盖主题中的某些值
 * @param {Object} overrides - 覆盖配置
 * @returns {Object} 合并后的主题
 */
export function createCustomTheme(overrides = {}) {
    return {
        COLORS: { ...COLORS, ...overrides.colors },
        FONTS: { ...FONTS, ...overrides.fonts },
        SPACING: { ...SPACING, ...overrides.spacing },
        SIZES: { ...SIZES, ...overrides.sizes }
    };
}

// 默认导出完整主题配置
export default {
    COLORS,
    FONTS,
    SPACING,
    SIZES,
    FILL_EFFECTS,
    SHADOWS,
    STROKES,
    getYearColor,
    getSeriesColors,
    createCustomTheme
};
