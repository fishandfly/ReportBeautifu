/**
 * baseChartOptions.js - 基础图表配置
 * 
 * 提供 ApexCharts 的通用默认配置，
 * 所有图表类型都将基于此配置进行扩展
 */

import { COLORS, FONTS, SPACING, SHADOWS, STROKES, FILL_EFFECTS } from '../config/theme.js';
import { ANIMATION } from '../config/constants.js';

/**
 * 创建基础图表配置
 * 所有图表类型共享的基础配置
 * @returns {Object} ApexCharts 配置对象
 */
export function createBaseOptions() {
    return {
        chart: {
            height: '100%',
            width: '100%',
            toolbar: { show: false },
            animations: {
                enabled: ANIMATION.ENABLED,
                speed: ANIMATION.SPEED,
                easing: ANIMATION.EASING
            },
            fontFamily: FONTS.family.primary,
            background: 'transparent',
            dropShadow: SHADOWS.chart
        },

        // 标题配置
        title: {
            align: 'center',
            margin: 10,
            style: {
                fontSize: FONTS.title.size,
                fontWeight: FONTS.title.weight,
                color: COLORS.text.primary
            }
        },

        // 主题
        theme: {
            mode: 'light'
        },

        // 数据标签
        dataLabels: {
            enabled: true,
            style: {
                fontSize: FONTS.dataLabel.size,
                fontFamily: FONTS.family.primary,
                fontWeight: FONTS.dataLabel.weight,
                colors: [COLORS.text.primary]
            },
            background: {
                enabled: false
            },
            offsetY: SPACING.dataLabelOffset
        },

        // 网格
        grid: {
            show: true,
            borderColor: COLORS.grid,
            strokeDashArray: 4,
            padding: { ...SPACING.grid }
        },

        // X 轴
        xaxis: {
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: {
                style: {
                    colors: COLORS.text.secondary,
                    fontSize: FONTS.axis.size,
                    fontWeight: FONTS.axis.weight
                },
                offsetY: 8
            }
        },

        // Y 轴
        yaxis: {
            labels: {
                style: {
                    colors: COLORS.text.muted,
                    fontSize: FONTS.axis.size,
                    fontWeight: 600
                }
            }
        },

        // 图例
        legend: {
            position: 'bottom',
            horizontalAlign: 'center',
            offsetY: 15,
            fontSize: FONTS.legend.size,
            fontWeight: FONTS.legend.weight,
            markers: {
                width: 20,
                height: 20,
                radius: 20
            },
            itemMargin: {
                horizontal: SPACING.legend.horizontal,
                vertical: SPACING.legend.vertical
            }
        },

        // 提示框
        tooltip: {
            enabled: true,
            shared: true,
            intersect: false,
            style: {
                fontSize: '14px'
            }
        },

        // 响应式配置
        responsive: [
            {
                breakpoint: 768,
                options: {
                    title: {
                        style: { fontSize: '24px' }
                    },
                    dataLabels: {
                        style: { fontSize: '18px' }
                    },
                    xaxis: {
                        labels: { style: { fontSize: '14px' } }
                    },
                    yaxis: {
                        labels: { style: { fontSize: '14px' } }
                    }
                }
            }
        ]
    };
}

/**
 * 创建柱状图专用配置
 * @param {Object} options - 自定义选项
 * @returns {Object} 柱状图配置
 */
export function createBarOptions(options = {}) {
    const base = createBaseOptions();

    return {
        ...base,
        chart: {
            ...base.chart,
            type: 'bar'
        },
        plotOptions: {
            bar: {
                borderRadius: 12,
                borderRadiusApplication: 'around',
                columnWidth: options.columnWidth || '35%',
                distributed: options.distributed || false,
                horizontal: options.horizontal || false,
                dataLabels: {
                    position: 'top',
                    style: {
                        fontSize: FONTS.dataLabel.size,
                        fontWeight: FONTS.dataLabel.weight
                    }
                }
            }
        },
        fill: FILL_EFFECTS.gradient,
        stroke: STROKES.glass
    };
}

/**
 * 创建折线图专用配置
 * @param {Object} options - 自定义选项
 * @returns {Object} 折线图配置
 */
export function createLineOptions(options = {}) {
    const base = createBaseOptions();

    return {
        ...base,
        chart: {
            ...base.chart,
            type: 'line'
        },
        stroke: {
            curve: options.curve || 'smooth',
            width: options.strokeWidth || 3
        },
        markers: {
            size: options.markerSize || 5,
            hover: {
                size: 7
            }
        }
    };
}

/**
 * 创建面积图专用配置
 * @param {Object} options - 自定义选项
 * @returns {Object} 面积图配置
 */
export function createAreaOptions(options = {}) {
    const base = createLineOptions(options);

    return {
        ...base,
        chart: {
            ...base.chart,
            type: 'area'
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.7,
                opacityTo: 0.2,
                stops: [0, 90, 100]
            }
        }
    };
}

/**
 * 创建饼图专用配置
 * @param {Object} options - 自定义选项
 * @returns {Object} 饼图配置
 */
export function createPieOptions(options = {}) {
    const base = createBaseOptions();

    return {
        ...base,
        chart: {
            ...base.chart,
            type: 'pie'
        },
        plotOptions: {
            pie: {
                expandOnClick: true,
                dataLabels: {
                    offset: options.labelOffset || 0,
                    minAngleToShowLabel: 10
                }
            }
        },
        dataLabels: {
            enabled: true,
            formatter: options.formatter || ((val) => val.toFixed(1) + '%'),
            style: {
                fontSize: '14px',
                fontWeight: 600
            }
        },
        legend: {
            ...base.legend,
            position: 'right'
        }
    };
}

/**
 * 创建环形图专用配置
 * @param {Object} options - 自定义选项
 * @returns {Object} 环形图配置
 */
export function createDonutOptions(options = {}) {
    const pie = createPieOptions(options);

    return {
        ...pie,
        chart: {
            ...pie.chart,
            type: 'donut'
        },
        plotOptions: {
            pie: {
                ...pie.plotOptions.pie,
                donut: {
                    size: options.donutSize || '55%',
                    labels: {
                        show: options.showCenterLabels !== false,
                        name: {
                            show: true,
                            fontSize: '16px',
                            fontWeight: 600
                        },
                        value: {
                            show: true,
                            fontSize: '24px',
                            fontWeight: 700,
                            formatter: options.valueFormatter || ((val) => val)
                        },
                        total: {
                            show: options.showTotal !== false,
                            label: '总计',
                            fontSize: '14px',
                            fontWeight: 500,
                            formatter: options.totalFormatter || ((w) => {
                                return w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                            })
                        }
                    }
                }
            }
        }
    };
}

/**
 * 创建雷达图专用配置
 * @param {Object} options - 自定义选项
 * @returns {Object} 雷达图配置
 */
export function createRadarOptions(options = {}) {
    const base = createBaseOptions();

    return {
        ...base,
        chart: {
            ...base.chart,
            type: 'radar'
        },
        plotOptions: {
            radar: {
                size: options.size || undefined,
                polygons: {
                    strokeColors: COLORS.grid,
                    strokeWidth: 1,
                    connectorColors: COLORS.grid,
                    fill: {
                        colors: ['rgba(0,0,0,0.02)', 'transparent']
                    }
                }
            }
        },
        stroke: {
            show: true,
            width: 2
        },
        fill: {
            opacity: 0.4
        },
        markers: {
            size: 4
        },
        xaxis: {
            ...base.xaxis,
            labels: {
                style: {
                    colors: Array(10).fill(COLORS.text.secondary),
                    fontSize: '14px',
                    fontWeight: 500
                }
            }
        }
    };
}

/**
 * 创建环形柱状图（RadialBar）专用配置
 * @param {Object} options - 自定义选项
 * @returns {Object} 环形柱状图配置
 */
export function createRadialBarOptions(options = {}) {
    const base = createBaseOptions();

    return {
        ...base,
        chart: {
            ...base.chart,
            type: 'radialBar'
        },
        plotOptions: {
            radialBar: {
                offsetY: options.offsetY || 0,
                startAngle: options.startAngle || 0,
                endAngle: options.endAngle || 360,
                hollow: {
                    margin: 5,
                    size: options.hollowSize || '30%',
                    background: 'transparent'
                },
                track: {
                    show: true,
                    background: '#f1f5f9',
                    strokeWidth: '97%',
                    opacity: 1,
                    margin: 5
                },
                dataLabels: {
                    name: {
                        show: true,
                        fontSize: '16px',
                        fontWeight: 600,
                        offsetY: -10
                    },
                    value: {
                        show: true,
                        fontSize: '22px',
                        fontWeight: 700,
                        formatter: options.valueFormatter || ((val) => val + '%')
                    },
                    total: {
                        show: options.showTotal !== false,
                        label: '平均',
                        fontSize: '14px',
                        fontWeight: 500,
                        formatter: options.totalFormatter || ((w) => {
                            const avg = w.globals.series.reduce((a, b) => a + b, 0) /
                                w.globals.series.length;
                            return avg.toFixed(1) + '%';
                        })
                    }
                }
            }
        },
        stroke: {
            lineCap: 'round'
        }
    };
}

/**
 * 创建热力图专用配置
 * @param {Object} options - 自定义选项
 * @returns {Object} 热力图配置
 */
export function createHeatmapOptions(options = {}) {
    const base = createBaseOptions();

    return {
        ...base,
        chart: {
            ...base.chart,
            type: 'heatmap'
        },
        plotOptions: {
            heatmap: {
                shadeIntensity: options.shadeIntensity || 0.5,
                radius: options.radius || 0,
                enableShades: true,
                colorScale: {
                    ranges: options.ranges || [
                        { from: 0, to: 25, color: '#E6D5B0', name: '低' },
                        { from: 26, to: 50, color: '#C99C3E', name: '中' },
                        { from: 51, to: 75, color: '#3b82f6', name: '高' },
                        { from: 76, to: 100, color: '#1d4ed8', name: '极高' }
                    ]
                }
            }
        },
        dataLabels: {
            enabled: options.showLabels !== false,
            style: {
                fontSize: '12px',
                colors: ['#fff']
            }
        }
    };
}

export default {
    createBaseOptions,
    createBarOptions,
    createLineOptions,
    createAreaOptions,
    createPieOptions,
    createDonutOptions,
    createRadarOptions,
    createRadialBarOptions,
    createHeatmapOptions
};
