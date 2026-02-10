/**
 * data/charts-66-74.js - 图表数据（66-74）
 * 
 * 严格按照 images/xx.png 原图内容与文字进行还原
 * 视觉规格：2.5D浮雕风格、明亮色系、底部图例、无标题
 */

import { pie, donut } from '../charts/ChartBuilder.js';
import { COLORS, FONTS } from '../config/theme.js';

// 定义渐变环形图样式 (对标 ApexCharts Gradient Donut 风格)
const donutOriginalStyle = (labels) => ({
    labels: labels,
    title: { show: false },
    colors: ['#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0'], // 原图配色
    chart: {
        type: 'donut',
    },
    plotOptions: {
        pie: {
            startAngle: -90,
            endAngle: 270,
            donut: {
                size: '65%',
                labels: { show: false }
            },
            expandOnClick: true,
            dataLabels: {
                enabled: true, // 开启外部模式
                offset: 80,    // 大幅外扩，确保标签在环块外侧
                minAngleToShowLabel: 2
            }
        }
    },
    dataLabels: {
        enabled: true,
        formatter: (val) => val.toFixed(2) + '%',
        style: {
            fontSize: '20px',
            fontWeight: 900,
            colors: ['#333'] // 深色易读
        },
        dropShadow: { enabled: false }
    },
    stroke: {
        show: false // 渐变风格通常不显示描边
    },
    legend: {
        show: true,
        position: 'bottom',
        offsetY: 8,
        fontSize: '24px', // 加大图例字号
        fontWeight: 500,
        markers: { radius: 12, width: 16, height: 16 }
    },
    fill: {
        type: 'gradient',
        gradient: {
            shade: 'dark',
            type: 'horizontal',
            shadeIntensity: 0.5,
            gradientToColors: undefined, // 使用 colors 中的颜色自动渐变
            inverseColors: true,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100]
        }
    },
    tooltip: {
        enabled: true,
        fillSeriesColor: false
    },
    responsive: [{
        breakpoint: 480,
        options: {
            chart: { width: 200 },
            legend: { position: 'bottom' }
        }
    }]
});



// ============================================
// 图表 66: 对标 images/66.png (关节影像学检查能力)
// ============================================
export const chart66 = donut()
    .series([97.96, 87.76, 91.84, 4.08])
    .customize(donutOriginalStyle(['关节X线', '关节超声', '关节MRI', '均不能']))
    .build();


// ============================================
// 图表 68: 对标 images/68.png (骨髓穿刺技术服务能力)
// ============================================
export const chart68 = donut()
    .series([34.69, 36.73, 28.57])
    .customize(donutOriginalStyle([
        '本院不可以进行骨髓穿刺',
        '本院可以独立完成穿刺并出具报告',
        '本院可实施穿刺但报告需外送'
    ]))
    .build();

// ============================================
// 图表 69: 对标 images/69.png (肾脏穿刺活检服务能力)
// ============================================
export const chart69 = donut()
    .series([55.1, 20.41, 24.49])
    .customize(donutOriginalStyle([
        '本院不可以进行肾穿刺',
        '本院可以独立完成穿刺及病理报告',
        '本院可实施穿刺但病理报告需外送'
    ]))
    .build();

// ============================================
// 图表 70: 对标 images/70.png (支气管镜检查认可度)
// ============================================
export const chart70 = donut()
    .series([69.39, 30.61])
    .customize(donutOriginalStyle(['认可本院开展支气管镜可行性', '持保留态度/不可以']))
    .build();

// ============================================
// 图表 71: 对标 images/71.png (肌电图检查可及性)
// ============================================
export const chart71 = donut()
    .series([55.1, 44.9])
    .customize(donutOriginalStyle(['具备开展肌电图检查条件', '仍无法提供肌电图检查服务']))
    .build();

// ============================================
// 图表 72: 对标 images/72.png (骨科对AS诊治了解程度)
// ============================================
export const chart72 = donut()
    .series([6.12, 30.61, 18.37, 26.53, 18.37])
    .customize(donutOriginalStyle([
        '完全不了解',
        '少部分医生了解',
        '一半医生了解',
        '大部分医生了解',
        '全部医生了解'
    ]))
    .build();

// ============================================
// 图表 73: 对标 images/73.png (肾内科对狼疮肾炎了解程度)
// ============================================
export const chart73 = donut()
    .series([4.08, 20.41, 8.16, 36.73, 30.61])
    .customize(donutOriginalStyle([
        '完全不了解',
        '少部分医生了解',
        '一半医生了解',
        '大部分医生了解',
        '全部医生了解'
    ]))
    .build();

// ============================================
// 图表 74: 对标 images/74.png (血液内科对SLE血液损害了解程度)
// ============================================
export const chart74 = donut()
    .series([6.12, 28.57, 4.08, 38.78, 22.45])
    .customize(donutOriginalStyle([
        '完全不了解',
        '少部分医生了解',
        '一半医生了解',
        '大部分医生了解',
        '全部医生了解'
    ]))
    .build();

// ============================================
// 导出图表数据映射
// ============================================
export const chartDataMap = {
    '66.png': chart66,
    '68.png': chart68,
    '69.png': chart69,
    '70.png': chart70,
    '71.png': chart71,
    '72.png': chart72,
    '73.png': chart73,
    '74.png': chart74
};

export default chartDataMap;
