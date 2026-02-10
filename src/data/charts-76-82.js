/**
 * data/charts-76-82.js - 图表数据（76-82）
 * 
 * 严格按照 images/xx.png 原图内容与文字进行还原
 */

import { radar, bar, donut } from '../charts/ChartBuilder.js';
import { COLORS, FONTS } from '../config/theme.js';

// ============================================
// 图表 76: 对标 images/76.png (雷达图 - 医学检查项目评分)
// 样式参考: ApexCharts Radar with Polygon Fill
// ============================================
export const chart76 = radar()
    .addSeries('检查项目', [6.14, 5.69, 5.27, 5, 4.94, 3.42, 2.05, 1.55])
    .categories([
        '腰背疼痛痛',
        '腰背痛晨僵',
        '骶髂关节CT',
        '骶髂关节核磁',
        'HLA-B27',
        '骶髂关节X线',
        '脊柱核磁',
        '受累关节或部位彩超'
    ])
    .customize({
        title: { show: false },
        colors: ['#008FFB'],
        chart: {
            type: 'radar',
            toolbar: { show: false }
        },
        stroke: {
            width: 2,
            colors: ['#008FFB']
        },
        fill: {
            opacity: 0.4
        },
        markers: {
            size: 4,
            colors: ['#008FFB'],
            strokeColors: '#fff',
            strokeWidth: 2
        },
        xaxis: {
            categories: [
                '腰背疼痛痛',
                '腰背痛晨僵',
                '骶髂关节CT',
                '骶髂关节核磁',
                'HLA-B27',
                '骶髂关节X线',
                '脊柱核磁',
                '受累关节或部位彩超'
            ],
            labels: {
                style: {
                    fontSize: '18px',
                    fontWeight: 500,
                    colors: ['#64748b', '#64748b', '#64748b', '#64748b', '#64748b', '#64748b', '#64748b', '#64748b']
                }
            }
        },
        yaxis: {
            show: false // 隐藏刻度标签，避免与数据标签重叠
        },
        plotOptions: {
            radar: {
                size: undefined, // 自动计算尺寸，充满容器
                offsetX: 0,
                offsetY: 0,
                polygons: {
                    strokeColors: '#e2e8f0',
                    strokeWidth: 1,
                    connectorColors: '#e2e8f0',
                    fill: {
                        colors: ['#f8fafc', '#fff']
                    }
                }
            }
        },
        legend: {
            show: false
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => val.toFixed(2),
            offsetX: 0,
            offsetY: -8, // 向上偏移，显示在点位上方
            style: {
                fontSize: '16px',
                fontWeight: 600,
                colors: ['#1e40af']
            },
            background: {
                enabled: false
            }
        },
        tooltip: {
            enabled: true,
            y: {
                formatter: (val) => val.toFixed(2)
            }
        }
    })
    .build();

// ============================================
// 图表 77: 对标 images/77.png (水平柱状图 - 药物使用比例)
// 样式参考: ApexCharts Bar Charts with Custom DataLabels
// ============================================
export const chart77 = bar()
    .addSeries('使用比例', [25, 14.06, 10.16, 90.63, 11.72, 64.84, 87.5, 69.53, 54.69])
    .categories([
        '甲氨蝶呤',
        '来氟米特',
        '艾拉莫德',
        '非甾体抗炎药',
        '激素',
        '柳氮磺吡啶',
        '肿瘤坏死因子α拮抗剂',
        '白介素17拮抗剂',
        'JAK抑制剂'
    ])
    .customize({
        title: { show: false },
        colors: ['#008FFB'],
        chart: {
            type: 'bar',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                horizontal: true, // 水平柱状图
                borderRadius: 4,
                barHeight: '60%',
                distributed: false
            }
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => val + '%',
            textAnchor: 'start',
            offsetX: 5,
            offsetY: 7,
            style: {
                fontSize: '18px',
                fontWeight: 700,
                colors: ['#1e40af']
            }
        },
        xaxis: {
            categories: [
                '甲氨蝶呤',
                '来氟米特',
                '艾拉莫德',
                '非甾体抗炎药',
                '激素',
                '柳氮磺吡啶',
                '肿瘤坏死因子α拮抗剂',
                '白介素17拮抗剂',
                'JAK抑制剂'
            ],
            max: 100,
            labels: {
                formatter: (val) => val,
                style: {
                    fontSize: '16px',
                    colors: ['#64748b']
                }
            }
        },
        yaxis: {
            labels: {
                maxWidth: 200,
                style: {
                    fontSize: '18px',
                    fontWeight: 500,
                    colors: ['#374151']
                }
            }
        },
        grid: {
            borderColor: '#e2e8f0',
            strokeDashArray: 4,
            xaxis: { lines: { show: true } },
            yaxis: { lines: { show: false } }
        },
        legend: { show: false },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'horizontal',
                shadeIntensity: 0.25,
                gradientToColors: undefined,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 0.85,
                stops: [0, 100]
            }
        },
        tooltip: {
            enabled: true,
            y: {
                formatter: (val) => val + '%'
            }
        }
    })
    .build();
// ============================================
// 图表 78: 对标 images/78.png (水平柱状图 - 生物制剂使用比例)
// ============================================
export const chart78 = bar()
    .addSeries('使用比例', [82.03, 12.5, 5.47])
    .categories([
        '肿瘤坏死因子α拮抗剂',
        '白介素17拮抗剂',
        'JAK抑制剂'
    ])
    .customize({
        title: { show: false },
        colors: ['#008FFB'],
        chart: {
            type: 'bar',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                horizontal: true,
                borderRadius: 4,
                barHeight: '60%',
                distributed: false
            }
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => val + '%',
            textAnchor: 'start',
            offsetX: 5,
            offsetY: 7,
            style: {
                fontSize: '18px',
                fontWeight: 700,
                colors: ['#1e40af']
            }
        },
        xaxis: {
            max: 100,
            labels: {
                formatter: (val) => val,
                style: {
                    fontSize: '16px',
                    colors: ['#64748b']
                }
            }
        },
        yaxis: {
            labels: {
                maxWidth: 300, // 增加宽度，确保完整显示
                style: {
                    fontSize: '18px',
                    fontWeight: 500,
                    colors: ['#374151']
                }
            }
        },
        grid: {
            borderColor: '#e2e8f0',
            strokeDashArray: 4,
            xaxis: { lines: { show: true } },
            yaxis: { lines: { show: false } }
        },
        legend: { show: false },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'horizontal',
                shadeIntensity: 0.25,
                gradientToColors: undefined,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 0.85,
                stops: [0, 100]
            }
        },
        tooltip: {
            enabled: true,
            y: {
                formatter: (val) => val + '%'
            }
        }
    })
    .build();

// ============================================
// 图表 79: 对标 images/79.png (水平柱状图 - 检验项目开展情况)
// ============================================
export const chart79 = bar()
    .addSeries('开展比例', [79.69, 92.19, 87.5, 74.22, 75.78, 99.22, 94.53, 68.75])
    .categories([
        '肿瘤标志物',
        '乙肝',
        '丙肝',
        '梅毒',
        '艾滋病抗体',
        '尿检',
        '胸CT',
        '抗核抗体'
    ])
    .customize({
        title: { show: false },
        colors: ['#008FFB'],
        chart: {
            type: 'bar',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                horizontal: true,
                borderRadius: 4,
                barHeight: '60%',
                distributed: false
            }
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => val + '%',
            textAnchor: 'start',
            offsetX: 5,
            offsetY: 7,
            style: {
                fontSize: '18px',
                fontWeight: 700,
                colors: ['#1e40af']
            }
        },
        xaxis: {
            max: 120,
            labels: {
                formatter: (val) => val,
                style: {
                    fontSize: '16px',
                    colors: ['#64748b']
                }
            }
        },
        yaxis: {
            labels: {
                maxWidth: 200,
                style: {
                    fontSize: '18px',
                    fontWeight: 500,
                    colors: ['#374151']
                }
            }
        },
        grid: {
            borderColor: '#e2e8f0',
            strokeDashArray: 4,
            xaxis: { lines: { show: true } },
            yaxis: { lines: { show: false } }
        },
        legend: { show: false },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'horizontal',
                shadeIntensity: 0.25,
                gradientToColors: undefined,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 0.85,
                stops: [0, 100]
            }
        },
        tooltip: {
            enabled: true,
            y: {
                formatter: (val) => val + '%'
            }
        }
    })
    .build();

// ============================================
// 图表 81: 对标 images/81.png (水平柱状图 - 药物使用详情)
// ============================================
export const chart81 = bar()
    .addSeries('使用比例', [46.09, 28.91, 13.28, 24.22, 89.06, 92.97, 53.13, 85.16, 66.41, 57.03, 16.41, 32.03, 70.31, 57.81])
    .categories([
        '甲氨蝶呤',
        '来氟米特',
        '艾拉莫德',
        '非甾体抗炎药',
        '激素',
        '羟氯喹',
        '环孢素',
        '吗替麦考酚酯',
        '环磷酰胺',
        '贝利尤单抗',
        'JAK抑制剂',
        '利妥昔单抗',
        '奎宁丙嗪',
        '他克莫司'
    ])
    .customize({
        title: { show: false },
        colors: ['#008FFB'],
        chart: {
            type: 'bar',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                horizontal: true,
                borderRadius: 4,
                barHeight: '60%',
                distributed: false
            }
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => val + '%',
            textAnchor: 'start',
            offsetX: 5,
            offsetY: 7,
            style: {
                fontSize: '18px',
                fontWeight: 700,
                colors: ['#1e40af']
            }
        },
        xaxis: {
            max: 100,
            labels: {
                formatter: (val) => val,
                style: {
                    fontSize: '16px',
                    colors: ['#64748b']
                }
            }
        },
        yaxis: {
            labels: {
                maxWidth: 200,
                style: {
                    fontSize: '18px',
                    fontWeight: 500,
                    colors: ['#374151']
                }
            }
        },
        grid: {
            borderColor: '#e2e8f0',
            strokeDashArray: 4,
            xaxis: { lines: { show: true } },
            yaxis: { lines: { show: false } }
        },
        legend: { show: false },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'horizontal',
                shadeIntensity: 0.25,
                gradientToColors: undefined,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 0.85,
                stops: [0, 100]
            }
        },
        tooltip: {
            enabled: true,
            y: {
                formatter: (val) => val + '%'
            }
        }
    })
    .build();
// ============================================
// 图表 80: 对标 images/80.png (垂直柱状图 - 随访频率)
// ============================================
export const chart80 = bar()
    .addSeries('比例', [4.69, 28.13, 19.53, 31.25, 2.34, 0, 14.06])
    .categories([
        '1-2周',
        '3-4周',
        '1-2个月',
        '每3个月',
        '每半年',
        '每年',
        '随机，根据患者病情'
    ])
    .customize({
        title: { show: false },
        colors: ['#008FFB'],
        chart: {
            type: 'bar',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                horizontal: false, // 垂直柱状图
                borderRadius: 4,
                columnWidth: '60%',
                distributed: false
            }
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => val + '%',
            offsetY: -35,
            style: {
                fontSize: '24px',
                fontWeight: 700,
                colors: ['#1e40af']
            }
        },
        xaxis: {
            categories: [
                '1-2周',
                '3-4周',
                '1-2个月',
                '每3个月',
                '每半年',
                '每年',
                '随机，根据患者病情'
            ],
            labels: {
                rotate: -45,
                rotateAlways: true,
                style: {
                    fontSize: '24px',
                    colors: ['#374151']
                }
            }
        },
        yaxis: {
            max: 40,
            labels: {
                style: {
                    fontSize: '24px',
                    colors: ['#64748b']
                }
            }
        },
        grid: {
            borderColor: '#e2e8f0',
            strokeDashArray: 4,
            xaxis: { lines: { show: false } },
            yaxis: { lines: { show: true } }
        },
        legend: { show: false },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'vertical',
                shadeIntensity: 0.25,
                gradientToColors: undefined,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 0.85,
                stops: [0, 100]
            }
        },
        tooltip: {
            enabled: true,
            y: {
                formatter: (val) => val + '%'
            }
        }
    })
    .build();

// ============================================
// 图表 82: 对标 images/82.png (垂直柱状图 - 生物制剂使用)
// ============================================
export const chart82 = bar()
    .addSeries('比例', [41.41, 1.56, 49.22, 7.81])
    .categories([
        '贝利尤单抗',
        'JAK抑制剂',
        '奎宁丙嗪',
        '利妥昔单抗'
    ])
    .customize({
        title: { show: false },
        colors: ['#008FFB'],
        chart: {
            type: 'bar',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                horizontal: false, // 垂直柱状图
                borderRadius: 4,
                columnWidth: '60%',
                distributed: false
            }
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => val + '%',
            offsetY: -35,
            style: {
                fontSize: '24px',
                fontWeight: 700,
                colors: ['#1e40af']
            }
        },
        xaxis: {
            categories: [
                '贝利尤单抗',
                'JAK抑制剂',
                '奎宁丙嗪',
                '利妥昔单抗'
            ],
            labels: {
                style: {
                    fontSize: '24px',
                    colors: ['#374151']
                }
            }
        },
        yaxis: {
            max: 60,
            labels: {
                style: {
                    fontSize: '24px',
                    colors: ['#64748b']
                }
            }
        },
        grid: {
            borderColor: '#e2e8f0',
            strokeDashArray: 4,
            xaxis: { lines: { show: false } },
            yaxis: { lines: { show: true } }
        },
        legend: { show: false },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                type: 'vertical',
                shadeIntensity: 0.25,
                gradientToColors: undefined,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 0.85,
                stops: [0, 100]
            }
        },
        tooltip: {
            enabled: true,
            y: {
                formatter: (val) => val + '%'
            }
        }
    })
    .build();

// ============================================
// 导出图表数据映射
// ============================================
export const chartDataMap = {
    '76.png': chart76,
    '77.png': chart77,
    '78.png': chart78,
    '79.png': chart79,
    '80.png': chart80,
    '81.png': chart81,
    '82.png': chart82
};

export default chartDataMap;

