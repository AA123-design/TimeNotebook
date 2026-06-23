/**
 * UUID v4 生成器
 * 生成唯一标识符用于日记ID
 */
export function generateUUID(): string {
    const hexDigits = '0123456789abcdef';
    let uuid = '';
    // 按照 UUID v4 格式: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
    for (let i = 0; i < 36; i++) {
        if (i === 8 || i === 13 || i === 18 || i === 23) {
            uuid += '-';
        }
        else if (i === 14) {
            uuid += '4'; // 版本号
        }
        else if (i === 19) {
            // 变体: 8, 9, a, b
            uuid += hexDigits.charAt((Math.random() * 4) | 8);
        }
        else {
            uuid += hexDigits.charAt(Math.floor(Math.random() * 16));
        }
    }
    return uuid;
}
/**
 * 生成短ID (基于时间戳+随机数)
 */
export function generateShortId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `${timestamp}-${random}`;
}
