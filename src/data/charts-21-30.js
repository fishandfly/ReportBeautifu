/**
 * data/charts-21-30.js - 图表数据（21-30）
 * 
 * 存放第 21-30 个图表的数据配置
 * 对应图片 21.png - 30.png 的真实数据
 * 
 * 主要内容：
 * - 风湿病患者门诊人次数
 * - 风湿病患者门诊费用
 * - 风湿病患者住院人次数
 * - 风湿病患者平均住院日
 * - 风湿病住院患者次均费用
 */

import { bar } from '../charts/ChartBuilder.js';
import { YEARS, REGIONS } from '../config/constants.js';
import { COLORS } from '../config/theme.js';

// ============================================
// 图表 21: 近三年省内风湿病患者门诊人次数
// ============================================
export const chart21 = bar()
    .title('近三年省内风湿病患者门诊人次数')
    .addSeries('门诊人次数', [335215, 314877, 328673])
    .categories(YEARS)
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
        yaxis: {
            min: 250000,
            labels: { formatter: (val) => (val / 1000).toFixed(0) + 'k' }
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 22: 近三年省内各地区风湿病患者门诊人次数
// ============================================
export const chart22 = bar()
    .title('近三年省内各地区风湿病患者门诊人次数')
    .addSeries('2023年', [1000, 655, 41388, 9756, 23847, 20090, 11672, 5000, 13848, 227959])
    .addSeries('2024年', [3000, 3377, 34439, 9620, 30000, 16986, 28612, 8723, 14528, 165592])
    .addSeries('2025年', [3500, 4224, 36772, 10496, 10000, 20641, 33560, 12336, 18573, 187571])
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
// 图表 23: 近三年省内风湿病患者门诊次均费用（元）
// ============================================
export const chart23 = bar()
    .title('近三年省内风湿病患者门诊次均费用（元）')
    .addSeries('次均费用', [354, 757, 708])
    .categories(YEARS)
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
        legend: { show: false }
    })
    .averageLine()
    .build();

// ============================================
// 图表 24: 近三年省内各地区风湿病患者门诊次均费用（元）
// ============================================
export const chart24 = bar()
    .title('近三年省内各地区风湿病患者门诊次均费用（元）')
    .addSeries('2023年', [350, 294, 379, 561, 300, 354, 467, 150, 213, 473])
    .addSeries('2024年', [320, 350, 2388, 330, 350, 835, 1493, 669, 729, 307])
    .addSeries('2025年', [350, 335, 1096, 374, 350, 1437, 1695, 381, 732, 327])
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
// 图表 25: 近三年省内风湿病患者住院人次数
// ============================================
export const chart25 = bar()
    .title('近三年省内风湿病患者住院人次数')
    .addSeries('住院人次数', [21272, 22430, 23861])
    .categories(YEARS)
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
        yaxis: { min: 20000, max: 25000, tickAmount: 5 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 26: 近三年省内各地区风湿病患者住院人次数
// ============================================
export const chart26 = bar()
    .title('近三年省内各地区风湿病患者住院人次数')
    .addSeries('2023年', [300, 87, 4886, 120, 1449, 498, 325, 160, 123, 13324])
    .addSeries('2024年', [500, 129, 2528, 539, 1500, 464, 988, 1190, 1256, 13966])
    .addSeries('2025年', [500, 429, 3203, 549, 1510, 480, 1006, 1190, 1265, 13729])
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
// 图表 27: 近三年省内风湿病患者平均住院日（天）
// ============================================
export const chart27 = bar()
    .title('近三年省内风湿病患者平均住院日（天）')
    .addSeries('平均住院日', [10.8, 7.7, 7.5])
    .categories(YEARS)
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
        yaxis: { min: 0, max: 12 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 28: 近三年省内各地区风湿病患者平均住院日（天）
// ============================================
export const chart28 = bar()
    .title('近三年省内各地区风湿病患者平均住院日（天）')
    .addSeries('2023年', [12, 10, 9, 25, 7, 8, 8, 10, 10, 9])
    .addSeries('2024年', [10, 9, 8, 10, 6, 7, 6, 7, 7, 8])
    .addSeries('2025年', [10, 8, 8, 9, 6, 7, 6, 7, 6, 8])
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
// 图表 29: 近三年省内风湿病住院患者次均费用（元）
// ============================================
export const chart29 = bar()
    .title('近三年省内风湿病住院患者次均费用（元）')
    .addSeries('次均费用', [5595, 4351, 4400])
    .categories(YEARS)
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
        yaxis: { min: 3000, max: 6000 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 30: 近三年省内各地区风湿病住院患者次均费用（元）
// ============================================
export const chart30 = bar()
    .title('近三年省内各地区风湿病住院患者次均费用（元）')
    .addSeries('2023年', [8000, 4614, 5342, 3500, 6500, 4215, 6000, 5500, 4310, 7966])
    .addSeries('2024年', [5500, 3447, 4201, 3120, 5500, 3385, 3723, 2700, 5057, 7867])
    .addSeries('2025年', [5600, 4136, 4809, 3040, 5500, 1409, 3960, 2660, 5005, 7881])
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
    '21.png': chart21,
    '22.png': chart22,
    '23.png': chart23,
    '24.png': chart24,
    '25.png': chart25,
    '26.png': chart26,
    '27.png': chart27,
    '28.png': chart28,
    '29.png': chart29,
    '30.png': chart30
};

export default chartDataMap;
