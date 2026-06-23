if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SettingsPage_Params {
    darkMode?: boolean;
    fontSize?: number;
    sortOrder?: string;
    entryCount?: number;
    showClearDialog?: boolean;
    viewModel?: JournalViewModel;
    clearDialogController?: CustomDialogController | null;
}
import router from "@ohos:router";
import { JournalViewModel } from "@bundle:com.example.timenotebook/entry/ets/viewmodel/JournalViewModel";
import { APP_NAME, APP_VERSION, DEV_FRAMEWORK, COURSE_NAME } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
import promptAction from "@ohos:promptAction";
class SettingsPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__darkMode = this.createStorageLink('darkMode', false, "darkMode");
        this.__fontSize = this.createStorageLink('fontSize', 16, "fontSize");
        this.__sortOrder = new ObservedPropertySimplePU('newest', this, "sortOrder");
        this.__entryCount = new ObservedPropertySimplePU(0, this, "entryCount");
        this.__showClearDialog = new ObservedPropertySimplePU(false, this, "showClearDialog");
        this.viewModel = JournalViewModel.getInstance();
        this.clearDialogController = null;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SettingsPage_Params) {
        if (params.sortOrder !== undefined) {
            this.sortOrder = params.sortOrder;
        }
        if (params.entryCount !== undefined) {
            this.entryCount = params.entryCount;
        }
        if (params.showClearDialog !== undefined) {
            this.showClearDialog = params.showClearDialog;
        }
        if (params.viewModel !== undefined) {
            this.viewModel = params.viewModel;
        }
        if (params.clearDialogController !== undefined) {
            this.clearDialogController = params.clearDialogController;
        }
    }
    updateStateVars(params: SettingsPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__darkMode.purgeDependencyOnElmtId(rmElmtId);
        this.__fontSize.purgeDependencyOnElmtId(rmElmtId);
        this.__sortOrder.purgeDependencyOnElmtId(rmElmtId);
        this.__entryCount.purgeDependencyOnElmtId(rmElmtId);
        this.__showClearDialog.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__darkMode.aboutToBeDeleted();
        this.__fontSize.aboutToBeDeleted();
        this.__sortOrder.aboutToBeDeleted();
        this.__entryCount.aboutToBeDeleted();
        this.__showClearDialog.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __darkMode: ObservedPropertyAbstractPU<boolean>;
    get darkMode() {
        return this.__darkMode.get();
    }
    set darkMode(newValue: boolean) {
        this.__darkMode.set(newValue);
    }
    private __fontSize: ObservedPropertyAbstractPU<number>;
    get fontSize() {
        return this.__fontSize.get();
    }
    set fontSize(newValue: number) {
        this.__fontSize.set(newValue);
    }
    private __sortOrder: ObservedPropertySimplePU<string>;
    get sortOrder() {
        return this.__sortOrder.get();
    }
    set sortOrder(newValue: string) {
        this.__sortOrder.set(newValue);
    }
    private __entryCount: ObservedPropertySimplePU<number>;
    get entryCount() {
        return this.__entryCount.get();
    }
    set entryCount(newValue: number) {
        this.__entryCount.set(newValue);
    }
    private __showClearDialog: ObservedPropertySimplePU<boolean>;
    get showClearDialog() {
        return this.__showClearDialog.get();
    }
    set showClearDialog(newValue: boolean) {
        this.__showClearDialog.set(newValue);
    }
    private viewModel: JournalViewModel;
    private clearDialogController: CustomDialogController | null;
    aboutToAppear(): void {
        this.loadEntryCount();
    }
    async loadEntryCount(): Promise<void> {
        this.entryCount = await this.viewModel.getEntryCount();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(37:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 顶部导航栏
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(39:7)", "entry");
            // 顶部导航栏
            Row.width('100%');
            // 顶部导航栏
            Row.height(56);
            // 顶部导航栏
            Row.padding({ left: 12, right: 12 });
            // 顶部导航栏
            Row.backgroundColor({ "id": 16777278, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/SettingsPage.ets(40:9)", "entry");
            Button.type(ButtonType.Normal);
            Button.backgroundColor(Color.Transparent);
            Button.width(44);
            Button.height(44);
            Button.onClick(() => {
                router.back();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('←');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(41:11)", "entry");
            Text.fontSize(22);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('设置与关于');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(53:9)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 占位，保持标题居中
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/SettingsPage.ets(61:9)", "entry");
            // 占位，保持标题居中
            Blank.width(44);
        }, Blank);
        // 占位，保持标题居中
        Blank.pop();
        // 顶部导航栏
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.debugLine("entry/src/main/ets/pages/SettingsPage.ets(69:7)", "entry");
            Divider.color({ "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Divider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 内容区域
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/SettingsPage.ets(73:7)", "entry");
            // 内容区域
            Scroll.layoutWeight(1);
            // 内容区域
            Scroll.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(74:9)", "entry");
        }, Column);
        // === 用户偏好 ===
        this.sectionHeader.bind(this)('用户偏好');
        // 深色模式开关
        this.settingItemWithToggle.bind(this)('深色模式', '切换深色/浅色外观', this.darkMode, (value: boolean) => {
            this.darkMode = value;
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 字体大小
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(84:11)", "entry");
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(85:13)", "entry");
            Row.width('100%');
            Row.padding(16);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(86:15)", "entry");
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('默认字体大小');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(87:17)", "entry");
            Text.fontSize(16);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.fontSize.toFixed(0)}sp`);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(90:17)", "entry");
            Text.fontSize(12);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/SettingsPage.ets(96:15)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Slider.create({
                value: this.fontSize,
                min: 12,
                max: 24,
                step: 1,
                style: SliderStyle.OutSet
            });
            Slider.debugLine("entry/src/main/ets/pages/SettingsPage.ets(98:15)", "entry");
            Slider.width('40%');
            Slider.trackColor({ "id": 16777274, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Slider.selectedColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Slider.onChange((value: number) => {
                this.fontSize = value;
            });
        }, Slider);
        Row.pop();
        // 字体大小
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 排序方式
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(117:11)", "entry");
            // 排序方式
            Row.width('100%');
            // 排序方式
            Row.padding(16);
            // 排序方式
            Row.border({ width: { bottom: 0.5 }, color: { "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('排序方式');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(118:13)", "entry");
            Text.fontSize(16);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/SettingsPage.ets(122:13)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(124:13)", "entry");
            Row.onClick(() => {
                this.sortOrder = this.sortOrder === 'newest' ? 'oldest' : 'newest';
                AppStorage.setOrCreate('sortOrder', this.sortOrder);
                promptAction.showToast({
                    message: this.sortOrder === 'newest' ? '已切换为最新在前' : '已切换为最早在前',
                    duration: 1500
                });
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.sortOrder === 'newest' ? '最新在前' : '最早在前');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(125:15)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.margin({ right: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('›');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(130:15)", "entry");
            Text.fontSize(18);
            Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        // 排序方式
        Row.pop();
        // === 数据管理 ===
        this.sectionHeader.bind(this)('数据管理');
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 日记统计
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(151:11)", "entry");
            // 日记统计
            Row.width('100%');
            // 日记统计
            Row.padding(16);
            // 日记统计
            Row.border({ width: { bottom: 0.5 }, color: { "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('日记总数');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(152:13)", "entry");
            Text.fontSize(16);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/SettingsPage.ets(156:13)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.entryCount} 篇`);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(158:13)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 日记统计
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 清空所有日记
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(167:11)", "entry");
            // 清空所有日记
            Row.width('100%');
            // 清空所有日记
            Row.padding(16);
            // 清空所有日记
            Row.border({ width: { bottom: 0.5 }, color: { "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } });
            // 清空所有日记
            Row.onClick(() => {
                AlertDialog.show({
                    title: '清空所有日记',
                    message: '确定要清空所有日记吗？此操作不可恢复。',
                    primaryButton: {
                        value: '取消',
                        action: () => {
                        }
                    },
                    secondaryButton: {
                        value: '确定',
                        fontColor: '#FF7675',
                        action: async () => {
                            await this.viewModel.deleteAllEntries();
                            this.loadEntryCount();
                            promptAction.showToast({
                                message: '已清空所有日记',
                                duration: 1500
                            });
                        }
                    }
                });
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('清空所有日记');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(168:13)", "entry");
            Text.fontSize(16);
            Text.fontColor({ "id": 16777268, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/SettingsPage.ets(172:13)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('›');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(174:13)", "entry");
            Text.fontSize(18);
            Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 清空所有日记
        Row.pop();
        // === 关于 ===
        this.sectionHeader.bind(this)('关于');
        this.aboutItem.bind(this)('应用名称', APP_NAME);
        this.aboutItem.bind(this)('应用版本', APP_VERSION);
        this.aboutItem.bind(this)('开发框架', DEV_FRAMEWORK);
        this.aboutItem.bind(this)('课程项目', COURSE_NAME);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 底部Logo
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(214:11)", "entry");
            // 底部Logo
            Column.width('100%');
            // 底部Logo
            Column.alignItems(HorizontalAlign.Center);
            // 底部Logo
            Column.margin({ top: 20, bottom: 40 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('📔');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(215:13)", "entry");
            Text.fontSize(40);
            Text.opacity(0.5);
            Text.margin({ bottom: 8, top: 32 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${APP_NAME} v${APP_VERSION}`);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(220:13)", "entry");
            Text.fontSize(13);
            Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.margin({ bottom: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('© 2026 移动端应用程序开发 课程项目');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(225:13)", "entry");
            Text.fontSize(12);
            Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 底部Logo
        Column.pop();
        Column.pop();
        // 内容区域
        Scroll.pop();
        Column.pop();
    }
    sectionHeader(title: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(244:5)", "entry");
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.padding({ left: 16, right: 16, top: 20, bottom: 8 });
            Text.width('100%');
            Text.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
    }
    settingItemWithToggle(title: string, subtitle: string, value: boolean, onChange: (value: boolean) => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(255:5)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.border({ width: { bottom: 0.5 }, color: { "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(256:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(257:9)", "entry");
            Text.fontSize(16);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(subtitle);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(260:9)", "entry");
            Text.fontSize(12);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.margin({ top: 2 });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/SettingsPage.ets(267:7)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Toggle.create({ type: ToggleType.Switch, isOn: value });
            Toggle.debugLine("entry/src/main/ets/pages/SettingsPage.ets(269:7)", "entry");
            Toggle.selectedColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Toggle.onChange((isOn: boolean) => {
                onChange(isOn);
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
    }
    aboutItem(label: string, value: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(282:5)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.border({ width: { bottom: 0.5 }, color: { "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(283:7)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/SettingsPage.ets(287:7)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(value);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(289:7)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
    }
    pageTransition() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransition.create();
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionEnter.create({ type: RouteType.Push, duration: 300 });
            PageTransitionEnter.slide(SlideEffect.Right);
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionExit.create({ type: RouteType.Pop, duration: 300 });
            PageTransitionExit.slide(SlideEffect.Right);
        }, null);
        PageTransition.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "SettingsPage";
    }
}
registerNamedRoute(() => new SettingsPage(undefined, {}), "", { bundleName: "com.example.timenotebook", moduleName: "entry", pagePath: "pages/SettingsPage", pageFullPath: "entry/src/main/ets/pages/SettingsPage", integratedHsp: "false", moduleType: "followWithHap" });
