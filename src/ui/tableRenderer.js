/**
 * tableRenderer.js - 数据表格渲染器
 * 
 * 负责渲染图表下方的数据表格
 */

import { FONTS, COLORS } from '../config/theme.js';

/**
 * 渲染数据表格
 * @param {HTMLElement} container - 表格容器元素
 * @param {Object} config - 表格配置
 * @param {Array} config.series - 数据系列
 * @param {string[]} config.labels - 列标签
 * @param {string[]} config.colors - 颜色数组
 */
export function renderTable(container, config) {
    if (!container) return;

    const { series, labels, colors } = config;

    if (!series || !labels || series.length === 0) {
        container.innerHTML = '';
        return;
    }

    const html = buildTableHTML(series, labels, colors);
    container.innerHTML = html;
}

/**
 * 构建表格 HTML
 * @param {Array} series - 数据系列
 * @param {string[]} labels - 列标签
 * @param {string[]} colors - 颜色数组
 * @returns {string} HTML 字符串
 */
function buildTableHTML(series, labels, colors) {
    const headerRow = buildHeaderRow(labels);
    const bodyRows = series.map((s, i) => buildDataRow(s, colors[i % colors.length]));

    return `
        <div class="table-container">
            <table class="data-table" style="table-layout: fixed; width: 100%;">
                <thead>
                    ${headerRow}
                </thead>
                <tbody>
                    ${bodyRows.join('')}
                </tbody>
            </table>
        </div>
    `;
}

/**
 * 构建表头行
 * @param {string[]} labels - 列标签
 * @returns {string} HTML 字符串
 */
function buildHeaderRow(labels) {
    const headerStyle = `text-align: center; font-size: ${FONTS.table.header.size};`;
    const firstColStyle = `width: 150px; text-align: right; padding-right: 25px; font-size: ${FONTS.table.header.size};`;

    const labelCells = labels.map(label =>
        `<th style="${headerStyle}">${label}</th>`
    ).join('');

    return `
        <tr>
            <th style="${firstColStyle}">年份</th>
            ${labelCells}
        </tr>
    `;
}

/**
 * 构建数据行
 * @param {Object} seriesItem - 数据系列项
 * @param {string} color - 行颜色
 * @returns {string} HTML 字符串
 */
function buildDataRow(seriesItem, color) {
    const labelStyle = `
        white-space: nowrap;
        font-size: ${FONTS.table.label.size};
        text-align: right;
        padding-right: 25px;
        width: 150px;
    `;
    const cellStyle = `text-align: center; font-size: ${FONTS.table.cell.size};`;
    const markerStyle = `background-color: ${color}; width: 18px; height: 18px;`;

    const dataCells = seriesItem.data.map(val =>
        `<td style="${cellStyle}">${formatValue(val)}</td>`
    ).join('');

    return `
        <tr>
            <td class="highlight" style="${labelStyle}">
                <span class="legend-marker" style="${markerStyle}"></span>
                ${seriesItem.name}
            </td>
            ${dataCells}
        </tr>
    `;
}

/**
 * 格式化数值
 * @param {number} value - 数值
 * @param {Object} options - 格式化选项
 * @returns {string} 格式化后的字符串
 */
export function formatValue(value, options = {}) {
    const { type = 'number', decimals = 0, prefix = '', suffix = '' } = options;

    let formatted;
    switch (type) {
        case 'percentage':
            formatted = value.toFixed(decimals) + '%';
            break;
        case 'currency':
            formatted = '¥' + value.toLocaleString('zh-CN', { minimumFractionDigits: decimals });
            break;
        default:
            formatted = typeof value === 'number'
                ? (decimals > 0 ? value.toFixed(decimals) : value.toLocaleString('zh-CN'))
                : value;
    }

    return prefix + formatted + suffix;
}

/**
 * 清空表格
 * @param {HTMLElement} container - 表格容器元素
 */
export function clearTable(container) {
    if (container) {
        container.innerHTML = '';
    }
}

/**
 * 创建简单表格（不带系列名）
 * @param {HTMLElement} container - 表格容器
 * @param {Object} config - 配置
 * @param {string[]} config.headers - 表头
 * @param {Array[]} config.rows - 行数据
 */
export function renderSimpleTable(container, config) {
    const { headers, rows } = config;

    if (!headers || !rows) {
        container.innerHTML = '';
        return;
    }

    const headerCells = headers.map(h =>
        `<th style="text-align: center; font-size: ${FONTS.table.header.size};">${h}</th>`
    ).join('');

    const bodyRows = rows.map(row => {
        const cells = row.map(cell =>
            `<td style="text-align: center; font-size: ${FONTS.table.cell.size};">${cell}</td>`
        ).join('');
        return `<tr>${cells}</tr>`;
    }).join('');

    container.innerHTML = `
        <div class="table-container">
            <table class="data-table" style="table-layout: fixed; width: 100%;">
                <thead>
                    <tr>${headerCells}</tr>
                </thead>
                <tbody>
                    ${bodyRows}
                </tbody>
            </table>
        </div>
    `;
}

export default {
    renderTable,
    clearTable,
    formatValue,
    renderSimpleTable
};
