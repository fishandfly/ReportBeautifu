/**
 * pictorialRenderer.js - 象形图标渲染器
 * 
 * 负责在柱状图上绘制象形图标堆叠效果
 * 支持 SVG 图标和 Emoji 图标、自动布局、颜色定制
 */

import { getIconByTitle, getIconPath, getEmojiIcon } from '../config/icons.js';
import { SIZES } from '../config/theme.js';

// ============================================
// 象形图标渲染核心函数
// ============================================

/**
 * 在柱状图上渲染象形图标堆叠
 * @param {Object} chartContext - ApexCharts 上下文
 * @param {Object} config - 渲染配置
 * @param {Object} config.icon - 图标对象 { type: 'emoji'|'svg', value: string }
 * @param {string} config.color - 图标填充颜色（仅用于 SVG）
 * @param {number} config.iconSize - 单个图标尺寸（默认48）
 * @param {number} config.iconGap - 图标间隙（默认6）
 * @param {number} config.maxCols - 最大列数（默认3）
 */
export function renderPictorialIcons(chartContext, config) {
    const {
        icon,
        color,
        iconSize = SIZES.pictorial.iconSize,
        iconGap = SIZES.pictorial.iconGap,
        maxCols = SIZES.pictorial.maxCols
    } = config;

    const svg = chartContext.el.querySelector('svg');
    if (!svg) return;

    // 移除之前绘制的图标组（避免重复绘制）
    clearPictorialIcons(svg);

    // 获取所有柱子元素
    const bars = svg.querySelectorAll('.apexcharts-bar-area');
    if (!bars.length) return;

    bars.forEach((bar) => {
        renderIconsOnBar(bar, { icon, color, iconSize, iconGap, maxCols });
    });
}

/**
 * 清除已有的象形图标
 * @param {SVGElement} svg - SVG 元素
 */
export function clearPictorialIcons(svg) {
    svg.querySelectorAll('.pictorial-icons-group').forEach(g => g.remove());
}

/**
 * 在单个柱子上渲染图标
 * @param {SVGElement} bar - 柱子元素
 * @param {Object} config - 渲染配置
 */
function renderIconsOnBar(bar, config) {
    const { icon, color, iconSize, iconGap, maxCols } = config;
    const rect = bar.getBBox();
    const barWidth = rect.width;
    const barHeight = rect.height;
    const barX = rect.x;
    const barY = rect.y;

    // 根据柱子宽度计算列数（限制在 1-maxCols 之间）
    const cellSize = iconSize + iconGap;
    let cols = Math.floor(barWidth / cellSize);
    cols = Math.max(1, Math.min(maxCols, cols));

    // 计算实际使用的总宽度，用于居中
    const totalIconWidth = cols * iconSize + (cols - 1) * iconGap;
    const startX = barX + (barWidth - totalIconWidth) / 2;

    // 计算可以堆叠多少行（基于柱子高度和图标尺寸，确保不超出边界）
    const rows = Math.floor(barHeight / cellSize);
    if (rows <= 0) return;

    // 创建图标组
    const iconGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    iconGroup.setAttribute('class', 'pictorial-icons-group');

    // 计算实际需要的总高度
    const totalIconHeight = rows * iconSize + (rows - 1) * iconGap;

    // 从顶部开始，确保所有图标在柱子范围内
    // 使用固定间隙而非均匀分布，防止超出边界
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const x = startX + col * (iconSize + iconGap);
            // 从顶部开始，使用固定的 cellSize 间距
            const y = barY + row * cellSize;

            // 确保图标不会超出柱子底部
            if (y + iconSize > barY + barHeight) continue;

            let iconEl;
            if (icon.type === 'emoji') {
                iconEl = createEmojiElement(icon.value, iconSize, x, y);
            } else {
                iconEl = createIconElement(icon.value, color, iconSize, x, y);
            }
            iconGroup.appendChild(iconEl);
        }
    }

    // 将图标组插入到柱子之后（覆盖在柱子上方）
    bar.parentNode.insertBefore(iconGroup, bar.nextSibling);
}

/**
 * 创建单个 SVG 图标元素
 * @param {string} path - SVG 路径
 * @param {string} color - 填充颜色
 * @param {number} size - 图标尺寸
 * @param {number} x - X 坐标
 * @param {number} y - Y 坐标
 * @returns {SVGPathElement} 图标元素
 */
function createIconElement(path, color, size, x, y) {
    const iconEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    iconEl.setAttribute('d', path);
    iconEl.setAttribute('fill', color);
    // 原始 path 是 24x24，需要缩放
    const scale = size / 24;
    iconEl.setAttribute('transform', `translate(${x}, ${y}) scale(${scale})`);
    return iconEl;
}

/**
 * 创建单个 Emoji 图标元素（使用 SVG text）
 * @param {string} emoji - Emoji 字符
 * @param {number} size - 图标尺寸
 * @param {number} x - X 坐标
 * @param {number} y - Y 坐标
 * @returns {SVGTextElement} 文本元素
 */
function createEmojiElement(emoji, size, x, y) {
    const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textEl.setAttribute('x', x + size / 2);
    textEl.setAttribute('y', y + size * 0.85);
    textEl.setAttribute('font-size', size * 0.9);
    textEl.setAttribute('text-anchor', 'middle');
    textEl.setAttribute('dominant-baseline', 'middle');
    textEl.textContent = emoji;
    return textEl;
}

// ============================================
// 象形图事件处理器工厂
// ============================================

/**
 * 创建象形图事件处理器
 * 用于在图表 mounted 和 updated 事件中渲染图标
 * @param {string} title - 图表标题（用于自动匹配图标）
 * @param {string} color - 图标颜色（仅用于 SVG 模式）
 * @param {Object} options - 额外配置
 * @param {boolean} options.useEmoji - 是否使用 Emoji（默认 true）
 * @returns {Object} 事件处理器对象
 */
export function createPictorialEvents(title, color, options = {}) {
    const useEmoji = options.useEmoji !== false; // 默认使用 emoji
    const icon = options.icon || getIconByTitle(title, useEmoji);

    const config = {
        icon,
        color,
        iconSize: options.iconSize || SIZES.pictorial.iconSize,
        iconGap: options.iconGap || SIZES.pictorial.iconGap,
        maxCols: options.maxCols || SIZES.pictorial.maxCols
    };

    return {
        mounted: function (chartContext) {
            renderPictorialIcons(chartContext, config);
        },
        updated: function (chartContext) {
            renderPictorialIcons(chartContext, config);
        }
    };
}

/**
 * 创建带自定义 SVG 图标的象形图配置
 * @param {string} iconName - 图标名称
 * @param {string} color - 图标颜色
 * @param {Object} options - 额外配置
 * @returns {Object} 事件处理器对象
 */
export function createCustomPictorialEvents(iconName, color, options = {}) {
    const icon = { type: 'svg', value: getIconPath(iconName) };
    return createPictorialEvents('', color, { ...options, icon, useEmoji: false });
}

/**
 * 创建带自定义 Emoji 图标的象形图配置
 * @param {string} iconName - 图标名称
 * @param {Object} options - 额外配置
 * @returns {Object} 事件处理器对象
 */
export function createEmojiPictorialEvents(iconName, options = {}) {
    const icon = { type: 'emoji', value: getEmojiIcon(iconName) };
    return createPictorialEvents('', '', { ...options, icon });
}

/**
 * 创建带直接 Emoji 字符的象形图配置
 * @param {string} emoji - Emoji 字符
 * @param {Object} options - 额外配置
 * @returns {Object} 事件处理器对象
 */
export function createDirectEmojiEvents(emoji, options = {}) {
    const icon = { type: 'emoji', value: emoji };
    return createPictorialEvents('', '', { ...options, icon });
}

// ============================================
// 辅助函数
// ============================================

/**
 * 计算象形图的最优列数
 * @param {number} barWidth - 柱子宽度
 * @param {number} iconSize - 图标尺寸
 * @param {number} iconGap - 图标间隙
 * @param {number} maxCols - 最大列数
 * @returns {number} 最优列数
 */
export function calculateOptimalCols(barWidth, iconSize, iconGap, maxCols = 3) {
    const cellSize = iconSize + iconGap;
    let cols = Math.floor(barWidth / cellSize);
    return Math.max(1, Math.min(maxCols, cols));
}

/**
 * 计算象形图的最优行数
 * @param {number} barHeight - 柱子高度
 * @param {number} iconSize - 图标尺寸
 * @param {number} iconGap - 图标间隙
 * @returns {number} 最优行数
 */
export function calculateOptimalRows(barHeight, iconSize, iconGap) {
    const cellSize = iconSize + iconGap;
    return Math.floor(barHeight / cellSize);
}

/**
 * 判断是否适合使用象形图
 * 当柱子太窄或太矮时不适合
 * @param {number} barWidth - 柱子宽度
 * @param {number} barHeight - 柱子高度
 * @param {number} iconSize - 图标尺寸
 * @returns {boolean}
 */
export function isPictorialSuitable(barWidth, barHeight, iconSize) {
    return barWidth >= iconSize && barHeight >= iconSize;
}

export default {
    renderPictorialIcons,
    clearPictorialIcons,
    createPictorialEvents,
    createCustomPictorialEvents,
    createEmojiPictorialEvents,
    createDirectEmojiEvents,
    calculateOptimalCols,
    calculateOptimalRows,
    isPictorialSuitable
};
