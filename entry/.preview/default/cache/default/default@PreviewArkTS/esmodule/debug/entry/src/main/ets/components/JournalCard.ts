if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface JournalCard_Params {
    entry?: JournalEntry;
    onCardClick?: () => void;
}
import type { JournalEntry } from '../model/JournalEntry';
export class JournalCard extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__entry = new SynchedPropertyObjectOneWayPU(params.entry, this, "entry");
        this.onCardClick = () => { };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: JournalCard_Params) {
        if (params.onCardClick !== undefined) {
            this.onCardClick = params.onCardClick;
        }
    }
    updateStateVars(params: JournalCard_Params) {
        this.__entry.reset(params.entry);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__entry.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__entry.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __entry: SynchedPropertySimpleOneWayPU<JournalEntry>;
    get entry() {
        return this.__entry.get();
    }
    set entry(newValue: JournalEntry) {
        this.__entry.set(newValue);
    }
    private onCardClick: () => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/JournalCard.ets(14:5)", "entry");
            Column.width('100%');
            Column.borderRadius({ "id": 16777286, "type": 10002, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Column.backgroundColor({ "id": 16777266, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Column.shadow({
                radius: 4,
                color: '#10000000',
                offsetX: 0,
                offsetY: 2
            });
            Column.margin({ left: 16, right: 16, top: 4, bottom: 4 });
            Column.onClick(() => {
                this.onCardClick();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 心情 + 内容区
            Row.create();
            Row.debugLine("entry/src/main/ets/components/JournalCard.ets(16:7)", "entry");
            // 心情 + 内容区
            Row.width('100%');
            // 心情 + 内容区
            Row.padding(16);
            // 心情 + 内容区
            Row.alignItems(VerticalAlign.Top);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 左侧：心情emoji
            Column.create();
            Column.debugLine("entry/src/main/ets/components/JournalCard.ets(18:9)", "entry");
            // 左侧：心情emoji
            Column.margin({ right: 14 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.entry.mood);
            Text.debugLine("entry/src/main/ets/components/JournalCard.ets(19:11)", "entry");
            Text.fontSize(36);
            Text.padding(8);
            Text.borderRadius(12);
            Text.backgroundColor({ "id": 16777271, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 左侧：心情emoji
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 右侧：内容信息
            Column.create();
            Column.debugLine("entry/src/main/ets/components/JournalCard.ets(28:9)", "entry");
            // 右侧：内容信息
            Column.layoutWeight(1);
            // 右侧：内容信息
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 第一行：标题
            Text.create(this.entry.title);
            Text.debugLine("entry/src/main/ets/components/JournalCard.ets(30:11)", "entry");
            // 第一行：标题
            Text.fontSize(17);
            // 第一行：标题
            Text.fontWeight(FontWeight.Bold);
            // 第一行：标题
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 第一行：标题
            Text.maxLines(1);
            // 第一行：标题
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // 第一行：标题
            Text.margin({ bottom: 6 });
        }, Text);
        // 第一行：标题
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 第二行：内容摘要
            Text.create(this.entry.getSummary(60));
            Text.debugLine("entry/src/main/ets/components/JournalCard.ets(39:11)", "entry");
            // 第二行：内容摘要
            Text.fontSize(14);
            // 第二行：内容摘要
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 第二行：内容摘要
            Text.maxLines(2);
            // 第二行：内容摘要
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // 第二行：内容摘要
            Text.lineHeight(20);
            // 第二行：内容摘要
            Text.margin({ bottom: 10 });
        }, Text);
        // 第二行：内容摘要
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 第三行：时间和标签
            Row.create();
            Row.debugLine("entry/src/main/ets/components/JournalCard.ets(48:11)", "entry");
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 天气emoji
            Text.create(this.entry.weather);
            Text.debugLine("entry/src/main/ets/components/JournalCard.ets(50:13)", "entry");
            // 天气emoji
            Text.fontSize(14);
            // 天气emoji
            Text.margin({ right: 8 });
        }, Text);
        // 天气emoji
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 时间
            Text.create(this.entry.getTimeString());
            Text.debugLine("entry/src/main/ets/components/JournalCard.ets(55:13)", "entry");
            // 时间
            Text.fontSize(12);
            // 时间
            Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 时间
            Text.margin({ right: 12 });
        }, Text);
        // 时间
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 标签（最多显示2个）
            if (this.entry.tags.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const tag = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(tag);
                                Text.debugLine("entry/src/main/ets/components/JournalCard.ets(63:17)", "entry");
                                Text.fontSize(10);
                                Text.fontColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                                Text.padding({ left: 8, right: 8, top: 2, bottom: 2 });
                                Text.borderRadius(10);
                                Text.backgroundColor({ "id": 16777279, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                                Text.margin({ right: 4 });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.entry.tags.slice(0, 2), forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                });
            }
            // 更多标签提示
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 更多标签提示
            if (this.entry.tags.length > 2) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`+${this.entry.tags.length - 2}`);
                        Text.debugLine("entry/src/main/ets/components/JournalCard.ets(75:15)", "entry");
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        // 第三行：时间和标签
        Row.pop();
        // 右侧：内容信息
        Column.pop();
        // 心情 + 内容区
        Row.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
