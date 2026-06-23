if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface DetailPage_Params {
    entry?: JournalEntry | null;
    entryId?: string;
    viewModel?: JournalViewModel;
}
import router from "@ohos:router";
import { JournalViewModel } from "@bundle:com.example.timenotebook/entry/ets/viewmodel/JournalViewModel";
import type { JournalEntry } from '../model/JournalEntry';
import { formatFullDate, formatTime } from "@bundle:com.example.timenotebook/entry/ets/utils/DateUtils";
import promptAction from "@ohos:promptAction";
/** 详情页路由参数 */
interface DetailParams {
    entryId: string;
}
class DetailPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__entry = new ObservedPropertyObjectPU(null, this, "entry");
        this.__entryId = new ObservedPropertySimplePU('', this, "entryId");
        this.viewModel = JournalViewModel.getInstance();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: DetailPage_Params) {
        if (params.entry !== undefined) {
            this.entry = params.entry;
        }
        if (params.entryId !== undefined) {
            this.entryId = params.entryId;
        }
        if (params.viewModel !== undefined) {
            this.viewModel = params.viewModel;
        }
    }
    updateStateVars(params: DetailPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__entry.purgeDependencyOnElmtId(rmElmtId);
        this.__entryId.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__entry.aboutToBeDeleted();
        this.__entryId.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __entry: ObservedPropertyObjectPU<JournalEntry | null>;
    get entry() {
        return this.__entry.get();
    }
    set entry(newValue: JournalEntry | null) {
        this.__entry.set(newValue);
    }
    private __entryId: ObservedPropertySimplePU<string>;
    get entryId() {
        return this.__entryId.get();
    }
    set entryId(newValue: string) {
        this.__entryId.set(newValue);
    }
    private viewModel: JournalViewModel;
    aboutToAppear(): void {
        const params: DetailParams = router.getParams() as DetailParams;
        if (params && params.entryId) {
            this.entryId = params.entryId;
            this.loadEntry();
        }
    }
    onPageShow(): void {
        // 从编辑页返回时刷新数据
        if (this.entryId) {
            this.loadEntry();
        }
    }
    async loadEntry(): Promise<void> {
        this.entry = await this.viewModel.getEntryById(this.entryId);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(53:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 顶部导航栏
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(55:7)", "entry");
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
            // 返回按钮
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/DetailPage.ets(57:9)", "entry");
            // 返回按钮
            Button.type(ButtonType.Normal);
            // 返回按钮
            Button.backgroundColor(Color.Transparent);
            // 返回按钮
            Button.width(44);
            // 返回按钮
            Button.height(44);
            // 返回按钮
            Button.onClick(() => {
                router.back();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('←');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(58:11)", "entry");
            Text.fontSize(22);
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 返回按钮
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/DetailPage.ets(70:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 编辑按钮
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/DetailPage.ets(73:9)", "entry");
            // 编辑按钮
            Button.type(ButtonType.Normal);
            // 编辑按钮
            Button.backgroundColor(Color.Transparent);
            // 编辑按钮
            Button.width(44);
            // 编辑按钮
            Button.height(44);
            // 编辑按钮
            Button.onClick(() => {
                router.pushUrl({
                    url: 'pages/EditPage',
                    params: {
                        mode: 'edit',
                        entryId: this.entryId
                    }
                });
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('✎');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(74:11)", "entry");
            Text.fontSize(20);
            Text.fontColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 编辑按钮
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 删除按钮
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/DetailPage.ets(93:9)", "entry");
            // 删除按钮
            Button.type(ButtonType.Normal);
            // 删除按钮
            Button.backgroundColor(Color.Transparent);
            // 删除按钮
            Button.width(44);
            // 删除按钮
            Button.height(44);
            // 删除按钮
            Button.onClick(() => {
                this.showDeleteConfirm();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🗑');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(94:11)", "entry");
            Text.fontSize(20);
            Text.fontColor({ "id": 16777268, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 删除按钮
        Button.pop();
        // 顶部导航栏
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.debugLine("entry/src/main/ets/pages/DetailPage.ets(111:7)", "entry");
            Divider.color({ "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Divider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.entry === null) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 加载中或数据为空
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(116:9)", "entry");
                        // 加载中或数据为空
                        Column.width('100%');
                        // 加载中或数据为空
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.debugLine("entry/src/main/ets/pages/DetailPage.ets(117:11)", "entry");
                        LoadingProgress.width(24);
                        LoadingProgress.height(24);
                        LoadingProgress.color({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        LoadingProgress.margin({ top: 100 });
                    }, LoadingProgress);
                    // 加载中或数据为空
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 日记内容
                        Scroll.create();
                        Scroll.debugLine("entry/src/main/ets/pages/DetailPage.ets(127:9)", "entry");
                        // 日记内容
                        Scroll.layoutWeight(1);
                        // 日记内容
                        Scroll.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        // 日记内容
                        Scroll.scrollBar(BarState.Off);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(128:11)", "entry");
                        Column.width('100%');
                        Column.alignItems(HorizontalAlign.Start);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 日期头部
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(130:13)", "entry");
                        // 日期头部
                        Column.width('100%');
                        // 日期头部
                        Column.alignItems(HorizontalAlign.Center);
                        // 日期头部
                        Column.padding({ top: 24, bottom: 20 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(formatFullDate(this.entry!.createdAt));
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(131:15)", "entry");
                        Text.fontSize(22);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        Text.margin({ bottom: 4 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(formatTime(this.entry!.createdAt));
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(137:15)", "entry");
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    // 日期头部
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 心情 + 天气 标签
                        Row.create({ space: 12 });
                        Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(146:13)", "entry");
                        // 心情 + 天气 标签
                        Row.margin({ bottom: 24 });
                        // 心情 + 天气 标签
                        Row.justifyContent(FlexAlign.Center);
                        // 心情 + 天气 标签
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 心情标签
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(148:15)", "entry");
                        // 心情标签
                        Row.padding({ left: 12, right: 12, top: 6, bottom: 6 });
                        // 心情标签
                        Row.borderRadius(16);
                        // 心情标签
                        Row.backgroundColor({ "id": 16777271, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.entry!.mood);
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(149:17)", "entry");
                        Text.fontSize(18);
                        Text.margin({ right: 4 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.getMoodLabel(this.entry!.mood));
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(152:17)", "entry");
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    // 心情标签
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 天气标签
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(161:15)", "entry");
                        // 天气标签
                        Row.padding({ left: 12, right: 12, top: 6, bottom: 6 });
                        // 天气标签
                        Row.borderRadius(16);
                        // 天气标签
                        Row.backgroundColor({ "id": 16777283, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.entry!.weather);
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(162:17)", "entry");
                        Text.fontSize(18);
                        Text.margin({ right: 4 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.getWeatherLabel(this.entry!.weather));
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(165:17)", "entry");
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    // 天气标签
                    Row.pop();
                    // 心情 + 天气 标签
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 分割线
                        Divider.create();
                        Divider.debugLine("entry/src/main/ets/pages/DetailPage.ets(178:13)", "entry");
                        // 分割线
                        Divider.color({ "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        // 分割线
                        Divider.margin({ left: 20, right: 20, bottom: 20 });
                        // 分割线
                        Divider.width('90%');
                    }, Divider);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 标题
                        Text.create(this.entry!.title);
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(184:13)", "entry");
                        // 标题
                        Text.fontSize(24);
                        // 标题
                        Text.fontWeight(FontWeight.Bold);
                        // 标题
                        Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        // 标题
                        Text.width('100%');
                        // 标题
                        Text.padding({ left: 20, right: 20 });
                        // 标题
                        Text.margin({ bottom: 16 });
                    }, Text);
                    // 标题
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 正文
                        Text.create(this.entry!.content);
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(193:13)", "entry");
                        // 正文
                        Text.fontSize(16);
                        // 正文
                        Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                        // 正文
                        Text.lineHeight(28);
                        // 正文
                        Text.width('100%');
                        // 正文
                        Text.padding({ left: 20, right: 20 });
                        // 正文
                        Text.margin({ bottom: 32 });
                    }, Text);
                    // 正文
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        // 标签区
                        if (this.entry!.tags.length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Flex.create({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start });
                                    Flex.debugLine("entry/src/main/ets/pages/DetailPage.ets(203:15)", "entry");
                                    Flex.width('100%');
                                    Flex.padding({ left: 20, right: 20 });
                                    Flex.margin({ bottom: 32 });
                                }, Flex);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    ForEach.create();
                                    const forEachItemGenFunction = _item => {
                                        const tag = _item;
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(`#${tag}`);
                                            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(205:19)", "entry");
                                            Text.fontSize(13);
                                            Text.fontColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                                            Text.padding({ left: 14, right: 14, top: 6, bottom: 6 });
                                            Text.borderRadius(16);
                                            Text.backgroundColor({ "id": 16777279, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                                            Text.margin({ right: 8, bottom: 8 });
                                        }, Text);
                                        Text.pop();
                                    };
                                    this.forEachUpdateFunction(elmtId, this.entry!.tags, forEachItemGenFunction);
                                }, ForEach);
                                ForEach.pop();
                                Flex.pop();
                            });
                        }
                        // 底部间距
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 底部间距
                        Blank.create();
                        Blank.debugLine("entry/src/main/ets/pages/DetailPage.ets(220:13)", "entry");
                        // 底部间距
                        Blank.height(60);
                    }, Blank);
                    // 底部间距
                    Blank.pop();
                    Column.pop();
                    // 日记内容
                    Scroll.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    /**
     * 显示删除确认弹窗
     */
    showDeleteConfirm(): void {
        AlertDialog.show({
            title: '确认删除',
            message: '确定要删除这篇日记吗？此操作不可恢复。',
            primaryButton: {
                value: '取消',
                action: () => {
                }
            },
            secondaryButton: {
                value: '确定',
                fontColor: '#FF7675',
                action: async () => {
                    await this.viewModel.deleteEntry(this.entryId);
                    promptAction.showToast({
                        message: '已删除',
                        duration: 1500
                    });
                    router.back();
                }
            }
        });
    }
    /**
     * 心情emoji转文字
     */
    getMoodLabel(emoji: string): string {
        switch (emoji) {
            case '😊': return '开心';
            case '🥰': return '幸福';
            case '🤩': return '兴奋';
            case '😌': return '平静';
            case '😢': return '难过';
            case '😡': return '生气';
            case '😰': return '焦虑';
            case '😴': return '疲惫';
            default: return '心情';
        }
    }
    /**
     * 天气emoji转文字
     */
    getWeatherLabel(emoji: string): string {
        switch (emoji) {
            case '☀️': return '晴天';
            case '⛅': return '多云';
            case '☁️': return '阴天';
            case '🌧️': return '下雨';
            case '⛈️': return '雷雨';
            case '🌨️': return '下雪';
            case '🌬️': return '大风';
            case '🌫️': return '雾霾';
            default: return '天气';
        }
    }
    pageTransition() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransition.create();
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionEnter.create({ type: RouteType.Push, duration: 400 });
            PageTransitionEnter.slide(SlideEffect.Right);
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionEnter.create({ type: RouteType.Pop, duration: 400 });
            PageTransitionEnter.slide(SlideEffect.Left);
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionExit.create({ type: RouteType.Push, duration: 400 });
            PageTransitionExit.slide(SlideEffect.Left);
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionExit.create({ type: RouteType.Pop, duration: 400 });
            PageTransitionExit.slide(SlideEffect.Right);
        }, null);
        PageTransition.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "DetailPage";
    }
}
registerNamedRoute(() => new DetailPage(undefined, {}), "", { bundleName: "com.example.timenotebook", moduleName: "entry", pagePath: "pages/DetailPage", pageFullPath: "entry/src/main/ets/pages/DetailPage", integratedHsp: "false", moduleType: "followWithHap" });
