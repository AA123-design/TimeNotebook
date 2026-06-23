import relationalStore from "@ohos:data.relationalStore";
import { JournalEntry } from "@bundle:com.example.timenotebook/entry/ets/model/JournalEntry";
import hilog from "@ohos:hilog";
const TAG = 'DatabaseHelper';
export class DatabaseHelper {
    private static instance: DatabaseHelper | null = null;
    private rdbStore: relationalStore.RdbStore | null = null;
    static getInstance(): DatabaseHelper {
        if (DatabaseHelper.instance === null) {
            DatabaseHelper.instance = new DatabaseHelper();
        }
        return DatabaseHelper.instance;
    }
    async initialize(context: Context): Promise<void> {
        if (this.rdbStore !== null) {
            hilog.info(0x0000, TAG, 'Database already initialized');
            return;
        }
        const config: relationalStore.StoreConfig = {
            name: 'TimeNotebook.db',
            securityLevel: relationalStore.SecurityLevel.S1
        };
        try {
            this.rdbStore = await relationalStore.getRdbStore(context, config);
            await this.rdbStore.executeSql(`
        CREATE TABLE IF NOT EXISTS journal_entries (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          content TEXT NOT NULL,
          mood TEXT DEFAULT '😊',
          weather TEXT DEFAULT '☀️',
          tags TEXT DEFAULT '',
          image_paths TEXT DEFAULT '',
          created_at INTEGER NOT NULL,
          updated_at INTEGER NOT NULL
        )
      `);
            await this.rdbStore.executeSql('CREATE INDEX IF NOT EXISTS idx_created_at ON journal_entries(created_at DESC)');
            hilog.info(0x0000, TAG, 'Database initialized successfully');
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to initialize database');
            throw new Error('Database initialization failed');
        }
    }
    getStore(): relationalStore.RdbStore | null {
        return this.rdbStore;
    }
    private parseJsonArray(jsonStr: string): string[] {
        try {
            const result: object = JSON.parse(jsonStr) as object;
            if (Array.isArray(result)) {
                return result as string[];
            }
            return [];
        }
        catch (err) {
            return [];
        }
    }
    async insertEntry(entry: JournalEntry): Promise<number> {
        if (this.rdbStore === null) {
            throw new Error('Database not initialized');
        }
        const valueBucket: relationalStore.ValuesBucket = {
            id: entry.id,
            title: entry.title,
            content: entry.content,
            mood: entry.mood,
            weather: entry.weather,
            tags: JSON.stringify(entry.tags),
            image_paths: JSON.stringify(entry.imagePaths),
            created_at: entry.createdAt,
            updated_at: entry.updatedAt
        };
        try {
            const rowId: number = await this.rdbStore.insert('journal_entries', valueBucket);
            hilog.info(0x0000, TAG, 'Entry inserted: %{public}s', entry.id);
            return rowId;
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to insert entry');
            throw new Error('Insert entry failed');
        }
    }
    async updateEntry(entry: JournalEntry): Promise<number> {
        if (this.rdbStore === null) {
            throw new Error('Database not initialized');
        }
        const valueBucket: relationalStore.ValuesBucket = {
            title: entry.title,
            content: entry.content,
            mood: entry.mood,
            weather: entry.weather,
            tags: JSON.stringify(entry.tags),
            image_paths: JSON.stringify(entry.imagePaths),
            updated_at: Date.now()
        };
        const predicates: relationalStore.RdbPredicates = new relationalStore.RdbPredicates('journal_entries');
        predicates.equalTo('id', entry.id);
        try {
            const rows: number = await this.rdbStore.update(valueBucket, predicates);
            hilog.info(0x0000, TAG, 'Entry updated: %{public}s', entry.id);
            return rows;
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to update entry');
            throw new Error('Update entry failed');
        }
    }
    async deleteEntry(id: string): Promise<number> {
        if (this.rdbStore === null) {
            throw new Error('Database not initialized');
        }
        const predicates: relationalStore.RdbPredicates = new relationalStore.RdbPredicates('journal_entries');
        predicates.equalTo('id', id);
        try {
            const rows: number = await this.rdbStore.delete(predicates);
            hilog.info(0x0000, TAG, 'Entry deleted: %{public}s', id);
            return rows;
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to delete entry');
            throw new Error('Delete entry failed');
        }
    }
    async getEntryById(id: string): Promise<JournalEntry | null> {
        if (this.rdbStore === null) {
            throw new Error('Database not initialized');
        }
        const predicates: relationalStore.RdbPredicates = new relationalStore.RdbPredicates('journal_entries');
        predicates.equalTo('id', id);
        try {
            const resultSet: relationalStore.ResultSet = await this.rdbStore.query(predicates);
            if (resultSet.goToFirstRow()) {
                const entry: JournalEntry = this.readEntryFromResultSet(resultSet);
                resultSet.close();
                return entry;
            }
            resultSet.close();
            return null;
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to get entry');
            return null;
        }
    }
    async getAllEntries(): Promise<JournalEntry[]> {
        if (this.rdbStore === null) {
            throw new Error('Database not initialized');
        }
        const predicates: relationalStore.RdbPredicates = new relationalStore.RdbPredicates('journal_entries');
        predicates.orderByDesc('created_at');
        const entries: JournalEntry[] = [];
        try {
            const resultSet: relationalStore.ResultSet = await this.rdbStore.query(predicates);
            while (resultSet.goToNextRow()) {
                entries.push(this.readEntryFromResultSet(resultSet));
            }
            resultSet.close();
            hilog.info(0x0000, TAG, 'Loaded entries: %{public}d', entries.length);
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to get entries');
        }
        return entries;
    }
    async getEntryCount(): Promise<number> {
        if (this.rdbStore === null) {
            throw new Error('Database not initialized');
        }
        try {
            const predicates: relationalStore.RdbPredicates = new relationalStore.RdbPredicates('journal_entries');
            const resultSet: relationalStore.ResultSet = await this.rdbStore.query(predicates);
            const count: number = resultSet.rowCount;
            resultSet.close();
            return count;
        }
        catch (err) {
            return 0;
        }
    }
    async deleteAllEntries(): Promise<void> {
        if (this.rdbStore === null) {
            throw new Error('Database not initialized');
        }
        const predicates: relationalStore.RdbPredicates = new relationalStore.RdbPredicates('journal_entries');
        try {
            const rows: number = await this.rdbStore.delete(predicates);
            hilog.info(0x0000, TAG, 'All entries deleted: %{public}d', rows);
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to delete all entries');
            throw new Error('Delete all entries failed');
        }
    }
    async getEntriesByDateRange(startTime: number, endTime: number): Promise<JournalEntry[]> {
        if (this.rdbStore === null) {
            throw new Error('Database not initialized');
        }
        const predicates: relationalStore.RdbPredicates = new relationalStore.RdbPredicates('journal_entries');
        predicates.between('created_at', startTime, endTime);
        predicates.orderByDesc('created_at');
        const entries: JournalEntry[] = [];
        try {
            const resultSet: relationalStore.ResultSet = await this.rdbStore.query(predicates);
            while (resultSet.goToNextRow()) {
                entries.push(this.readEntryFromResultSet(resultSet));
            }
            resultSet.close();
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to search entries');
        }
        return entries;
    }
    private readEntryFromResultSet(resultSet: relationalStore.ResultSet): JournalEntry {
        const idIdx: number = resultSet.getColumnIndex('id');
        const titleIdx: number = resultSet.getColumnIndex('title');
        const contentIdx: number = resultSet.getColumnIndex('content');
        const moodIdx: number = resultSet.getColumnIndex('mood');
        const weatherIdx: number = resultSet.getColumnIndex('weather');
        const tagsIdx: number = resultSet.getColumnIndex('tags');
        const imagePathsIdx: number = resultSet.getColumnIndex('image_paths');
        const createdAtIdx: number = resultSet.getColumnIndex('created_at');
        const updatedAtIdx: number = resultSet.getColumnIndex('updated_at');
        const id: string = resultSet.getString(idIdx);
        const title: string = resultSet.getString(titleIdx);
        const content: string = resultSet.getString(contentIdx);
        const mood: string = resultSet.getString(moodIdx) || '😊';
        const weather: string = resultSet.getString(weatherIdx) || '☀️';
        const tagsStr: string = resultSet.getString(tagsIdx) || '[]';
        const imagePathsStr: string = resultSet.getString(imagePathsIdx) || '[]';
        const createdAt: number = resultSet.getLong(createdAtIdx);
        const updatedAt: number = resultSet.getLong(updatedAtIdx);
        return new JournalEntry(id, title, content, mood, weather, this.parseJsonArray(tagsStr), this.parseJsonArray(imagePathsStr), createdAt, updatedAt);
    }
}
