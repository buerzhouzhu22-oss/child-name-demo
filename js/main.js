// 儿童识字小报生成器 - 主逻辑控制器

class NewsGenerator {
    constructor() {
        this.currentTheme = null;
        this.currentTitle = '';
        this.api = null;
        this.taskId = null;
        this.history = [];
        this.maxHistorySize = 10;

        this.init();
    }

    /**
     * 初始化应用
     */
    init() {
        console.log('=== 开始初始化应用 ===');
        console.log('检查 themes 对象:', typeof themes, themes);

        if (typeof themes === 'undefined') {
            console.error('❌ themes.js 未正确加载！');
            this.updateStatus('error', '主题数据加载失败，请刷新页面重试');
            return;
        }

        console.log('可用主题数量:', Object.keys(themes).length);

        this.loadSettings();
        console.log('设置加载完成');

        this.renderThemes();
        console.log('主题渲染完成');

        this.loadHistory();
        console.log('历史记录加载完成');

        this.bindEvents();
        console.log('事件绑定完成');

        console.log('=== 应用初始化完成 ===');
        console.log('💡 提示：如果遇到问题，请查看页面底部的调试日志，或按 F12 打开浏览器控制台');
    }

    /**
     * 加载设置（API Key）
     */
    loadSettings() {
        const apiKey = localStorage.getItem('apiKey');
        if (apiKey) {
            document.getElementById('apiKey').value = apiKey;
        }
    }

    /**
     * 保存设置
     */
    saveSettings() {
        const apiKey = document.getElementById('apiKey').value.trim();
        if (apiKey) {
            localStorage.setItem('apiKey', apiKey);
            alert('API Key 已保存！\n\n接下来请选择一个主题，然后点击"开始生成小报"');
        } else {
            alert('请输入有效的 API Key');
        }
    }

    /**
     * 渲染主题卡片
     */
    renderThemes() {
        console.log('开始渲染主题卡片...');
        const themesGrid = document.getElementById('themesGrid');

        if (!themesGrid) {
            console.error('❌ 找不到 themesGrid 元素');
            return;
        }

        themesGrid.innerHTML = '';
        console.log('已清空主题网格');

        Object.keys(themes).forEach((key, index) => {
            console.log(`渲染主题 ${index + 1}:`, key, themes[key]);
            const theme = themes[key];
            const card = document.createElement('div');
            card.className = 'theme-card';
            card.dataset.theme = key;

            // 使用闭包绑定事件，确保正确传递参数
            const self = this;
            card.onclick = function() {
                console.log('点击主题卡片:', key, theme.name);
                self.selectTheme(key);
            };

            card.innerHTML = `
                <span class="icon">${theme.icon}</span>
                <span class="name">${theme.name}</span>
            `;

            themesGrid.appendChild(card);
        });

        console.log(`主题卡片渲染完成，共 ${Object.keys(themes).length} 个主题`);
    }

    /**
     * 选择主题
     * @param {string} themeKey - 主题键
     */
    selectTheme(themeKey) {
        this.currentTheme = themeKey;
        const theme = themes[themeKey];

        // 更新UI选中状态
        document.querySelectorAll('.theme-card').forEach(card => {
            card.classList.remove('active');
            if (card.dataset.theme === themeKey) {
                card.classList.add('active');
            }
        });

        // 更新标题选择器
        const titleSelect = document.getElementById('titleSelect');
        titleSelect.innerHTML = '<option value="">请选择标题</option>';
        theme.titles.forEach(title => {
            const option = document.createElement('option');
            option.value = title;
            option.textContent = title;
            titleSelect.appendChild(option);
        });

        // 默认选择第一个标题
        titleSelect.value = theme.titles[0];
        this.currentTitle = theme.titles[0];
        document.getElementById('titleInput').value = this.currentTitle;

        // 显示词汇预览
        this.renderVocabPreview(theme);

        // 启用生成按钮
        document.getElementById('btnGenerate').disabled = false;
    }

    /**
     * 渲染词汇预览
     * @param {Object} theme - 主题对象
     */
    renderVocabPreview(theme) {
        const renderVocabList = (items, containerId) => {
            const container = document.getElementById(containerId);
            container.innerHTML = '';
            items.forEach(item => {
                const vocabItem = document.createElement('div');
                vocabItem.className = 'vocab-item';
                vocabItem.innerHTML = `
                    <span class="pinyin">${item.pinyin}</span>
                    <span class="hanzi">${item.hanzi}</span>
                `;
                container.appendChild(vocabItem);
            });
        };

        renderVocabList(theme.categories.core, 'vocabCore');
        renderVocabList(theme.categories.common, 'vocabCommon');
        renderVocabList(theme.categories.environment, 'vocabEnvironment');
    }

    /**
     * 更新标题
     */
    updateTitle() {
        const titleSelect = document.getElementById('titleSelect');
        const titleInput = document.getElementById('titleInput');

        if (titleSelect.value) {
            this.currentTitle = titleSelect.value;
            titleInput.value = this.currentTitle;
        }
    }

    /**
     * 监听标题输入
     */
    onTitleInputChange() {
        const titleInput = document.getElementById('titleInput');
        if (titleInput.value.trim()) {
            this.currentTitle = titleInput.value.trim();
        }
    }

    /**
     * 生成完整的 Prompt
     * @returns {string} 完整的提示词
     */
    generatePrompt() {
        const theme = themes[this.currentTheme];
        const themeName = theme.name;

        // 只选择最重要的词汇（每类取前3-4个），确保总长度不超过限制
        const coreVocab = theme.categories.core.slice(0, 4).map(item => item.hanzi).join('、');
        const commonVocab = theme.categories.common.slice(0, 5).map(item => item.hanzi).join('、');
        const environmentVocab = theme.categories.environment.slice(0, 3).map(item => item.hanzi).join('、');

        const prompt = `儿童识字小报，竖版A4，标题：《${this.currentTitle}》，主题：${themeName}。画面中心是${themeName}场景的卡通插画。

核心词汇：${coreVocab}、${commonVocab}、${environmentVocab}。

要求：
1. 为每个词汇添加中文识字标签（拼音+汉字）
2. 儿童绘本风格，高饱和度，色彩明亮温暖
3. 字体卡通手写体，醒目彩色描边
4. 清晰构图，物体边界分明
5. 8K高清，矢量插画风格，线条干净
6. 适合5-9岁儿童认字学习

Cross-shaped children's learning newspaper style with pinyin labels. High saturation, warm tones, 8K resolution, vector illustration, clean lines.`;

        // 检查prompt长度
        console.log('Prompt长度:', prompt.length, '/ 1000');
        if (prompt.length > 1000) {
            console.warn('警告：Prompt超过1000字符限制！');
        }

        return prompt;
    }

    /**
     * 开始生成流程
     */
    async startGeneration() {
        console.log('startGeneration 被调用');

        // 验证API Key
        const apiKey = document.getElementById('apiKey').value.trim();
        console.log('API Key:', apiKey ? '已设置' : '未设置');
        if (!apiKey) {
            this.updateStatus('error', '请先输入 API Key 并保存');
            return;
        }

        if (!this.currentTheme) {
            this.updateStatus('error', '请先选择一个主题');
            return;
        }

        if (!this.currentTitle) {
            this.updateStatus('error', '请输入小报标题');
            return;
        }

        // 保存API Key
        localStorage.setItem('apiKey', apiKey);
        this.api = new ZImageAPI(apiKey);

        // 生成Prompt
        const prompt = this.generatePrompt();
        console.log('=== Prompt 信息 ===');
        console.log('Prompt长度:', prompt.length, '/ 1000');
        console.log('Prompt预览:', prompt.substring(0, 200) + '...');
        console.log('完整Prompt:', prompt);
        console.log('=================');

        // 更新UI状态
        this.updateStatus('waiting', '正在创建生成任务...');
        this.showProgressBar(true);
        this.disableGenerateButton(true);

        try {
            // 创建任务
            console.log('正在调用 createTask...');
            const response = await this.api.createTask(prompt, '3:4');
            console.log('createTask 响应:', response);

            this.taskId = response.data.taskId;
            console.log('任务ID:', this.taskId);

            // 更新状态详情
            this.updateStatusDetails(
                '任务创建成功',
                `AI 正在绘制小报，请耐心等待...\n您可以访问 https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${this.taskId} 查看详细状态`,
                this.taskId
            );

            // 开始轮询
            this.updateStatus('generating', '任务创建成功，AI 正在绘制小报...');
            await this.pollTaskStatus(this.taskId);

        } catch (error) {
            console.error('生成失败:', error);
            this.updateStatus('error', error.message || '生成失败，请重试');
            this.showProgressBar(false);
            this.disableGenerateButton(false);
        }
    }

    /**
     * 轮询任务状态
     * @param {string} taskId - 任务ID
     */
    async pollTaskStatus(taskId) {
        try {
            console.log('开始轮询任务状态, taskId:', taskId);

            const result = await this.api.waitForCompletion(
                taskId,
                (progress, state) => {
                    this.updateProgress(progress);

                    // 根据状态更新提示信息
                    if (state === 'waiting') {
                        const messages = [
                            'AI 正在理解您的需求...',
                            'AI 正在构建场景...',
                            'AI 正在绘制主要元素...',
                            'AI 正在添加细节...',
                            'AI 正在进行最终渲染...',
                            '即将完成...'
                        ];
                        const msgIndex = Math.min(Math.floor(progress / 20), messages.length - 1);
                        this.updateStatusDetails(
                            `正在生成... ${progress}%`,
                            messages[msgIndex],
                            this.taskId
                        );
                        this.updateStatus('generating', `AI 正在绘制小报... ${progress}%`);
                    }
                }
            );

            console.log('任务完成, 结果:', result);

            // 验证结果结构
            if (!result) {
                console.error('任务结果异常:', result);
                throw new Error('任务结果为空');
            }

            // 解析 resultJson（这是一个JSON字符串）
            let resultJson;
            try {
                resultJson = JSON.parse(result.resultJson);
                console.log('解析后的resultJson:', resultJson);
            } catch (e) {
                console.error('resultJson解析失败:', e, result.resultJson);
                throw new Error('任务结果数据格式异常');
            }

            if (!resultJson.resultUrls || resultJson.resultUrls.length === 0) {
                throw new Error('未获取到生成的图片');
            }

            const imageUrl = resultJson.resultUrls[0];
            console.log('图片URL:', imageUrl);

            this.displayResult(imageUrl);
            this.addToHistory(imageUrl, this.currentTheme, this.currentTitle);

            // 更新状态详情
            this.updateStatusDetails('生成成功！', '您现在可以下载图片了', this.taskId);
            this.updateStatus('success', '小报生成成功！');
            this.showProgressBar(false);
            this.disableGenerateButton(false);

        } catch (error) {
            console.error('轮询失败:', error);
            this.updateStatus('error', error.message || '轮询失败，请重试');
            this.showProgressBar(false);
            this.disableGenerateButton(false);
        }
    }

    /**
     * 显示生成结果
     * @param {string} imageUrl - 图片URL
     */
    displayResult(imageUrl) {
        const imageContainer = document.getElementById('imageContainer');
        const resultImage = document.getElementById('resultImage');

        resultImage.src = imageUrl;
        imageContainer.style.display = 'block';

        // 滚动到结果区域
        imageContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    /**
     * 下载图片
     */
    downloadImage() {
        const imageUrl = document.getElementById('resultImage').src;
        if (!imageUrl) return;

        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `识字小报-${this.currentTitle}.png`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    /**
     * 重新生成
     */
    retryGeneration() {
        this.startGeneration();
    }

    /**
     * 更新状态显示
     * @param {string} type - 状态类型 (waiting, generating, success, error)
     * @param {string} message - 状态消息
     */
    updateStatus(type, message) {
        const statusBox = document.getElementById('statusBox');
        const statusText = document.querySelector('.status-text');
        const statusDetails = document.getElementById('statusDetails');

        statusBox.className = 'status-box ' + type;
        statusText.textContent = message;

        // 根据类型显示/隐藏状态详情
        if (type === 'generating' || type === 'waiting') {
            statusDetails.style.display = 'block';
        } else {
            statusDetails.style.display = 'none';
        }
    }

    /**
     * 更新状态详情
     * @param {string} title - 状态标题
     * @param {string} desc - 状态描述
     * @param {string} taskId - 任务ID
     */
    updateStatusDetails(title, desc, taskId) {
        const statusTitle = document.getElementById('statusTitle');
        const statusDesc = document.getElementById('statusDesc');
        const taskIdDisplay = document.getElementById('taskIdDisplay');

        if (statusTitle) statusTitle.textContent = title;
        if (statusDesc) statusDesc.textContent = desc;
        if (taskIdDisplay && taskId) taskIdDisplay.textContent = taskId;
    }

    /**
     * 显示/隐藏进度条
     * @param {boolean} show - 是否显示
     */
    showProgressBar(show) {
        const progressBar = document.getElementById('progressBar');
        progressBar.style.display = show ? 'block' : 'none';
        if (show) {
            this.updateProgress(0);
        }
    }

    /**
     * 更新进度
     * @param {number} progress - 进度百分比 (0-100)
     */
    updateProgress(progress) {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');

        progressFill.style.width = progress + '%';
        progressText.textContent = progress + '%';
    }

    /**
     * 启用/禁用生成按钮
     * @param {boolean} disabled - 是否禁用
     */
    disableGenerateButton(disabled) {
        const btnGenerate = document.getElementById('btnGenerate');
        btnGenerate.disabled = disabled;
    }

    /**
     * 添加到历史记录
     * @param {string} imageUrl - 图片URL
     * @param {string} theme - 主题
     * @param {string} title - 标题
     */
    addToHistory(imageUrl, theme, title) {
        const historyItem = {
            imageUrl,
            theme: themes[theme].name,
            themeIcon: themes[theme].icon,
            title,
            timestamp: Date.now()
        };

        this.history.unshift(historyItem);

        // 限制历史记录数量
        if (this.history.length > this.maxHistorySize) {
            this.history.pop();
        }

        this.saveHistory();
        this.renderHistory();
    }

    /**
     * 保存历史记录到 localStorage
     */
    saveHistory() {
        localStorage.setItem('newsGeneratorHistory', JSON.stringify(this.history));
    }

    /**
     * 从 localStorage 加载历史记录
     */
    loadHistory() {
        const stored = localStorage.getItem('newsGeneratorHistory');
        if (stored) {
            this.history = JSON.parse(stored);
            this.renderHistory();
        }
    }

    /**
     * 渲染历史记录
     */
    renderHistory() {
        const historyList = document.getElementById('historyList');

        if (this.history.length === 0) {
            historyList.innerHTML = '<p class="empty-history">暂无历史记录</p>';
            return;
        }

        historyList.innerHTML = '';

        this.history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.onclick = () => {
                document.getElementById('resultImage').src = item.imageUrl;
                document.getElementById('imageContainer').style.display = 'block';
            };

            const date = new Date(item.timestamp);
            const timeStr = date.toLocaleString('zh-CN', {
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            });

            historyItem.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.title}" />
                <div class="info">
                    <div class="theme">${item.themeIcon} ${item.theme}</div>
                    <div class="title">${item.title}</div>
                    <div class="time">${timeStr}</div>
                </div>
            `;

            historyList.appendChild(historyItem);
        });
    }

    /**
     * 清空历史记录
     */
    clearHistory() {
        if (confirm('确定要清空所有历史记录吗？')) {
            this.history = [];
            this.saveHistory();
            this.renderHistory();
        }
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 标题输入框变化监听
        document.getElementById('titleInput').addEventListener('input', () => {
            this.onTitleInputChange();
        });

        // Enter键快速生成
        document.getElementById('titleInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.startGeneration();
            }
        });

        // API Key输入框Enter键保存
        document.getElementById('apiKey').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.saveSettings();
            }
        });
    }
}

// 全局函数 - 供HTML调用
let generator = null;

function saveApiKey() {
    if (generator) {
        generator.saveSettings();
    }
}

function startGeneration() {
    if (generator) {
        generator.startGeneration();
    }
}

function downloadImage() {
    if (generator) {
        generator.downloadImage();
    }
}

function retryGeneration() {
    if (generator) {
        generator.retryGeneration();
    }
}

function updateTitle() {
    if (generator) {
        generator.updateTitle();
    }
}

function clearHistory() {
    if (generator) {
        generator.clearHistory();
    }
}

// 测试API连接
async function testConnection() {
    console.log('=== 开始测试API连接 ===');

    const apiKey = document.getElementById('apiKey').value.trim();

    if (!apiKey) {
        alert('请先输入 API Key');
        return;
    }

    console.log('API Key:', apiKey.substring(0, 10) + '...');
    console.log('API Key 长度:', apiKey.length);

    // 测试API Key格式
    if (apiKey.length < 10) {
        alert('API Key 似乎太短了，请检查是否正确');
        return;
    }

    // 保存API Key
    localStorage.setItem('apiKey', apiKey);

    // 显示测试状态
    const statusBox = document.getElementById('statusBox');
    const statusText = document.querySelector('.status-text');
    statusBox.className = 'status-box generating';
    statusText.textContent = '正在测试API连接...';

    try {
        // 创建一个简单的测试任务
        const testPrompt = 'A simple test image, cartoon style';
        const api = new ZImageAPI(apiKey);
        const response = await api.createTask(testPrompt, '1:1');

        console.log('测试任务创建成功:', response);

        statusBox.className = 'status-box success';
        statusText.textContent = 'API连接测试成功！您现在可以开始生成小报了。';

        // 自动删除测试任务
        console.log('测试任务ID:', response.data.taskId);
        console.log('注意：已创建的测试任务将会继续执行，您可以忽略它。');

    } catch (error) {
        console.error('API测试失败:', error);
        statusBox.className = 'status-box error';
        statusText.textContent = `API测试失败：${error.message}`;
    }
}

// 测试主题选择
function testThemeSelection() {
    console.log('当前选中的主题:', generator ? generator.currentTheme : '未选择');
    console.log('当前标题:', generator ? generator.currentTitle : '未设置');
    console.log('API Key 是否已设置:', document.getElementById('apiKey').value.trim() ? '是' : '否');
}

// 清空调试日志
function clearDebugLogs() {
    const debugLogs = document.getElementById('debugLogs');
    if (debugLogs) {
        debugLogs.innerHTML = '[日志已清空]\n';
    }
}

// 调试日志函数
function debugLog(...args) {
    console.log(...args);

    // 同时输出到调试面板
    const debugLogs = document.getElementById('debugLogs');
    if (debugLogs) {
        const timestamp = new Date().toLocaleTimeString();
        const message = args.map(arg =>
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');
        debugLogs.innerHTML += `[${timestamp}] ${message}\n`;
        debugLogs.scrollTop = debugLogs.scrollHeight;
    }
}

// 显示调试面板的快捷键 (按 Ctrl+Shift+D 或 Cmd+Shift+D)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        const debugPanel = document.getElementById('debugPanel');
        debugPanel.style.display = debugPanel.style.display === 'none' ? 'block' : 'none';
    }
});

// 重写console.log，同时输出到调试面板
const originalConsoleLog = console.log;
console.log = function(...args) {
    originalConsoleLog.apply(console, args);
    const debugLogs = document.getElementById('debugLogs');
    if (debugLogs) {
        const timestamp = new Date().toLocaleTimeString();
        const message = args.map(arg =>
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');
        debugLogs.innerHTML += `[${timestamp}] ${message}\n`;
        debugLogs.scrollTop = debugLogs.scrollHeight;
    }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    console.log('页面加载完成，开始初始化应用...');
    generator = new NewsGenerator();
    console.log('应用初始化完成');
});
