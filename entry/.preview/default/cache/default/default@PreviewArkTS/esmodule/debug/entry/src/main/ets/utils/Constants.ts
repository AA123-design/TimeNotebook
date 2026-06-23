/**
 * 应用全局常量
 */
/** 应用名称 */
export const APP_NAME: string = '时光手账';
/** 应用版本号 */
export const APP_VERSION: string = '1.0.0';
/** 开发框架 */
export const DEV_FRAMEWORK: string = 'HarmonyOS NEXT API 12  ArkTS';
/** 课程项目名称 */
export const COURSE_NAME: string = '移动端应用程序开发';
/** 心情选项列表 */
export const MOOD_OPTIONS: MoodOption[] = [
    { emoji: '😊', label: '开心' },
    { emoji: '🥰', label: '幸福' },
    { emoji: '🤩', label: '兴奋' },
    { emoji: '😌', label: '平静' },
    { emoji: '😢', label: '难过' },
    { emoji: '😡', label: '生气' },
    { emoji: '😰', label: '焦虑' },
    { emoji: '😴', label: '疲惫' }
];
/** 天气选项列表 */
export const WEATHER_OPTIONS: WeatherOption[] = [
    { emoji: '☀️', label: '晴天' },
    { emoji: '⛅', label: '多云' },
    { emoji: '☁️', label: '阴天' },
    { emoji: '🌧️', label: '下雨' },
    { emoji: '⛈️', label: '雷雨' },
    { emoji: '🌨️', label: '下雪' },
    { emoji: '🌬️', label: '大风' },
    { emoji: '🌫️', label: '雾霾' }
];
/** 默认心情 */
export const DEFAULT_MOOD: string = '😊';
/** 默认天气 */
export const DEFAULT_WEATHER: string = '☀️';
/** 一言API地址 */
export const QUOTE_API_URL: string = 'https://v1.hitokoto.cn/';
/** 网络请求超时(毫秒) */
export const REQUEST_TIMEOUT: number = 5000;
/** 内容摘要默认长度 */
export const SUMMARY_MAX_LENGTH: number = 50;
/** FAB按钮大小 */
export const FAB_SIZE: number = 56;
export interface MoodOption {
    emoji: string;
    label: string;
}
export interface WeatherOption {
    emoji: string;
    label: string;
}
