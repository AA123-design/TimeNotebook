/**
 * 日期格式化工具类
 */
/**
 * 获取日期字符串 "2026年6月16日"
 */
export function formatDate(timestamp: number): string {
    const date = new Date(timestamp);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}年${month}月${day}日`;
}
/**
 * 获取时间字符串 "下午 3:42"
 */
export function formatTime(timestamp: number): string {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const period = hours >= 12 ? '下午' : '上午';
    const displayHours = hours > 12 ? hours - 12 : (hours === 0 ? 12 : hours);
    const displayMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    return `${period} ${displayHours}:${displayMinutes}`;
}
/**
 * 获取星期几
 */
export function getWeekday(timestamp: number): string {
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const date = new Date(timestamp);
    return weekdays[date.getDay()];
}
/**
 * 获取完整日期 "2026年6月16日 星期二"
 */
export function formatFullDate(timestamp: number): string {
    return `${formatDate(timestamp)} ${getWeekday(timestamp)}`;
}
/**
 * 获取简短日期 "6月16日"
 */
export function formatShortDate(timestamp: number): string {
    const date = new Date(timestamp);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}月${day}日`;
}
/**
 * 获取相对时间描述
 */
export function getRelativeTime(timestamp: number): string {
    const now = Date.now();
    const diff = now - timestamp;
    const minute = 60 * 1000;
    const hour = 60 * minute;
    const day = 24 * hour;
    if (diff < minute) {
        return '刚刚';
    }
    else if (diff < hour) {
        return `${Math.floor(diff / minute)}分钟前`;
    }
    else if (diff < day) {
        return `${Math.floor(diff / hour)}小时前`;
    }
    else if (diff < 7 * day) {
        return `${Math.floor(diff / day)}天前`;
    }
    else {
        return formatShortDate(timestamp);
    }
}
/**
 * 判断两个时间戳是否是同一天
 */
export function isSameDay(timestamp1: number, timestamp2: number): boolean {
    const date1 = new Date(timestamp1);
    const date2 = new Date(timestamp2);
    return date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate();
}
/**
 * 判断是否是今天
 */
export function isToday(timestamp: number): boolean {
    return isSameDay(timestamp, Date.now());
}
/**
 * 判断是否是昨天
 */
export function isYesterday(timestamp: number): boolean {
    const yesterday = Date.now() - 24 * 60 * 60 * 1000;
    return isSameDay(timestamp, yesterday);
}
/**
 * 获取日期分组标签（用于时间轴分组）
 * 返回: "今天", "昨天", "6月16日", "2025年12月1日"
 */
export function getDateGroupLabel(timestamp: number): string {
    if (isToday(timestamp)) {
        return '今天';
    }
    if (isYesterday(timestamp)) {
        return '昨天';
    }
    const date = new Date(timestamp);
    const now = new Date();
    if (date.getFullYear() === now.getFullYear()) {
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    }
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}
