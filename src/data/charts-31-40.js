/**
 * data/charts-31-40.js - 图表数据（31-40）
 * 
 * 存放第 31-40 个图表的数据配置
 * 对应图片 31.png - 40.png 的真实数据
 * 
 * 主要内容：
 * - 风湿病住院患者药占比
 * - SLE（系统性红斑狼疮）患者门诊/住院数据
 * - RA（类风湿性关节炎）患者门诊/住院数据
 * 
 * Emoji选择说明：
 * - 药占比: 💊 药丸
 * - SLE患者: 🦋 蝴蝶 (SLE的蝴蝶疹/面部红斑是典型特征)
 * - RA患者: 🦴 骨头 (RA主要影响关节和骨骼)
 */

import { bar } from '../charts/ChartBuilder.js';
import { REGIONS } from '../config/constants.js';
import { COLORS } from '../config/theme.js';

// 近两年的年份常量
const YEARS_TWO = ['2024年', '2025年'];

// ============================================
// 图表 31: 近三年省内风湿病住院患者药占比（%）
// ============================================
export const chart31 = bar()
    .title('近三年省内风湿病住院患者药占比（%）')
    .addSeries('药占比', [32.5, 22.0, 21.1])
    .categories(['2023年', '2024年', '2025年'])
    .customize({
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 8,
                columnWidth: '45%',
                dataLabels: { position: 'top' }
            }
        },
        colors: [COLORS.year['2023'], COLORS.year['2024'], COLORS.year['2025']],
        fill: {
            type: 'gradient',
            gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, inverseColors: true, opacityFrom: 1, opacityTo: 0.8, stops: [0, 100] }
        },
        legend: { show: false },
        yaxis: { min: 15, max: 35, tickAmount: 4 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 32: 近三年省内各地区风湿病住院患者药占比（%）
// ============================================
export const chart32 = bar()
    .title('近三年省内各地区风湿病住院患者药占比（%）')
    .addSeries('2023年', [40, 35, 30, 60, 15, 26, 26, 39, 18, 35])
    .addSeries('2024年', [35, 19, 28, 29, 20, 19, 13, 10, 26, 21])
    .addSeries('2025年', [30, 18, 29, 22, 20, 19, 12, 16, 24, 21])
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
// 图表 33: 近两年省内SLE患者门诊人次数
// SLE (系统性红斑狼疮) 使用蝴蝶emoji，代表其特征性蝴蝶疹
// ============================================
export const chart33 = bar()
    .title('近两年省内SLE患者门诊人次数')
    .addSeries('SLE门诊人次', [17946, 31564])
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
// 图表 34: 近两年省内各地区SLE门诊人次数
// ============================================
export const chart34 = bar()
    .title('近两年省内各地区SLE门诊人次数')
    .addSeries('2024年', [200, 74, 1807, 444, 300, 205, 161, 275, 1747, 12733])
    .addSeries('2025年', [200, 73, 2697, 337, 3500, 273, 188, 333, 1576, 22387])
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
// 图表 35: 近两年省内SLE住院人次数
// ============================================
export const chart35 = bar()
    .title('近两年省内SLE住院人次数')
    .addSeries('SLE住院人次', [4529, 7905])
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
// 图表 36: 近两年省内各地区SLE住院人次数
// ============================================
export const chart36 = bar()
    .title('近两年省内各地区SLE住院人次数')
    .addSeries('2024年', [50, 54, 489, 45, 500, 33, 131, 133, 144, 2950])
    .addSeries('2025年', [60, 74, 1726, 51, 609, 84, 129, 169, 104, 4899])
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
// 图表 37: 近两年省内RA门诊人次数
// RA (类风湿性关节炎) 使用骨头emoji，代表其对关节的影响
// ============================================
export const chart37 = bar()
    .title('近两年省内RA门诊人次数')
    .addSeries('RA门诊人次', [56494, 78538])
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
// 图表 38: 近两年省内各地区RA门诊人次数
// ============================================
export const chart38 = bar()
    .title('近两年省内各地区RA门诊人次数')
    .addSeries('2024年', [2000, 245, 3807, 3736, 6000, 2676, 2371, 3838, 7574, 24247])
    .addSeries('2025年', [3000, 583, 5242, 3871, 7000, 2703, 2560, 1684, 9347, 42548])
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
// 图表 39: 近两年省内RA住院人次数
// ============================================
export const chart39 = bar()
    .title('近两年省内RA住院人次数')
    .addSeries('RA住院人次', [7716, 14203])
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
// 图表 40: 近两年省内各地区RA住院人次数
// ============================================
export const chart40 = bar()
    .title('近两年省内各地区RA住院人次数')
    .addSeries('2024年', [450, 53, 1452, 233, 600, 422, 340, 1240, 667, 2259])
    .addSeries('2025年', [550, 242, 1921, 239, 650, 2105, 358, 298, 635, 7205])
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
    '31.png': chart31,
    '32.png': chart32,
    '33.png': chart33,
    '34.png': chart34,
    '35.png': chart35,
    '36.png': chart36,
    '37.png': chart37,
    '38.png': chart38,
    '39.png': chart39,
    '40.png': chart40
};

export default chartDataMap;
