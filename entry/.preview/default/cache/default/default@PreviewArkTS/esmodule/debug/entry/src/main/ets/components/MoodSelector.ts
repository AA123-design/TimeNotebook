if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MoodSelector_Params {
    selectedMood?: string;
}
import { MOOD_OPTIONS } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
import type { MoodOption } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
export class MoodSelector extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__selectedMood = new SynchedPropertySimpleTwoWayPU(params.selectedMood, this, "selectedMood");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MoodSelector_Params) {
    }
    updateStateVars(params: MoodSelector_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__selectedMood.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__selectedMood.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __selectedMood: SynchedPropertySimpleTwoWayPU<string>;
    get selectedMood() {
        return this.__selectedMood.get();
    }
    set selectedMood(newValue: string) {
        this.__selectedMood.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/MoodSelector.ets(13:5)", "entry");
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('今日心情');
            Text.debugLine("entry/src/main/ets/components/MoodSelector.ets(14:7)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.margin({ bottom: 10 });
            Text.alignSelf(ItemAlign.Start);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Flex.create({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start });
            Flex.debugLine("entry/src/main/ets/components/MoodSelector.ets(20:7)", "entry");
        }, Flex);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const option = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.debugLine("entry/src/main/ets/components/MoodSelector.ets(22:11)", "entry");
                    Column.padding({ top: 6, bottom: 6, left: 6, right: 6 });
                    Column.borderRadius(8);
                    Column.margin({ right: 8, bottom: 8 });
                    Column.backgroundColor(this.selectedMood === option.emoji ? { "id": 16777271, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } :
                        Color.Transparent);
                    Column.onClick(() => {
                        this.selectedMood = option.emoji;
                    });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(option.emoji);
                    Text.debugLine("entry/src/main/ets/components/MoodSelector.ets(23:13)", "entry");
                    globalThis.Context.animation({ duration: 200, curve: Curve.EaseOut });
                    Text.fontSize(28);
                    Text.scale({ x: this.selectedMood === option.emoji ? 1.3 : 1.0 });
                    Text.opacity(this.selectedMood === option.emoji ? 1.0 : 0.5);
                    globalThis.Context.animation(null);
                    Text.margin({ bottom: 2 });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(option.label);
                    Text.debugLine("entry/src/main/ets/components/MoodSelector.ets(30:13)", "entry");
                    Text.fontSize(10);
                    Text.fontColor(this.selectedMood === option.emoji ? { "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } : { "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, MOOD_OPTIONS, forEachItemGenFunction, undefined, true, false);
        }, ForEach);
        ForEach.pop();
        Flex.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
