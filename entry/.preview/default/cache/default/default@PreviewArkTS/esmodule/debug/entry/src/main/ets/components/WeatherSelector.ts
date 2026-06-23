if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface WeatherSelector_Params {
    selectedWeather?: string;
}
import { WEATHER_OPTIONS } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
import type { WeatherOption } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
export class WeatherSelector extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__selectedWeather = new SynchedPropertySimpleTwoWayPU(params.selectedWeather, this, "selectedWeather");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: WeatherSelector_Params) {
    }
    updateStateVars(params: WeatherSelector_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__selectedWeather.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__selectedWeather.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __selectedWeather: SynchedPropertySimpleTwoWayPU<string>;
    get selectedWeather() {
        return this.__selectedWeather.get();
    }
    set selectedWeather(newValue: string) {
        this.__selectedWeather.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/WeatherSelector.ets(12:5)", "entry");
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('今日天气');
            Text.debugLine("entry/src/main/ets/components/WeatherSelector.ets(13:7)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.margin({ bottom: 10 });
            Text.alignSelf(ItemAlign.Start);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Flex.create({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start });
            Flex.debugLine("entry/src/main/ets/components/WeatherSelector.ets(19:7)", "entry");
        }, Flex);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const option = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.debugLine("entry/src/main/ets/components/WeatherSelector.ets(21:11)", "entry");
                    Column.padding({ top: 6, bottom: 6, left: 6, right: 6 });
                    Column.borderRadius(8);
                    Column.margin({ right: 8, bottom: 8 });
                    Column.backgroundColor(this.selectedWeather === option.emoji ? { "id": 16777283, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } :
                        Color.Transparent);
                    Column.onClick(() => {
                        this.selectedWeather = option.emoji;
                    });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(option.emoji);
                    Text.debugLine("entry/src/main/ets/components/WeatherSelector.ets(22:13)", "entry");
                    globalThis.Context.animation({ duration: 200, curve: Curve.EaseOut });
                    Text.fontSize(28);
                    Text.scale({ x: this.selectedWeather === option.emoji ? 1.3 : 1.0 });
                    Text.opacity(this.selectedWeather === option.emoji ? 1.0 : 0.5);
                    globalThis.Context.animation(null);
                    Text.margin({ bottom: 2 });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(option.label);
                    Text.debugLine("entry/src/main/ets/components/WeatherSelector.ets(29:13)", "entry");
                    Text.fontSize(10);
                    Text.fontColor(this.selectedWeather === option.emoji ? { "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } : { "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, WEATHER_OPTIONS, forEachItemGenFunction, undefined, true, false);
        }, ForEach);
        ForEach.pop();
        Flex.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
