/**
 * data/charts-41-50.js - 图表数据（41-50）
 * 
 * 存放第 41-50 个图表的数据配置
 * 对应图片 41.png - 50.png 的真实数据
 * 
 * 主要内容：
 * - CTD-ILD（结缔组织病相关间质性肺病）患者门诊/住院数据
 * - RA（类风湿性关节炎）患者MTX使用比例
 * - RA患者激素使用比例
 * - RA患者疾病活动度评估比例
 * 
 * Emoji选择说明：
 * - CTD-ILD患者: 🫁 肺部图标（间质性肺病主要影响肺部）
 * - MTX使用: 💉 注射器（药物治疗）
 * - 激素使用: 💊 药丸
 * - 疾病活动度评估: 📋 评估表
 */

import { bar } from '../charts/ChartBuilder.js';
import { REGIONS } from '../config/constants.js';
import { COLORS } from '../config/theme.js';

// 近两年的年份常量
const YEARS_TWO = ['2024年', '2025年'];

// ============================================
// 图表 41: 近两年省内CTD-ILD门诊人次数
// CTD-ILD (结缔组织病相关间质性肺病) 使用肺部emoji
// ============================================
export const chart41 = bar()
    .title('近两年省内CTD-ILD门诊人次数')
    .addSeries('CTD-ILD门诊人次', [4763, 14025])
    .categories(YEARS_TWO)
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 8,
                columnWidth: '40%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [COLORS.year['2024'], COLORS.year['2025']],
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        },
        legend: { show: false }
    })
    .averageLine()
    .build();

// ============================================
// 图表 42: 近两年省内各地区CTD-ILD门诊人次数
// ============================================
export const chart42 = bar()
    .title('近两年省内各地区CTD-ILD门诊人次数')
    .addSeries('2024年', [150, 50, 242, 236, 600, 431, 78, 224, 94, 2658])
    .addSeries('2025年', [80, 50, 2565, 354, 700, 120, 108, 237, 1486, 8325])
    .categories(REGIONS)
    .yearColors()
    .grouped()
    .showDataLabels(false)
    .showTable()
    .customize({
        plotOptions: { bar: { borderRadius: 4 } },
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 43: 近两年省内CTD-ILD住院人次数
// ============================================
export const chart43 = bar()
    .title('近两年省内CTD-ILD住院人次数')
    .addSeries('CTD-ILD住院人次', [1406, 4286])
    .categories(YEARS_TWO)
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 8,
                columnWidth: '40%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [COLORS.year['2024'], COLORS.year['2025']],
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        },
        legend: { show: false }
    })
    .averageLine()
    .build();

// ============================================
// 图表 44: 近两年省内各地区CTD-ILD住院人次数
// ============================================
export const chart44 = bar()
    .title('近两年省内各地区CTD-ILD住院人次数')
    .addSeries('2024年', [30, 10, 169, 29, 60, 63, 40, 85, 15, 880])
    .addSeries('2025年', [150, 10, 164, 41, 60, 86, 39, 117, 15, 3604])
    .categories(REGIONS)
    .yearColors()
    .grouped()
    .showDataLabels(false)
    .showTable()
    .customize({
        plotOptions: { bar: { borderRadius: 4 } },
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 45: 近两年省内RA患者MTX使用比例
// MTX (甲氨蝶呤) 是RA的一线治疗药物，使用注射器emoji
// ============================================
export const chart45 = bar()
    .title('近两年省内RA患者MTX使用比例')
    .addSeries('MTX使用比例', [54.2, 59.1])
    .categories(YEARS_TWO)
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 8,
                columnWidth: '40%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [COLORS.year['2024'], COLORS.year['2025']],
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        },
        legend: { show: false },
        yaxis: { min: 40, max: 70, tickAmount: 3 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 46: 近两年省内各地区RA患者MTX使用比例
// ============================================
export const chart46 = bar()
    .title('近两年省内各地区RA患者MTX使用比例')
    .addSeries('2024年', [30, 85, 68, 85, 50, 20, 43, 18, 73, 71])
    .addSeries('2025年', [96, 82, 72, 52, 70, 25, 33, 21, 63, 78])
    .categories(REGIONS)
    .yearColors()
    .grouped()
    .showDataLabels(false)
    .showTable()
    .customize({
        plotOptions: { bar: { borderRadius: 4 } },
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 47: 近两年省内RA患者激素使用比例
// 激素使用采用药丸emoji
// ============================================
export const chart47 = bar()
    .title('近两年省内RA患者激素使用比例')
    .addSeries('激素使用比例', [22.3, 19.7])
    .categories(YEARS_TWO)
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 8,
                columnWidth: '40%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [COLORS.year['2024'], COLORS.year['2025']],
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        },
        legend: { show: false },
        yaxis: { min: 15, max: 25, tickAmount: 2 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 48: 近两年省内各地区RA患者激素使用比例
// ============================================
export const chart48 = bar()
    .title('近两年省内各地区RA患者激素使用比例')
    .addSeries('2024年', [20, 19, 15, 26, 5, 21, 16, 26, 45, 32])
    .addSeries('2025年', [30, 19, 23, 10, 4, 13, 16, 25, 24, 34])
    .categories(REGIONS)
    .yearColors()
    .grouped()
    .showDataLabels(false)
    .showTable()
    .customize({
        plotOptions: { bar: { borderRadius: 4 } },
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 49: 近两年省内RA患者疾病活动度评估比例
// 疾病活动度评估使用评估表emoji
// ============================================
export const chart49 = bar()
    .title('近两年省内RA患者疾病活动度评估比例')
    .addSeries('疾病活动度评估比例', [60.7, 72.8])
    .categories(YEARS_TWO)
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 8,
                columnWidth: '40%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [COLORS.year['2024'], COLORS.year['2025']],
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        },
        legend: { show: false },
        yaxis: { min: 50, max: 80, tickAmount: 3 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 50: 近两年省内各地区RA患者疾病活动度评估比例
// ============================================
export const chart50 = bar()
    .title('近两年省内各地区RA患者疾病活动度评估比例')
    .addSeries('2024年', [100, 58, 71, 46, 100, 13, 58, 40, 45, 67])
    .addSeries('2025年', [100, 58, 78, 51, 100, 18, 40, 144, 70, 69])
    .categories(REGIONS)
    .yearColors()
    .grouped()
    .showDataLabels(false)
    .showTable()
    .customize({
        plotOptions: { bar: { borderRadius: 4 } },
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        }
    })
    .averageLine()
    .build();

// ============================================
// 导出所有图表数据的映射
// ============================================
export const chartDataMap = {
    '41.png': chart41,
    '42.png': chart42,
    '43.png': chart43,
    '44.png': chart44,
    '45.png': chart45,
    '46.png': chart46,
    '47.png': chart47,
    '48.png': chart48,
    '49.png': chart49,
    '50.png': chart50
};

export default chartDataMap;
