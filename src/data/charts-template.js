/**
 * data/charts-template.js - 图表数据模板
 * 
 * 用于快速创建新的图表数据文件
 * 复制此文件并重命名为 charts-XX-XX.js
 * 
 * 使用方法：
 * 1. 复制此文件
 * 2. 重命名为对应的编号范围，如 charts-11-20.js
 * 3. 修改图表配置
 * 4. 在 data/index.js 中导入并合并
 */

import { bar, line, area, pie, donut, radar, radialBar } from '../charts/ChartBuilder.js';
import { YEARS, REGIONS } from '../config/constants.js';
import { COLORS } from '../config/theme.js';

// ============================================
// 柱状图示例 - 单系列
// ============================================
export const chartBar = bar()
    .title('示例：单系列柱状图')
    .addSeries('数据', [100, 200, 150])
    .categories(YEARS)
    .singleColor()
    .pictorial()         // 启用象形图标
    .averageLine()       // 自动添加平均线
    .build();

// ============================================
// 柱状图示例 - 多系列（分组）
// ============================================
export const chartBarGrouped = bar()
    .title('示例：分组柱状图')
    .addSeries('2023年', [10, 20, 30, 40, 50])
    .addSeries('2024年', [15, 25, 35, 45, 55])
    .addSeries('2025年', [20, 30, 40, 50, 60])
    .categories(['A', 'B', 'C', 'D', 'E'])
    .yearColors()
    .grouped()
    .showDataLabels(false)
    .showTable()
    .build();

// ============================================
// 环形图示例
// ============================================
export const chartDonut = donut()
    .title('示例：环形图')
    .series([{ name: '占比', data: [44, 55, 41, 17, 15] }])
    .categories(['分类A', '分类B', '分类C', '分类D', '分类E'])
    .categoricalColors(5)
    .donutSize('55%')
    .customize({
        // 环形图需要用 labels 而不是系列
        series: [44, 55, 41, 17, 15],
        labels: ['分类A', '分类B', '分类C', '分类D', '分类E']
    })
    .build();

// ============================================
// 饼图示例
// ============================================
export const chartPie = pie()
    .title('示例：饼图')
    .customize({
        series: [25, 35, 20, 20],
        labels: ['东部', '西部', '南部', '北部'],
        colors: COLORS.charts.categorical.slice(0, 4)
    })
    .build();

// ============================================
// 雷达图示例
// ============================================
export const chartRadar = radar()
    .title('示例：雷达图')
    .addSeries('2024年', [80, 50, 30, 40, 100, 20])
    .addSeries('2025年', [20, 30, 40, 80, 20, 80])
    .categories(['维度1', '维度2', '维度3', '维度4', '维度5', '维度6'])
    .yearColors()
    .build();

// ============================================
// 环形柱状图示例
// ============================================
export const chartRadialBar = radialBar()
    .title('示例：环形柱状图')
    .customize({
        series: [67, 84, 97, 61],
        labels: ['指标A', '指标B', '指标C', '指标D'],
        colors: COLORS.charts.categorical.slice(0, 4)
    })
    .build();

// ============================================
// 折线图示例
// ============================================
export const chartLine = line()
    .title('示例：折线图')
    .addSeries('趋势A', [10, 41, 35, 51, 49, 62, 69, 91, 148])
    .addSeries('趋势B', [23, 42, 35, 27, 43, 22, 17, 31, 22])
    .categories(['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月'])
    .yearColors()
    .build();

// ============================================
// 面积图示例
// ============================================
export const chartArea = area()
    .title('示例：面积图')
    .addSeries('数据A', [31, 40, 28, 51, 42, 109, 100])
    .addSeries('数据B', [11, 32, 45, 32, 34, 52, 41])
    .categories(['周一', '周二', '周三', '周四', '周五', '周六', '周日'])
    .yearColors()
    .build();

// ============================================
// 导出图表数据映射（修改键名为实际文件名）
// ============================================
export const chartDataMap = {
    // 'XX.png': chartXX,
    // 示例：
    // '11.png': chartBar,
    // '12.png': chartBarGrouped,
    // '13.png': chartDonut,
};

export default chartDataMap;
