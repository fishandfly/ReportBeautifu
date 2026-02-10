/**
 * data/index.js - 数据统一导出
 * 
 * 汇总所有图表数据，便于统一导入
 * 当添加新的图表数据文件时，在这里导入并合并
 */

import chartData01_10 from './charts-01-10.js';
import chartData11_20 from './charts-11-20.js';
import chartData21_30 from './charts-21-30.js';
import chartData31_40 from './charts-31-40.js';
import chartData41_50 from './charts-41-50.js';
import chartData51_62 from './charts-51-62.js';
import chartData63_65 from './charts-63-65.js';
import chartData66_74 from './charts-66-74.js';
import chartData76_82 from './charts-76-82.js';
// 后续可以继续添加更多数据文件：
// ... 最多到 charts-81-90.js

/**
 * 合并所有图表数据
 */
export const allChartData = {
    ...chartData01_10,
    ...chartData11_20,
    ...chartData21_30,
    ...chartData31_40,
    ...chartData41_50,
    ...chartData51_62,
    ...chartData63_65,
    ...chartData66_74,
    ...chartData76_82,
    // 继续添加更多...
};

/**
 * 获取所有图表键名
 * @returns {string[]}
 */
export function getAllChartKeys() {
    return Object.keys(allChartData);
}

/**
 * 获取图表数量
 * @returns {number}
 */
export function getChartCount() {
    return Object.keys(allChartData).length;
}

/**
 * 按前缀筛选图表
 * @param {string} prefix - 前缀，如 '1' 会匹配 '1.png', '10.png' 等
 * @returns {Object}
 */
export function getChartsByPrefix(prefix) {
    const result = {};
    Object.entries(allChartData).forEach(([key, value]) => {
        if (key.startsWith(prefix)) {
            result[key] = value;
        }
    });
    return result;
}

/**
 * 按范围获取图表
 * @param {number} start - 起始编号（含）
 * @param {number} end - 结束编号（含）
 * @returns {Object}
 */
export function getChartsByRange(start, end) {
    const result = {};
    for (let i = start; i <= end; i++) {
        const key = `${i}.png`;
        if (allChartData[key]) {
            result[key] = allChartData[key];
        }
    }
    return result;
}

/**
 * 按图表类型筛选
 * @param {string} type - 图表类型，如 'bar', 'pie', 'donut'
 * @returns {Object}
 */
export function getChartsByType(type) {
    const result = {};
    Object.entries(allChartData).forEach(([key, config]) => {
        if (config.chart?.type === type) {
            result[key] = config;
        }
    });
    return result;
}

/**
 * 搜索图表（按标题关键词）
 * @param {string} keyword - 搜索关键词
 * @returns {Object}
 */
export function searchCharts(keyword) {
    const result = {};
    const lowerKeyword = keyword.toLowerCase();

    Object.entries(allChartData).forEach(([key, config]) => {
        const title = config.title?.text || '';
        if (title.toLowerCase().includes(lowerKeyword)) {
            result[key] = config;
        }
    });

    return result;
}

export default allChartData;
