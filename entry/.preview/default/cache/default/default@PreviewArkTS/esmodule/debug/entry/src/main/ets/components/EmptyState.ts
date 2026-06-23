if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface EmptyState_Params {
    title?: string;
    hint?: string;
    iconSize?: number;
}
export class EmptyState extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__title = new SynchedPropertySimpleOneWayPU(params.title, this, "title");
        this.__hint = new SynchedPropertySimpleOneWayPU(params.hint, this, "hint");
        this.__iconSize = new SynchedPropertySimpleOneWayPU(params.iconSize, this, "iconSize");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: EmptyState_Params) {
        if (params.title === undefined) {
            this.__title.set('还没有日记');
        }
        if (params.hint === undefined) {
            this.__hint.set('点击右下角 + 开始记录吧');
        }
        if (params.iconSize === undefined) {
            this.__iconSize.set(80);
        }
    }
    updateStateVars(params: EmptyState_Params) {
        this.__title.reset(params.title);
        this.__hint.reset(params.hint);
        this.__iconSize.reset(params.iconSize);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__title.purgeDependencyOnElmtId(rmElmtId);
        this.__hint.purgeDependencyOnElmtId(rmElmtId);
        this.__iconSize.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__title.aboutToBeDeleted();
        this.__hint.aboutToBeDeleted();
        this.__iconSize.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __title: SynchedPropertySimpleOneWayPU<string>;
    get title() {
        return this.__title.get();
    }
    set title(newValue: string) {
        this.__title.set(newValue);
    }
    private __hint: SynchedPropertySimpleOneWayPU<string>;
    get hint() {
        return this.__hint.get();
    }
    set hint(newValue: string) {
        this.__hint.set(newValue);
    }
    private __iconSize: SynchedPropertySimpleOneWayPU<number>;
    get iconSize() {
        return this.__iconSize.get();
    }
    set iconSize(newValue: number) {
        this.__iconSize.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/EmptyState.ets(12:5)", "entry");
            Column.width('100%');
            Column.height(300);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.padding({ left: 32, right: 32 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 空状态插图（用emoji代替）
            Text.create('📔');
            Text.debugLine("entry/src/main/ets/components/EmptyState.ets(14:7)", "entry");
            // 空状态插图（用emoji代替）
            Text.fontSize(this.iconSize);
            // 空状态插图（用emoji代替）
            Text.opacity(0.6);
            // 空状态插图（用emoji代替）
            Text.margin({ bottom: 16 });
        }, Text);
        // 空状态插图（用emoji代替）
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.title);
            Text.debugLine("entry/src/main/ets/components/EmptyState.ets(19:7)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.margin({ bottom: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.hint);
            Text.debugLine("entry/src/main/ets/components/EmptyState.ets(25:7)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.textAlign(TextAlign.Center);
            Text.maxLines(2);
        }, Text);
        Text.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
