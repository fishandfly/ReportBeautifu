/**
 * data/charts-11-20.js - 图表数据（11-20）
 * 
 * 存放第 11-20 个图表的数据配置
 * 对应图片 11.png - 20.png 的真实数据
 */

import { bar } from '../charts/ChartBuilder.js';
import { YEARS, REGIONS } from '../config/constants.js';
import { COLORS } from '../config/theme.js';

// ============================================
// 图表 11: 近三年省内各地区风湿专业从业医生中级职称数
// ============================================
export const chart11 = bar()
    .title('近三年省内各地区风湿专业从业医生中级职称数')
    .addSeries('2023年', [1, 4, 30, 1, 2, 4, 8, 6, 2, 65])
    .addSeries('2024年', [5, 9, 20, 9, 3, 1, 9, 7, 2, 48])
    .addSeries('2025年', [4, 9, 24, 4, 2, 1, 11, 9, 5, 45])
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
// 图表 12: 近三年省内各地区风湿专业从业医生初级职称数
// ============================================
export const chart12 = bar()
    .title('近三年省内各地区风湿专业从业医生初级职称数')
    .addSeries('2023年', [1, 2, 8, 1, 4, 1, 3, 0, 1, 27])
    .addSeries('2024年', [2, 8, 12, 6, 3, 2, 5, 1, 2, 28])
    .addSeries('2025年', [8, 6, 4, 3, 3, 2, 11, 6, 1, 14])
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
// 图表 13: 近三年省内风湿专业从业护士数
// ============================================
export const chart13 = bar()
    .title('近三年省内风湿专业从业护士数')
    .addSeries('从业护士数', [519, 494, 438])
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
// 图表 14: 近三年省内各地区风湿专业从业护士数
// ============================================
export const chart14 = bar()
    .title('近三年省内各地区风湿专业从业护士数')
    .addSeries('2023年', [12, 24, 132, 20, 10, 22, 43, 30, 7, 219])
    .addSeries('2024年', [15, 38, 95, 40, 9, 17, 53, 29, 10, 188])
    .addSeries('2025年', [22, 36, 114, 17, 8, 13, 41, 54, 17, 116])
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
// 图表 15: 近三年省内风湿专业从业护士高级职称数
// ============================================
export const chart15 = bar()
    .title('近三年省内风湿专业从业护士高级职称数')
    .addSeries('高级职称', [42, 89, 52])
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
// 图表 16: 近三年省内风湿专业从业护士中级职称数
// ============================================
export const chart16 = bar()
    .title('近三年省内风湿专业从业护士中级职称数')
    .addSeries('中级职称', [157, 180, 177])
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
        yaxis: { min: 140, max: 190, tickAmount: 4, labels: { formatter: (val) => val.toFixed(0) } }
    })
    .averageLine()
    .build();

// ============================================
// 图表 17: 近三年省内风湿专业从业护士初级职称数
// ============================================
export const chart17 = bar()
    .title('近三年省内风湿专业从业护士初级职称数')
    .addSeries('初级职称', [336, 302, 280])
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
// 图表 18: 近三年省内各地区风湿专业从业护士高级职称数
// ============================================
export const chart18 = bar()
    .title('近三年省内各地区风湿专业从业护士高级职称数')
    .addSeries('2023年', [0, 1, 7, 6, 1, 3, 2, 2, 1, 19])
    .addSeries('2024年', [0, 5, 33, 7, 0, 5, 5, 4, 1, 29])
    .addSeries('2025年', [1, 3, 7, 13, 0, 4, 7, 7, 2, 8])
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
// 图表 19: 近三年省内各地区风湿专业从业护士中级职称数
// ============================================
export const chart19 = bar()
    .title('近三年省内各地区风湿专业从业护士中级职称数')
    .addSeries('2023年', [1, 6, 45, 4, 4, 4, 5, 2, 2, 84])
    .addSeries('2024年', [1, 12, 53, 6, 3, 7, 11, 12, 3, 72])
    .addSeries('2025年', [6, 12, 60, 6, 2, 4, 16, 18, 5, 48])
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
// 图表 20: 近三年省内各地区风湿专业从业护士初级职称数
// ============================================
export const chart20 = bar()
    .title('近三年省内各地区风湿专业从业护士初级职称数')
    .addSeries('2023年', [11, 17, 81, 10, 5, 15, 36, 26, 4, 131])
    .addSeries('2024年', [14, 28, 57, 29, 6, 5, 37, 15, 6, 105])
    .addSeries('2025年', [15, 32, 67, 24, 6, 8, 27, 29, 11, 61])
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
    '11.png': chart11,
    '12.png': chart12,
    '13.png': chart13,
    '14.png': chart14,
    '15.png': chart15,
    '16.png': chart16,
    '17.png': chart17,
    '18.png': chart18,
    '19.png': chart19,
    '20.png': chart20
};

export default chartDataMap;
