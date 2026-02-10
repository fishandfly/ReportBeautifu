/**
 * config/index.js - 配置模块统一导出
 * 
 * 统一导出所有配置，方便其他模块导入
 */

// 主题配置
export * from './theme.js';
export { default as theme } from './theme.js';

// 图标配置
export * from './icons.js';
export { default as icons } from './icons.js';

// 常量配置
export * from './constants.js';
export { default as constants } from './constants.js';
