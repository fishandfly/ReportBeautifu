/**
 * data/charts-51-62.js - 图表数据（51-62）
 * 
 * 存放第 51-62 个图表的数据配置
 * 对应图片 51.png - 62.png 的真实数据
 * 
 * 主要内容：
 * - 活动性LN（狼疮肾炎）患者肾脏穿刺比例
 * - SLE（系统性红斑狼疮）患者住院期间尿蛋白评估比例
 * - SLE患者住院期间疾病活动度评估比例
 * - CTD-ILD患者胸部高分辨CT评估比例
 * - CTD-ILD患者肺功能检查评估比例
 * - CTD-ILD患者自身抗体检查比例
 * 
 * Emoji选择说明：
 * - LN患者（狼疮肾炎）: 🩺 医疗诊断（肾脏穿刺是诊断性操作）
 * - SLE尿蛋白检测: 🧪 试管（尿液检验）
 * - SLE疾病活动度: 🦋 蝴蝶（SLE特征）
 * - CTD-ILD CT评估: 🔬 显微镜/扫描（CT检查）
 * - CTD-ILD肺功能: 🫁 肺部（肺功能检查）
 * - CTD-ILD抗体检查: 🧫 培养皿（抗体检测）
 */

import { bar } from '../charts/ChartBuilder.js';
import { REGIONS } from '../config/constants.js';
import { COLORS } from '../config/theme.js';

// 近两年的年份常量
const YEARS_TWO = ['2024年', '2025年'];

// ============================================
// 图表 51: 近两年省内活动性LN患者肾脏穿刺比例
// LN (狼疮肾炎) 是SLE的肾脏并发症，肾穿刺用于诊断
// ============================================
export const chart51 = bar()
    .title('近两年省内活动性LN患者肾脏穿刺比例')
    .addSeries('肾脏穿刺比例', [19.3, 17.7])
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
        yaxis: { min: 0, max: 25 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 52: 近两年省内各地区活动性LN患者肾脏穿刺比例
// ============================================
export const chart52 = bar()
    .title('近两年省内各地区活动性LN患者肾脏穿刺的比例')
    .addSeries('2024年', [90, 0, 13, 26, 0, 10, 8, 17, 5, 24])
    .addSeries('2025年', [90, 0, 7, 17, 0, 18, 8, 6, 6, 25])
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
// 图表 53: 近两年省内SLE患者住院期间行24小时尿蛋白或尿蛋白肌酐比评估比例
// 尿蛋白检测使用试管emoji
// ============================================
export const chart53 = bar()
    .title('近两年省内SLE患者住院期间行24小时尿蛋白或尿蛋白肌酐比评估比例')
    .addSeries('尿蛋白评估比例', [51.5, 49.9])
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
        yaxis: { min: 40, max: 60, tickAmount: 4 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 54: 近两年省内各地区SLE患者住院期间行24小时尿蛋白或尿蛋白肌酐比评估的比例
// ============================================
export const chart54 = bar()
    .title('近两年省内各地区SLE患者住院期间行24小时尿蛋白或尿蛋白肌酐比评估的比例')
    .addSeries('2024年', [100, 25, 56, 35, 80, 23, 43, 41, 50, 63])
    .addSeries('2025年', [90, 25, 60, 24, 60, 26, 45, 40, 50, 80])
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
// 图表 55: 近两年省内SLE患者住院期间行疾病活动度评估的比例
// SLE疾病活动度评估使用蝴蝶emoji（SLE特征）
// ============================================
export const chart55 = bar()
    .title('近两年省内SLE患者住院期间行疾病活动度评估的比例')
    .addSeries('疾病活动度评估比例', [55.1, 53.6])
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
        yaxis: { min: 45, max: 65, tickAmount: 4 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 56: 近两年省内各地区SLE患者住院期间行疾病活动度评估的比例
// ============================================
export const chart56 = bar()
    .title('近两年省内各地区SLE患者住院期间行疾病活动度评估的比例')
    .addSeries('2024年', [90, 25, 54, 42, 100, 29, 58, 33, 50, 71])
    .addSeries('2025年', [90, 25, 65, 32, 100, 28, 45, 28, 50, 74])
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
// 图表 57: 近两年省内CTD-ILD患者每年行胸部高分辨CT评估的比例
// CT评估使用放大镜/显微镜emoji
// ============================================
export const chart57 = bar()
    .title('近两年省内CTD-ILD患者每年行胸部高分辨CT评估的比例')
    .addSeries('胸部CT评估比例', [55.7, 55.8])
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
        yaxis: { min: 50, max: 60, tickAmount: 2 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 58: 近两年省内各地区CTD-ILD患者行胸部高分辨CT评估的比例
// ============================================
export const chart58 = bar()
    .title('近两年省内各地区CTD-ILD患者行胸部高分辨CT评估的比例')
    .addSeries('2024年', [100, 25, 56, 25, 100, 26, 55, 44, 50, 76])
    .addSeries('2025年', [100, 25, 58, 30, 80, 36, 60, 44, 50, 76])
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
// 图表 59: 近两年省内CTD-ILD患者住院期间行肺功能检查评估的比例
// 肺功能检查使用肺部emoji
// ============================================
export const chart59 = bar()
    .title('近两年省内CTD-ILD患者住院期间行肺功能检查评估的比例')
    .addSeries('肺功能检查比例', [39.0, 44.9])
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
        yaxis: { min: 30, max: 55 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 60: 近两年省内各地区CTD-ILD患者住院期间行肺功能检查评估的比例
// ============================================
export const chart60 = bar()
    .title('近两年省内各地区CTD-ILD患者住院期间行肺功能检查评估的比例')
    .addSeries('2024年', [30, 25, 43, 37, 100, 19, 19, 27, 37, 53])
    .addSeries('2025年', [100, 25, 43, 80, 21, 26, 32, 36, 60])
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
// 图表 61: 近两年省内CTD-ILD患者自身抗体检查的比例
// 抗体检查使用培养皿emoji
// ============================================
export const chart61 = bar()
    .title('近两年省内CTD-ILD患者自身抗体检查的比例')
    .addSeries('自身抗体检查比例', [46.9, 50.7])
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
        yaxis: { min: 40, max: 60 }
    })
    .averageLine()
    .build();

// ============================================
// 图表 62: 近两年省内各地区CTD-ILD患者自身抗体检查比例
// ============================================
export const chart62 = bar()
    .title('近两年省内各地区CTD-ILD患者自身抗体检查比例')
    .addSeries('2024年', [30, 25, 59, 20, 80, 30, 43, 56, 75, 82])
    .addSeries('2025年', [95, 25, 43, 22, 80, 30, 51, 30, 50, 80])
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
    '51.png': chart51,
    '52.png': chart52,
    '53.png': chart53,
    '54.png': chart54,
    '55.png': chart55,
    '56.png': chart56,
    '57.png': chart57,
    '58.png': chart58,
    '59.png': chart59,
    '60.png': chart60,
    '61.png': chart61,
    '62.png': chart62
};

export default chartDataMap;
