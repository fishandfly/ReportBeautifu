/**
 * data/charts-01-10.js - 图表数据（1-10）
 * 
 * 存放第 1-10 个图表的数据配置
 * 使用 ChartBuilder 构建配置
 */

import { bar } from '../charts/ChartBuilder.js';
import { YEARS, REGIONS } from '../config/constants.js';
import { COLORS } from '../config/theme.js';

// ============================================
// 图表 1: 近三年省内收治风湿病患者床位数
// ============================================
export const chart1 = bar()
    .title('近三年省内收治风湿病患者床位数')
    .addSeries('床位数', [1350, 1249, 1012])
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
        legend: { show: false }
    })
    .averageLine()
    .build();

// ============================================
// 图表 2: 近三年省内各地区收治风湿病患者床位数
// ============================================
export const chart2 = bar()
    .title('近三年省内各地区收治风湿病患者床位数')
    .addSeries('2023年', [50, 56, 297, 30, 25, 30, 83, 68, 10, 701])
    .addSeries('2024年', [30, 101, 259, 83, 50, 26, 114, 63, 20, 503])
    .addSeries('2025年', [28, 76, 179, 60, 50, 27, 102, 124, 45, 321])
    .categories(REGIONS)
    .yearColors()
    .grouped()
    .showDataLabels(false)
    .showTable()
    .customize({
        plotOptions: {
            bar: { borderRadius: 4 }
        },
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
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 3: 近三年省内风湿病专业从业医生数
// ============================================
export const chart3 = bar()
    .title('近三年省内风湿病专业从业医生数')
    .addSeries('医生数', [326, 293, 276])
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
        legend: { show: false }
    })
    .averageLine()
    .build();

// ============================================
// 图表 4: 近三年省内各地区风湿专业从业医生数
// ============================================
export const chart4 = bar()
    .title('近三年省内各地区风湿专业从业医生数')
    .addSeries('2023年', [4, 11, 69, 14, 8, 13, 22, 10, 6, 169])
    .addSeries('2024年', [5, 21, 52, 25, 11, 7, 28, 12, 8, 124])
    .addSeries('2025年', [7, 24, 56, 11, 7, 9, 29, 21, 12, 100])
    .categories(REGIONS)
    .yearColors()
    .grouped()
    .showDataLabels(false)
    .showTable()
    .customize({
        plotOptions: {
            bar: { borderRadius: 4 }
        },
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
        }
    })
    .averageLine()
    .build();

// ============================================
// 图表 5: 近三年省内风湿专业从业医生正高职称数
// ============================================
export const chart5 = bar()
    .title('近三年省内风湿专业从业医生正高职称数')
    .addSeries('正高职称', [70, 61, 54])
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
        legend: { show: false }
    })
    .averageLine()
    .build();

// ============================================
// 图表 6: 近三年省内风湿专业从业医生副高职称数
// ============================================
export const chart6 = bar()
    .title('近三年省内风湿专业从业医生副高职称数')
    .addSeries('副高职称', [90, 86, 84])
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
        yaxis: { min: 80, max: 95, tickAmount: 3, labels: { formatter: (val) => val.toFixed(0) } }
    })
    .averageLine()
    .build();

// ============================================
// 图表 7: 近三年省内风湿专业从业医生中级职称数
// ============================================
export const chart7 = bar()
    .title('近三年省内风湿专业从业医生中级职称数')
    .addSeries('中级职称', [123, 113, 114])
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
        yaxis: { min: 100, max: 130, tickAmount: 3, labels: { formatter: (val) => val.toFixed(0) } }
    })
    .averageLine()
    .build();

// ============================================
// 图表 8: 近三年省内风湿专业从业医生初级职称数
// ============================================
export const chart8 = bar()
    .title('近三年省内风湿专业从业医生初级职称数')
    .addSeries('初级职称', [48, 69, 58])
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
        legend: { show: false }
    })
    .averageLine()
    .build();

// ============================================
// 图表 9: 近三年省内各地区风湿专业从业医生正高职称数
// ============================================
export const chart9 = bar()
    .title('近三年省内各地区风湿专业从业医生正高职称数')
    .addSeries('2023年', [1, 0, 13, 6, 1, 4, 5, 1, 2, 37])
    .addSeries('2024年', [1, 3, 11, 6, 2, 4, 5, 1, 2, 26])
    .addSeries('2025年', [1, 3, 9, 5, 1, 3, 4, 4, 3, 21])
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
// 图表 10: 近三年省内各地区风湿专业从业医生副高职称数
// ============================================
export const chart10 = bar()
    .title('近三年省内各地区风湿专业从业医生副高职称数')
    .addSeries('2023年', [1, 5, 20, 6, 1, 4, 6, 3, 1, 43])
    .addSeries('2024年', [0, 7, 17, 6, 3, 3, 10, 2, 2, 36])
    .addSeries('2025年', [1, 6, 18, 7, 1, 4, 10, 8, 3, 26])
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
    '1.png': chart1,
    '2.png': chart2,
    '3.png': chart3,
    '4.png': chart4,
    '5.png': chart5,
    '6.png': chart6,
    '7.png': chart7,
    '8.png': chart8,
    '9.png': chart9,
    '10.png': chart10
};

export default chartDataMap;
