/**
 * exportUtils.js - 导出工具
 * 
 * 负责图表的截图和导出功能
 */

/**
 * 将图表卡片复制到剪贴板
 * @param {HTMLElement} cardElement - 图表卡片元素
 * @param {Object} options - 导出选项
 * @returns {Promise<void>}
 */
export async function copyChartToClipboard(cardElement, options = {}) {
    const {
        backgroundColor = '#ffffff',
        scale = 3,
        format = 'image/png',
        removeEffects = true
    } = options;

    if (!cardElement) {
        throw new Error('Card element is required');
    }

    // 确保 html2canvas 已加载
    if (typeof html2canvas === 'undefined') {
        throw new Error('html2canvas is not loaded');
    }

    const canvas = await html2canvas(cardElement, {
        backgroundColor,
        scale,
        logging: false,
        useCORS: true,
        allowTaint: true,
        onclone: (clonedDoc) => {
            if (removeEffects) {
                const clonedCard = clonedDoc.querySelector('.chart-card');
                if (clonedCard) {
                    clonedCard.style.boxShadow = 'none';
                    clonedCard.style.border = 'none';
                }
            }
        }
    });

    return new Promise((resolve, reject) => {
        canvas.toBlob(async (blob) => {
            try {
                await navigator.clipboard.write([
                    new ClipboardItem({ [format]: blob })
                ]);
                resolve();
            } catch (err) {
                reject(err);
            }
        }, format);
    });
}

/**
 * 下载图表为图片
 * @param {HTMLElement} cardElement - 图表卡片元素
 * @param {string} filename - 文件名
 * @param {Object} options - 导出选项
 * @returns {Promise<void>}
 */
export async function downloadChartAsImage(cardElement, filename = 'chart', options = {}) {
    const {
        backgroundColor = '#ffffff',
        scale = 3,
        format = 'png'
    } = options;

    if (!cardElement) {
        throw new Error('Card element is required');
    }

    if (typeof html2canvas === 'undefined') {
        throw new Error('html2canvas is not loaded');
    }

    const canvas = await html2canvas(cardElement, {
        backgroundColor,
        scale,
        logging: false,
        useCORS: true,
        allowTaint: true,
        onclone: (clonedDoc) => {
            const clonedCard = clonedDoc.querySelector('.chart-card');
            if (clonedCard) {
                clonedCard.style.boxShadow = 'none';
                clonedCard.style.border = 'none';
            }
        }
    });

    const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const dataUrl = canvas.toDataURL(mimeType);

    const link = document.createElement('a');
    link.download = `${filename}.${format}`;
    link.href = dataUrl;
    link.click();
}

/**
 * 导出图表为 SVG
 * @param {ApexCharts} chart - ApexCharts 实例
 * @param {string} filename - 文件名
 */
export function downloadChartAsSVG(chart, filename = 'chart') {
    if (!chart) {
        throw new Error('Chart instance is required');
    }

    chart.dataURI({ scale: 1 }).then(({ imgURI }) => {
        // ApexCharts 的 dataURI 返回的是 base64 图片
        // 要获取 SVG，需要直接获取 SVG 元素
        const svgElement = chart.el.querySelector('svg');
        if (svgElement) {
            const serializer = new XMLSerializer();
            const svgString = serializer.serializeToString(svgElement);
            const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.download = `${filename}.svg`;
            link.href = url;
            link.click();

            URL.revokeObjectURL(url);
        }
    });
}

/**
 * 批量导出多个图表
 * @param {Array<{element: HTMLElement, filename: string}>} charts - 图表数组
 * @param {Object} options - 导出选项
 */
export async function batchExport(charts, options = {}) {
    const { delay = 500 } = options;

    for (const { element, filename } of charts) {
        await downloadChartAsImage(element, filename, options);
        // 添加延迟避免浏览器阻塞
        await new Promise(resolve => setTimeout(resolve, delay));
    }
}

/**
 * 创建复制按钮的交互处理器
 * @param {HTMLButtonElement} button - 按钮元素
 * @param {HTMLElement} cardElement - 图表卡片元素
 */
export function setupCopyButton(button, cardElement) {
    if (!button || !cardElement) return;

    const originalHTML = button.innerHTML;

    button.addEventListener('click', async () => {
        // 设置加载状态
        button.innerHTML = `
            <svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12a9 9 0 11-6.219-8.56"></path>
            </svg>
            处理中...
        `;
        button.disabled = true;

        try {
            await copyChartToClipboard(cardElement);

            // 成功状态
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                已复制全图
            `;
        } catch (err) {
            console.error('Failed to copy chart:', err);
            button.textContent = '复制失败';
        } finally {
            button.disabled = false;
            setTimeout(() => {
                button.innerHTML = originalHTML;
            }, 2000);
        }
    });
}

export default {
    copyChartToClipboard,
    downloadChartAsImage,
    downloadChartAsSVG,
    batchExport,
    setupCopyButton
};
