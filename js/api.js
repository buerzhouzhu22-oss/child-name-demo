// Z Image API 调用封装
// 参考: https://api.kie.ai

class ZImageAPI {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.kie.ai/api/v1/jobs';
    }

    /**
     * 创建生成任务
     * @param {string} prompt - 提示词
     * @param {string} aspectRatio - 图片比例 (1:1, 4:3, 3:4, 16:9, 9:16)
     * @returns {Promise<Object>} 任务响应
     */
    async createTask(prompt, aspectRatio = '3:4') {
        const url = `${this.baseUrl}/createTask`;
        console.log('API请求URL:', url);

        const requestBody = {
            model: 'z-image',
            input: {
                prompt: prompt,
                aspect_ratio: aspectRatio
            }
        };
        console.log('请求体:', requestBody);

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify(requestBody)
            });

            console.log('响应状态:', response.status, response.statusText);

            const data = await response.json();
            console.log('响应数据:', data);

            if (!response.ok) {
                // 优先使用API返回的错误消息
                const errorMsg = data && data.msg ? data.msg : this.getErrorMessage(response.status, data);
                console.error('API错误:', errorMsg);
                throw new Error(errorMsg);
            }

            // 验证响应结构
            if (!data || data.code !== 200) {
                console.error('响应code异常:', data);
                const errorMsg = data && data.msg ? data.msg : 'API返回异常';
                throw new Error(errorMsg);
            }

            if (!data.data || !data.data.taskId) {
                console.error('响应结构异常:', data);
                throw new Error('API返回数据中缺少taskId，请检查API Key是否正确');
            }

            return data;
        } catch (error) {
            if (error instanceof TypeError && error.message.includes('fetch')) {
                console.error('网络错误:', error);
                throw new Error('网络连接失败，请检查网络设置');
            }
            if (error instanceof SyntaxError && error.message.includes('JSON')) {
                console.error('JSON解析错误:', error);
                throw new Error('API返回数据格式错误');
            }
            console.error('createTask 错误:', error);
            throw error;
        }
    }

    /**
     * 查询任务状态
     * @param {string} taskId - 任务ID
     * @returns {Promise<Object>} 任务状态响应
     */
    async queryTaskStatus(taskId) {
        const url = `${this.baseUrl}/recordInfo?taskId=${taskId}`;
        console.log('查询任务状态 URL:', url);

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            console.log('查询响应状态:', response.status);

            const data = await response.json();
            console.log('查询响应数据:', data);

            if (!response.ok) {
                throw new Error(this.getErrorMessage(response.status, data));
            }

            return data;
        } catch (error) {
            if (error instanceof TypeError && error.message.includes('fetch')) {
                console.error('网络错误:', error);
                throw new Error('网络连接失败，请检查网络设置');
            }
            if (error instanceof SyntaxError && error.message.includes('JSON')) {
                console.error('JSON解析错误:', error);
                throw new Error('API返回数据格式错误');
            }
            console.error('queryTaskStatus 错误:', error);
            throw error;
        }
    }

    /**
     * 等待任务完成（带进度回调）
     * @param {string} taskId - 任务ID
     * @param {Function} onProgress - 进度回调函数 (progress: number, state: string) => void
     * @param {number} interval - 轮询间隔（毫秒）
     * @param {number} maxAttempts - 最大尝试次数
     * @returns {Promise<Object>} 完成的任务数据
     */
    async waitForCompletion(taskId, onProgress = null, interval = 2000, maxAttempts = 60) {
        let attempts = 0;
        let lastProgress = 0;

        console.log(`开始轮询任务，taskId: ${taskId}，最大尝试次数: ${maxAttempts}`);

        while (attempts < maxAttempts) {
            attempts++;

            try {
                const response = await this.queryTaskStatus(taskId);
                const state = response.data.state;

                console.log(`第 ${attempts} 次轮询，状态: ${state}`);

                // 根据状态计算进度
                // waiting: 0-90%，success: 100%
                let progress = 0;
                if (state === 'waiting') {
                    progress = Math.min(Math.round((attempts / maxAttempts) * 90), 90);
                } else if (state === 'success') {
                    progress = 100;
                }

                if (progress > lastProgress && onProgress) {
                    onProgress(progress, state);
                    lastProgress = progress;
                }

                if (state === 'success') {
                    // 任务成功
                    console.log('任务成功完成！');
                    return response.data;
                } else if (state === 'fail') {
                    // 任务失败
                    const failMsg = response.data.failMsg || '生成失败，请重试';
                    console.error('任务失败:', failMsg);
                    throw new Error(`生成失败：${failMsg}`);
                } else if (state === 'waiting') {
                    // 任务正在处理，继续等待
                    console.log('任务正在处理中...');
                }

                // 继续等待
                await new Promise(resolve => setTimeout(resolve, interval));

            } catch (error) {
                // 如果是网络错误，可以继续重试
                if (error.message.includes('网络连接失败') && attempts < maxAttempts - 5) {
                    console.warn('网络错误，正在重试...', error);
                    await new Promise(resolve => setTimeout(resolve, interval));
                    continue;
                }
                throw error;
            }
        }

        throw new Error(`请求超时（已轮询${attempts}次），请稍后重试`);
    }

    /**
     * 获取友好的错误消息
     * @param {number} statusCode - HTTP状态码
     * @param {Object} data - 响应数据
     * @returns {string} 错误消息
     */
    getErrorMessage(statusCode, data) {
        const errorMessages = {
            400: '请求参数错误，请检查输入',
            401: 'API Key 无效，请检查是否正确',
            402: '账户余额不足，请充值后重试',
            404: '资源未找到',
            422: '参数验证失败',
            429: '请求过于频繁，请稍后再试',
            500: '服务器错误，请稍后重试'
        };

        if (data && data.msg) {
            return data.msg;
        }

        return errorMessages[statusCode] || `未知错误 (${statusCode})`;
    }

    /**
     * 设置API Key
     * @param {string} apiKey - 新的API Key
     */
    setApiKey(apiKey) {
        this.apiKey = apiKey;
    }
}

// 如果在Node.js环境中，导出类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZImageAPI;
}
