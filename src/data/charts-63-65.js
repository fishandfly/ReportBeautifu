/**
 * data/charts-63-65.js - 图表数据（63-67）
 * 
 * 存放第 63-67 个图表的数据配置
 * 对应图片 63.png - 67.png 的真实数据
 * 
 * 主要内容：
 * - SLE患者自身抗体检测比例（抗核抗体等）
 * - RA患者自身抗体检测比例（类风湿因子等）
 * - CTD-ILD患者住院期间各项检查比例
 * - CTD-ILD患者影像检查比例（环形柱状图）
 * 
 * Emoji选择说明：
 * - SLE患者检测: 🦋 蝴蝶（SLE特征）
 * - RA患者检测: 🦴 骨骼（RA影响骨关节）
 * - CTD-ILD检查: 🔬 显微镜（实验室检查）
 */

import { bar, radialBar } from '../charts/ChartBuilder.js';
import { COLORS } from '../config/theme.js';

// ============================================
// 图表 63: SLE患者自身抗体检测比例
// ============================================
export const chart63 = bar()
    .title('SLE患者自身抗体检测比例')
    .addSeries('检测比例', [99.1, 97.7, 97.1, 96.5, 97.1, 94.9, 89.2])
    .categories(['ANA', '抗dsDNA', '抗Sm', '抗RNP', '抗SSA', '抗SSB', 'APS相关抗体'])
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 4,
                columnWidth: '60%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [
            '#172554', '#1e3a8a', '#1e40af', '#1d4ed8', '#2563eb', '#3b82f6', '#60a5fa'
        ], // 蓝色系渐变：从深到浅
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'vertical',
                shadeIntensity: 0.5,
                inverseColors: true,
                opacityFrom: 1,
                opacityTo: 0.8,
                stops: [0, 100]
            }
        },
        legend: { show: false },
        xaxis: { labels: { style: { fontSize: '12px', fontWeight: 600 } } },
        yaxis: {
            min: 80,
            max: 100,
            tickAmount: 4,
            labels: { formatter: (value) => value.toFixed(0) }
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 64: RA患者自身抗体检测比例
// ============================================
export const chart64 = bar()
    .title('RA患者自身抗体检测比例')
    .addSeries('检测比例', [97.96, 94.90, 68.37, 68.37, 61.22])
    .categories(['RF', 'Anti-CCP', 'AKA', 'APF', 'GPI'])
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 4,
                columnWidth: '55%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [
            '#064e3b', '#065f46', '#047857', '#059669', '#10b981'
        ], // 青绿色系渐变：从深到浅
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'vertical',
                shadeIntensity: 0.5,
                inverseColors: true,
                opacityFrom: 1,
                opacityTo: 0.8,
                stops: [0, 100]
            }
        },
        legend: { show: false },
        xaxis: { labels: { style: { fontSize: '12px', fontWeight: 600 } } }
    })
    .averageLine()
    .build();

// ============================================
// 图表 65: CTD-ILD患者住院期间各项检查比例
// ============================================
export const chart65 = bar()
    .title('CTD-ILD患者住院期间各项检查比例')
    .addSeries('检查比例', [95.9, 100, 95.9, 98.0, 87.8, 89.8])
    .categories(['自身抗体', '炎症指标', '补体', '免疫球蛋白', '肿瘤标记物', '心超'])
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 4,
                columnWidth: '55%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [
            '#312e81', '#4338ca', '#5b21b6', '#7c3aed', '#8b5cf6', '#a78bfa'
        ], // 蓝紫色系渐变：从深到浅
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'vertical',
                shadeIntensity: 0.5,
                inverseColors: true,
                opacityFrom: 1,
                opacityTo: 0.8,
                stops: [0, 100]
            }
        },
        legend: { show: false },
        xaxis: { labels: { style: { fontSize: '12px', fontWeight: 600 } } },
        yaxis: {
            min: 80,
            max: 101, // 留一点空间给100的标签
            tickAmount: 4,
            labels: { formatter: (value) => value.toFixed(0) }
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 67: CTD-ILD患者影像检查比例
// ============================================
export const chart67 = bar()
    .title('CTD-ILD患者影像检查比例')
    .addSeries('检查比例', [81.63, 69.39, 75.51, 79.59, 2.04])
    .categories(['肺通气功能', '肺弥散功能', '胸部高分辨CT', '普通胸CT', '均不能'])
    .customize({
        plotOptions: {
            bar: {
                distributed: true,      // 开启多彩模式（每根柱子颜色不同）
                borderRadius: 8,        // 圆角
                columnWidth: '55%',     // 柱宽
                dataLabels: {
                    position: 'top'     // 标签显示在顶部
                }
            }
        },
        colors: [
            '#1d4ed8', // 肺通气功能：深蓝（功能检查主色）
            '#60a5fa', // 肺弥散功能：浅蓝（功能检查辅色）
            '#0f766e', // 胸部高分辨CT：深青（影像检查主色）
            '#14b8a6', // 普通胸CT：浅青（影像检查辅色）
            '#94a3b8'  // 均不能：蓝灰（中性/无数据）
        ],
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'vertical',       // 垂直渐变模拟立体感
                shadeIntensity: 0.5,
                inverseColors: true,
                opacityFrom: 1,
                opacityTo: 0.8,
                stops: [0, 100]
            }
        },
        dropShadow: {
            enabled: true,
            top: 5,
            left: 5,
            blur: 5,
            opacity: 0.2
        },
        legend: {
            show: false                 // 多彩模式下已通过X轴区分，隐藏图例
        },
        xaxis: {
            labels: {
                style: {
                    fontSize: '14px',
                    fontWeight: 700
                }
            }
        }
    })
    .averageLine()
    .build();

// ============================================
// 导出所有图表数据的映射
// ============================================
export const chartDataMap = {
    '63.png': chart63,
    '64.png': chart64,
    '65.png': chart65,
    '67.png': chart67
};

export default chartDataMap;

