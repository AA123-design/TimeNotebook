/**
 * 每日一言数据模型
 * 用于存储从网络API获取的名言
 */
export class QuoteModel {
    content: string; // 名言内容
    author: string; // 作者来源
    constructor(content: string, author: string) {
        this.content = content;
        this.author = author;
    }
    /**
     * 创建默认的本地名言（网络不可用时展示）
     */
    static createDefault(): QuoteModel {
        return new QuoteModel('每一天都是新的开始，用心去记录。', '时光手账');
    }
}
