if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface HomePage_Params {
    journalList?: JournalEntry[];
    dailyQuote?: string;
    dailyQuoteAuthor?: string;
    isLoading?: boolean;
    isRefreshing?: boolean;
    showQuote?: boolean;
    viewModel?: JournalViewModel;
}
import router from "@ohos:router";
import { JournalViewModel } from "@bundle:com.example.timenotebook/entry/ets/viewmodel/JournalViewModel";
import type { JournalEntry } from '../model/JournalEntry';
import { QuoteService } from "@bundle:com.example.timenotebook/entry/ets/network/QuoteService";
import { JournalCard } from "@bundle:com.example.timenotebook/entry/ets/components/JournalCard";
import { DateGroupHeader } from "@bundle:com.example.timenotebook/entry/ets/components/DateGroupHeader";
import { EmptyState } from "@bundle:com.example.timenotebook/entry/ets/components/EmptyState";
import { isSameDay } from "@bundle:com.example.timenotebook/entry/ets/utils/DateUtils";
import { FAB_SIZE } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
class HomePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__journalList = new ObservedPropertyObjectPU([], this, "journalList");
        this.__dailyQuote = new ObservedPropertySimplePU('', this, "dailyQuote");
        this.__dailyQuoteAuthor = new ObservedPropertySimplePU('', this, "dailyQuoteAuthor");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.__isRefreshing = new ObservedPropertySimplePU(false, this, "isRefreshing");
        this.__showQuote = new ObservedPropertySimplePU(true, this, "showQuote");
        this.viewModel = JournalViewModel.getInstance();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: HomePage_Params) {
        if (params.journalList !== undefined) {
            this.journalList = params.journalList;
        }
        if (params.dailyQuote !== undefined) {
            this.dailyQuote = params.dailyQuote;
        }
        if (params.dailyQuoteAuthor !== undefined) {
            this.dailyQuoteAuthor = params.dailyQuoteAuthor;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.isRefreshing !== undefined) {
            this.isRefreshing = params.isRefreshing;
        }
        if (params.showQuote !== undefined) {
            this.showQuote = params.showQuote;
        }
        if (params.viewModel !== undefined) {
            this.viewModel = params.viewModel;
        }
    }
    updateStateVars(params: HomePage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__journalList.purgeDependencyOnElmtId(rmElmtId);
        this.__dailyQuote.purgeDependencyOnElmtId(rmElmtId);
        this.__dailyQuoteAuthor.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__isRefreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__showQuote.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__journalList.aboutToBeDeleted();
        this.__dailyQuote.aboutToBeDeleted();
        this.__dailyQuoteAuthor.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        this.__isRefreshing.aboutToBeDeleted();
        this.__showQuote.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __journalList: ObservedPropertyObjectPU<JournalEntry[]>;
    get journalList() {
        return this.__journalList.get();
    }
    set journalList(newValue: JournalEntry[]) {
        this.__journalList.set(newValue);
    }
    private __dailyQuote: ObservedPropertySimplePU<string>;
    get dailyQuote() {
        return this.__dailyQuote.get();
    }
    set dailyQuote(newValue: string) {
        this.__dailyQuote.set(newValue);
    }
    private __dailyQuoteAuthor: ObservedPropertySimplePU<string>;
    get dailyQuoteAuthor() {
        return this.__dailyQuoteAuthor.get();
    }
    set dailyQuoteAuthor(newValue: string) {
        this.__dailyQuoteAuthor.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private __isRefreshing: ObservedPropertySimplePU<boolean>;
    get isRefreshing() {
        return this.__isRefreshing.get();
    }
    set isRefreshing(newValue: boolean) {
        this.__isRefreshing.set(newValue);
    }
    private __showQuote: ObservedPropertySimplePU<boolean>;
    get showQuote() {
        return this.__showQuote.get();
    }
    set showQuote(newValue: boolean) {
        this.__showQuote.set(newValue);
    }
    private viewModel: JournalViewModel;
    aboutToAppear(): void {
        this.loadData();
    }
    onPageShow(): void {
        // 每次页面显示时重新加载
        this.loadEntriesOnly();
    }
    async loadData(): Promise<void> {
        this.isLoading = true;
        try {
            await Promise.all([
                this.loadEntriesOnly(),
                this.fetchQuote()
            ]);
        }
        catch (err) {
            // ignore
        }
        this.isLoading = false;
    }
    async loadEntriesOnly(): Promise<void> {
        try {
            const entries: JournalEntry[] = await this.viewModel.loadAllEntries();
            this.journalList = entries;
        }
        catch (err) {
            // keep old list on error
        }
    }
    async fetchQuote(): Promise<void> {
        try {
            const quote = await QuoteService.fetchDailyQuote();
            this.dailyQuote = quote.content;
            this.dailyQuoteAuthor = quote.author;
        }
        catch (err) {
            // use default
        }
    }
    async onRefresh(): Promise<void> {
        this.isRefreshing = true;
        try {
            await Promise.all([
                this.loadEntriesOnly(),
                this.fetchQuote()
            ]);
        }
        catch (err) {
            // ignore
        }
        this.isRefreshing = false;
    }
    async deleteEntryById(entryId: string): Promise<void> {
        try {
            await this.viewModel.deleteEntry(entryId);
            // remove from local list
            const idx: number = this.journalList.findIndex((e: JournalEntry) => e.id === entryId);
            if (idx >= 0) {
                const newList: JournalEntry[] = [...this.journalList];
                newList.splice(idx, 1);
                this.journalList = newList;
            }
        }
        catch (err) {
            // ignore
        }
    }
    shouldShowGroupHeader(index: number): boolean {
        if (index === 0) {
            return true;
        }
        if (index >= this.journalList.length) {
            return false;
        }
        const current: JournalEntry = this.journalList[index];
        const prev: JournalEntry = this.journalList[index - 1];
        return !isSameDay(current.createdAt, prev.createdAt);
    }
    countEntriesOnSameDay(startIndex: number): number {
        if (startIndex >= this.journalList.length) {
            return 0;
        }
        let count: number = 0;
        const startTs: number = this.journalList[startIndex].createdAt;
        for (let i: number = startIndex; i < this.journalList.length; i++) {
            if (isSameDay(this.journalList[i].createdAt, startTs)) {
                count++;
            }
            else {
                break;
            }
        }
        return count;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/pages/HomePage.ets(131:5)", "entry");
            Stack.width('100%');
            Stack.height('100%');
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(132:7)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // ===== 顶部栏 =====
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/HomePage.ets(134:9)", "entry");
            // ===== 顶部栏 =====
            Row.width('100%');
            // ===== 顶部栏 =====
            Row.height(56);
            // ===== 顶部栏 =====
            Row.padding({ left: 16, right: 12 });
            // ===== 顶部栏 =====
            Row.backgroundColor({ "id": 16777278, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('📔');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(135:11)", "entry");
            Text.fontSize(22);
            Text.margin({ right: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('时光手账');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(139:11)", "entry");
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/HomePage.ets(144:11)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.journalList.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Badge.create({
                            count: this.journalList.length,
                            style: { badgeSize: 18, badgeColor: { "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } }
                        });
                        Badge.debugLine("entry/src/main/ets/pages/HomePage.ets(147:13)", "entry");
                        Badge.margin({ right: 12 });
                    }, Badge);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('📝');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(151:15)", "entry");
                        Text.fontSize(20);
                    }, Text);
                    Text.pop();
                    Badge.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/HomePage.ets(157:11)", "entry");
            Button.type(ButtonType.Normal);
            Button.backgroundColor(Color.Transparent);
            Button.width(44);
            Button.height(44);
            Button.onClick(() => {
                router.pushUrl({ url: 'pages/SettingsPage' });
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('⚙️');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(158:13)", "entry");
            Text.fontSize(20);
        }, Text);
        Text.pop();
        Button.pop();
        // ===== 顶部栏 =====
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // ===== 每日一言 =====
            if (this.showQuote && this.dailyQuote.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/HomePage.ets(176:11)", "entry");
                        Column.width('100%');
                        Column.padding(16);
                        Column.borderRadius({ "id": 16777286, "type": 10002, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        Column.backgroundColor({ "id": 16777275, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        Column.margin({ left: 16, right: 16, top: 12, bottom: 4 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/HomePage.ets(177:13)", "entry");
                        Row.width('100%');
                        Row.margin({ bottom: 8 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('💬');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(178:15)", "entry");
                        Text.fontSize(18);
                        Text.margin({ right: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('每日一言');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(181:15)", "entry");
                        Text.fontSize(13);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                        Blank.debugLine("entry/src/main/ets/pages/HomePage.ets(185:15)", "entry");
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('✕');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(186:15)", "entry");
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        Text.onClick(() => { this.showQuote = false; });
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.dailyQuote);
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(194:13)", "entry");
                        Text.fontSize(15);
                        Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        Text.fontStyle(FontStyle.Italic);
                        Text.lineHeight(22);
                        Text.maxLines(3);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        Text.margin({ bottom: 6 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('—— ' + this.dailyQuoteAuthor);
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(203:13)", "entry");
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        Text.alignSelf(ItemAlign.End);
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            // ===== 内容区 =====
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // ===== 内容区 =====
            if (this.isLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/HomePage.ets(217:11)", "entry");
                        Column.width('100%');
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.debugLine("entry/src/main/ets/pages/HomePage.ets(218:13)", "entry");
                        LoadingProgress.width(24);
                        LoadingProgress.height(24);
                        LoadingProgress.color({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        LoadingProgress.margin({ top: 100 });
                    }, LoadingProgress);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('加载中...');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(223:13)", "entry");
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        Text.margin({ top: 12 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else if (this.journalList.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new EmptyState(this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HomePage.ets", line: 231, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {};
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "EmptyState" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Refresh.create({ refreshing: { value: this.isRefreshing, changeEvent: newValue => { this.isRefreshing = newValue; } } });
                        Refresh.debugLine("entry/src/main/ets/pages/HomePage.ets(233:11)", "entry");
                        Refresh.onRefreshing(() => {
                            this.onRefresh();
                        });
                        Refresh.layoutWeight(1);
                    }, Refresh);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create({ space: 0 });
                        List.debugLine("entry/src/main/ets/pages/HomePage.ets(234:13)", "entry");
                        List.width('100%');
                        List.layoutWeight(1);
                        List.scrollBar(BarState.Off);
                        List.padding({ top: 4, bottom: 80 });
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const entry = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                    ListItem.swipeAction({
                                        end: {
                                            builder: () => {
                                                this.deleteBuilder(entry.id);
                                            },
                                            onAction: () => {
                                                this.deleteEntryById(entry.id);
                                            }
                                        }
                                    });
                                    ListItem.debugLine("entry/src/main/ets/pages/HomePage.ets(236:17)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create();
                                        Column.debugLine("entry/src/main/ets/pages/HomePage.ets(237:19)", "entry");
                                        Column.width('100%');
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (this.shouldShowGroupHeader(index)) {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                {
                                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                        if (isInitialRender) {
                                                            let componentCall = new DateGroupHeader(this, {
                                                                timestamp: entry.createdAt,
                                                                entryCount: this.countEntriesOnSameDay(index)
                                                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HomePage.ets", line: 239, col: 23 });
                                                            ViewPU.create(componentCall);
                                                            let paramsLambda = () => {
                                                                return {
                                                                    timestamp: entry.createdAt,
                                                                    entryCount: this.countEntriesOnSameDay(index)
                                                                };
                                                            };
                                                            componentCall.paramsGenerator_ = paramsLambda;
                                                        }
                                                        else {
                                                            this.updateStateVarsOfChildByElmtId(elmtId, {
                                                                timestamp: entry.createdAt,
                                                                entryCount: this.countEntriesOnSameDay(index)
                                                            });
                                                        }
                                                    }, { name: "DateGroupHeader" });
                                                }
                                            });
                                        }
                                        else {
                                            this.ifElseBranchUpdateFunction(1, () => {
                                            });
                                        }
                                    }, If);
                                    If.pop();
                                    {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            if (isInitialRender) {
                                                let componentCall = new JournalCard(this, {
                                                    entry: entry,
                                                    onCardClick: () => {
                                                        router.pushUrl({
                                                            url: 'pages/DetailPage',
                                                            params: { entryId: entry.id }
                                                        });
                                                    }
                                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HomePage.ets", line: 244, col: 21 });
                                                ViewPU.create(componentCall);
                                                let paramsLambda = () => {
                                                    return {
                                                        entry: entry,
                                                        onCardClick: () => {
                                                            router.pushUrl({
                                                                url: 'pages/DetailPage',
                                                                params: { entryId: entry.id }
                                                            });
                                                        }
                                                    };
                                                };
                                                componentCall.paramsGenerator_ = paramsLambda;
                                            }
                                            else {
                                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                                    entry: entry
                                                });
                                            }
                                        }, { name: "JournalCard" });
                                    }
                                    Column.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.journalList, forEachItemGenFunction, (entry: JournalEntry) => entry.id, true, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                    Refresh.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // ===== FAB =====
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/HomePage.ets(284:7)", "entry");
            // ===== FAB =====
            Button.width(FAB_SIZE);
            // ===== FAB =====
            Button.height(FAB_SIZE);
            // ===== FAB =====
            Button.borderRadius(FAB_SIZE / 2);
            // ===== FAB =====
            Button.backgroundColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // ===== FAB =====
            Button.shadow({ radius: 8, color: '#40000000', offsetX: 0, offsetY: 4 });
            // ===== FAB =====
            Button.position({ x: '85%', y: '85%' });
            // ===== FAB =====
            Button.onClick(() => {
                router.pushUrl({
                    url: 'pages/EditPage',
                    params: { mode: 'create' }
                });
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('+');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(285:9)", "entry");
            Text.fontSize(28);
            Text.fontColor(Color.White);
        }, Text);
        Text.pop();
        // ===== FAB =====
        Button.pop();
        Stack.pop();
    }
    deleteBuilder(entryId: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(308:5)", "entry");
            Column.width(72);
            Column.height('100%');
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.backgroundColor({ "id": 16777268, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Column.borderRadius({ topRight: 12, bottomRight: 12 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🗑');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(309:7)", "entry");
            Text.fontSize(20);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('删除');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(310:7)", "entry");
            Text.fontSize(12);
            Text.margin({ top: 2 });
        }, Text);
        Text.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "HomePage";
    }
}
registerNamedRoute(() => new HomePage(undefined, {}), "", { bundleName: "com.example.timenotebook", moduleName: "entry", pagePath: "pages/HomePage", pageFullPath: "entry/src/main/ets/pages/HomePage", integratedHsp: "false", moduleType: "followWithHap" });
