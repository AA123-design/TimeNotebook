/**
 * 日记数据模型
 * 用于时光手账App的核心数据结构
 */
export class JournalEntry {
    id: string; // UUID唯一标识
    title: string; // 日记标题
    content: string; // 日记正文内容
    mood: string; // 心情emoji (默认😊)
    weather: string; // 天气emoji (默认☀️)
    tags: string[]; // 用户自定义标签
    imagePaths: string[]; // 图片路径数组（预留扩展）
    createdAt: number; // 创建时间戳(毫秒)
    updatedAt: number; // 最后更新时间戳(毫秒)
    constructor(id: string, title: string, content: string, mood: string = '😊', weather: string = '☀️', tags: string[] = [], imagePaths: string[] = [], createdAt?: number, updatedAt?: number) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.mood = mood;
        this.weather = weather;
        this.tags = tags;
        this.imagePaths = imagePaths;
        const now = Date.now();
        this.createdAt = createdAt ?? now;
        this.updatedAt = updatedAt ?? now;
    }
    /**
     * 获取格式化的日期字符串 (如: "2026年6月16日")
     */
    getDateString(): string {
        const date = new Date(this.createdAt);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        return `${year}年${month}月${day}日`;
    }
    /**
     * 获取格式化的时间字符串 (如: "下午 3:42")
     */
    getTimeString(): string {
        const date = new Date(this.createdAt);
        const hours = date.getHours();
        const minutes = date.getMinutes();
        const period = hours >= 12 ? '下午' : '上午';
        const displayHours = hours > 12 ? hours - 12 : (hours === 0 ? 12 : hours);
        const displayMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
        return `${period} ${displayHours}:${displayMinutes}`;
    }
    /**
     * 获取星期几的中文表示
     */
    getWeekdayString(): string {
        const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
        const date = new Date(this.createdAt);
        return weekdays[date.getDay()];
    }
    /**
     * 获取完整的日期显示 (如: "2026年6月16日 星期二")
     */
    getFullDateString(): string {
        return `${this.getDateString()} ${this.getWeekdayString()}`;
    }
    /**
     * 获取内容摘要（前50字）
     */
    getSummary(maxLength: number = 50): string {
        if (this.content.length <= maxLength) {
            return this.content;
        }
        return this.content.substring(0, maxLength) + '...';
    }
    /**
     * 判断是否是今天创建的
     */
    isToday(): boolean {
        const today = new Date();
        const created = new Date(this.createdAt);
        return today.getFullYear() === created.getFullYear() &&
            today.getMonth() === created.getMonth() &&
            today.getDate() === created.getDate();
    }
}
