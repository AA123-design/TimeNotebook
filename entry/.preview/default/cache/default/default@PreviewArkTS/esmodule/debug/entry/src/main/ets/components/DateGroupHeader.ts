if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface DateGroupHeader_Params {
    timestamp?: number;
    entryCount?: number;
}
import { getDateGroupLabel, getWeekday } from "@bundle:com.example.timenotebook/entry/ets/utils/DateUtils";
export class DateGroupHeader extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__timestamp = new SynchedPropertySimpleOneWayPU(params.timestamp, this, "timestamp");
        this.__entryCount = new SynchedPropertySimpleOneWayPU(params.entryCount, this, "entryCount");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: DateGroupHeader_Params) {
        if (params.timestamp === undefined) {
            this.__timestamp.set(Date.now());
        }
        if (params.entryCount === undefined) {
            this.__entryCount.set(1);
        }
    }
    updateStateVars(params: DateGroupHeader_Params) {
        this.__timestamp.reset(params.timestamp);
        this.__entryCount.reset(params.entryCount);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__timestamp.purgeDependencyOnElmtId(rmElmtId);
        this.__entryCount.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__timestamp.aboutToBeDeleted();
        this.__entryCount.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __timestamp: SynchedPropertySimpleOneWayPU<number>;
    get timestamp() {
        return this.__timestamp.get();
    }
    set timestamp(newValue: number) {
        this.__timestamp.set(newValue);
    }
    private __entryCount: SynchedPropertySimpleOneWayPU<number>;
    get entryCount() {
        return this.__entryCount.get();
    }
    set entryCount(newValue: number) {
        this.__entryCount.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/DateGroupHeader.ets(13:5)", "entry");
            Row.width('100%');
            Row.padding({ left: 20, right: 20, top: 20, bottom: 10 });
            Row.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 日期文本
            Text.create(getDateGroupLabel(this.timestamp));
            Text.debugLine("entry/src/main/ets/components/DateGroupHeader.ets(15:7)", "entry");
            // 日期文本
            Text.fontSize(16);
            // 日期文本
            Text.fontWeight(FontWeight.Bold);
            // 日期文本
            Text.fontColor({ "id": 16777273, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        // 日期文本
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/components/DateGroupHeader.ets(20:7)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 星期
            Text.create(getWeekday(this.timestamp));
            Text.debugLine("entry/src/main/ets/components/DateGroupHeader.ets(23:7)", "entry");
            // 星期
            Text.fontSize(13);
            // 星期
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        // 星期
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 日记数
            Text.create(`  ${this.entryCount}篇`);
            Text.debugLine("entry/src/main/ets/components/DateGroupHeader.ets(28:7)", "entry");
            // 日记数
            Text.fontSize(13);
            // 日记数
            Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        // 日记数
        Text.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
