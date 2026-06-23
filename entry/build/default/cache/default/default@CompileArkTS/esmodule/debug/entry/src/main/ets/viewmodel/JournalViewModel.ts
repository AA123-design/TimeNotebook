import { DatabaseHelper } from "@bundle:com.example.timenotebook/entry/ets/database/DatabaseHelper";
import { JournalEntry } from "@bundle:com.example.timenotebook/entry/ets/model/JournalEntry";
import { generateUUID } from "@bundle:com.example.timenotebook/entry/ets/utils/IdGenerator";
export class JournalViewModel {
    private static instance: JournalViewModel | null = null;
    private db: DatabaseHelper = DatabaseHelper.getInstance();
    /**
     * 获取ViewModel单例
     */
    static getInstance(): JournalViewModel {
        if (JournalViewModel.instance === null) {
            JournalViewModel.instance = new JournalViewModel();
        }
        return JournalViewModel.instance;
    }
    /**
     * 加载所有日记
     */
    async loadAllEntries(): Promise<JournalEntry[]> {
        return await this.db.getAllEntries();
    }
    /**
     * 根据ID获取单条日记
     */
    async getEntryById(id: string): Promise<JournalEntry | null> {
        return await this.db.getEntryById(id);
    }
    /**
     * 创建新日记
     */
    async createEntry(data: CreateEntryData): Promise<string> {
        const id = generateUUID();
        const now = Date.now();
        const entry = new JournalEntry(id, data.title, data.content, data.mood, data.weather, data.tags, data.imagePaths ?? [], now, now);
        await this.db.insertEntry(entry);
        return id;
    }
    /**
     * 更新已有日记
     */
    async updateEntry(id: string, data: UpdateEntryData): Promise<void> {
        const existing = await this.db.getEntryById(id);
        if (existing === null) {
            throw new Error('Entry not found: ' + id);
        }
        existing.title = data.title ?? existing.title;
        existing.content = data.content ?? existing.content;
        existing.mood = data.mood ?? existing.mood;
        existing.weather = data.weather ?? existing.weather;
        existing.tags = data.tags ?? existing.tags;
        existing.imagePaths = data.imagePaths ?? existing.imagePaths;
        existing.updatedAt = Date.now();
        await this.db.updateEntry(existing);
    }
    /**
     * 删除单条日记
     */
    async deleteEntry(id: string): Promise<void> {
        await this.db.deleteEntry(id);
    }
    /**
     * 清空所有日记
     */
    async deleteAllEntries(): Promise<void> {
        await this.db.deleteAllEntries();
    }
    /**
     * 获取日记总数
     */
    async getEntryCount(): Promise<number> {
        return await this.db.getEntryCount();
    }
}
/**
 * 创建日记的参数接口
 */
export interface CreateEntryData {
    title: string;
    content: string;
    mood: string;
    weather: string;
    tags: string[];
    imagePaths?: string[];
}
/**
 * 更新日记的参数接口（所有字段可选）
 */
export interface UpdateEntryData {
    title?: string;
    content?: string;
    mood?: string;
    weather?: string;
    tags?: string[];
    imagePaths?: string[];
}
