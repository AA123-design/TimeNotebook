if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface EditPage_Params {
    title?: string;
    content?: string;
    mood?: string;
    weather?: string;
    tags?: string[];
    tagInput?: string;
    isEditMode?: boolean;
    entryId?: string;
    isSaving?: boolean;
    viewModel?: JournalViewModel;
}
import router from "@ohos:router";
import { JournalViewModel } from "@bundle:com.example.timenotebook/entry/ets/viewmodel/JournalViewModel";
import { MoodSelector } from "@bundle:com.example.timenotebook/entry/ets/components/MoodSelector";
import { WeatherSelector } from "@bundle:com.example.timenotebook/entry/ets/components/WeatherSelector";
import { DEFAULT_MOOD, DEFAULT_WEATHER } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
import promptAction from "@ohos:promptAction";
/** 编辑页路由参数 */
interface EditParams {
    mode: string;
    entryId: string;
}
class EditPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__title = new ObservedPropertySimplePU('', this, "title");
        this.__content = new ObservedPropertySimplePU('', this, "content");
        this.__mood = new ObservedPropertySimplePU(DEFAULT_MOOD, this, "mood");
        this.__weather = new ObservedPropertySimplePU(DEFAULT_WEATHER, this, "weather");
        this.__tags = new ObservedPropertyObjectPU([], this, "tags");
        this.__tagInput = new ObservedPropertySimplePU('', this, "tagInput");
        this.__isEditMode = new ObservedPropertySimplePU(false, this, "isEditMode");
        this.__entryId = new ObservedPropertySimplePU('', this, "entryId");
        this.__isSaving = new ObservedPropertySimplePU(false, this, "isSaving");
        this.viewModel = JournalViewModel.getInstance();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: EditPage_Params) {
        if (params.title !== undefined) {
            this.title = params.title;
        }
        if (params.content !== undefined) {
            this.content = params.content;
        }
        if (params.mood !== undefined) {
            this.mood = params.mood;
        }
        if (params.weather !== undefined) {
            this.weather = params.weather;
        }
        if (params.tags !== undefined) {
            this.tags = params.tags;
        }
        if (params.tagInput !== undefined) {
            this.tagInput = params.tagInput;
        }
        if (params.isEditMode !== undefined) {
            this.isEditMode = params.isEditMode;
        }
        if (params.entryId !== undefined) {
            this.entryId = params.entryId;
        }
        if (params.isSaving !== undefined) {
            this.isSaving = params.isSaving;
        }
        if (params.viewModel !== undefined) {
            this.viewModel = params.viewModel;
        }
    }
    updateStateVars(params: EditPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__title.purgeDependencyOnElmtId(rmElmtId);
        this.__content.purgeDependencyOnElmtId(rmElmtId);
        this.__mood.purgeDependencyOnElmtId(rmElmtId);
        this.__weather.purgeDependencyOnElmtId(rmElmtId);
        this.__tags.purgeDependencyOnElmtId(rmElmtId);
        this.__tagInput.purgeDependencyOnElmtId(rmElmtId);
        this.__isEditMode.purgeDependencyOnElmtId(rmElmtId);
        this.__entryId.purgeDependencyOnElmtId(rmElmtId);
        this.__isSaving.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__title.aboutToBeDeleted();
        this.__content.aboutToBeDeleted();
        this.__mood.aboutToBeDeleted();
        this.__weather.aboutToBeDeleted();
        this.__tags.aboutToBeDeleted();
        this.__tagInput.aboutToBeDeleted();
        this.__isEditMode.aboutToBeDeleted();
        this.__entryId.aboutToBeDeleted();
        this.__isSaving.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __title: ObservedPropertySimplePU<string>;
    get title() {
        return this.__title.get();
    }
    set title(newValue: string) {
        this.__title.set(newValue);
    }
    private __content: ObservedPropertySimplePU<string>;
    get content() {
        return this.__content.get();
    }
    set content(newValue: string) {
        this.__content.set(newValue);
    }
    private __mood: ObservedPropertySimplePU<string>;
    get mood() {
        return this.__mood.get();
    }
    set mood(newValue: string) {
        this.__mood.set(newValue);
    }
    private __weather: ObservedPropertySimplePU<string>;
    get weather() {
        return this.__weather.get();
    }
    set weather(newValue: string) {
        this.__weather.set(newValue);
    }
    private __tags: ObservedPropertyObjectPU<string[]>;
    get tags() {
        return this.__tags.get();
    }
    set tags(newValue: string[]) {
        this.__tags.set(newValue);
    }
    private __tagInput: ObservedPropertySimplePU<string>;
    get tagInput() {
        return this.__tagInput.get();
    }
    set tagInput(newValue: string) {
        this.__tagInput.set(newValue);
    }
    private __isEditMode: ObservedPropertySimplePU<boolean>;
    get isEditMode() {
        return this.__isEditMode.get();
    }
    set isEditMode(newValue: boolean) {
        this.__isEditMode.set(newValue);
    }
    private __entryId: ObservedPropertySimplePU<string>;
    get entryId() {
        return this.__entryId.get();
    }
    set entryId(newValue: string) {
        this.__entryId.set(newValue);
    }
    private __isSaving: ObservedPropertySimplePU<boolean>;
    get isSaving() {
        return this.__isSaving.get();
    }
    set isSaving(newValue: boolean) {
        this.__isSaving.set(newValue);
    }
    private viewModel: JournalViewModel;
    aboutToAppear(): void {
        const params: EditParams = router.getParams() as EditParams;
        if (params && params.mode === 'edit' && params.entryId) {
            this.isEditMode = true;
            this.entryId = params.entryId;
            this.loadEntryData();
        }
    }
    async loadEntryData(): Promise<void> {
        const entry = await this.viewModel.getEntryById(this.entryId);
        if (entry) {
            this.title = entry.title;
            this.content = entry.content;
            this.mood = entry.mood;
            this.weather = entry.weather;
            this.tags = [...entry.tags];
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/EditPage.ets(64:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 顶部导航栏
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/EditPage.ets(66:7)", "entry");
            // 顶部导航栏
            Row.width('100%');
            // 顶部导航栏
            Row.height(56);
            // 顶部导航栏
            Row.padding({ left: 16, right: 16 });
            // 顶部导航栏
            Row.backgroundColor({ "id": 16777278, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 取消按钮
            Button.createWithLabel('取消');
            Button.debugLine("entry/src/main/ets/pages/EditPage.ets(68:9)", "entry");
            // 取消按钮
            Button.type(ButtonType.Normal);
            // 取消按钮
            Button.backgroundColor(Color.Transparent);
            // 取消按钮
            Button.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 取消按钮
            Button.fontSize(16);
            // 取消按钮
            Button.onClick(() => {
                router.back();
            });
        }, Button);
        // 取消按钮
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 标题
            Text.create(this.isEditMode ? '编辑日记' : '新建日记');
            Text.debugLine("entry/src/main/ets/pages/EditPage.ets(78:9)", "entry");
            // 标题
            Text.fontSize(18);
            // 标题
            Text.fontWeight(FontWeight.Bold);
            // 标题
            Text.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 标题
            Text.layoutWeight(1);
            // 标题
            Text.textAlign(TextAlign.Center);
        }, Text);
        // 标题
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 保存按钮
            Button.createWithLabel('保存');
            Button.debugLine("entry/src/main/ets/pages/EditPage.ets(86:9)", "entry");
            // 保存按钮
            Button.type(ButtonType.Normal);
            // 保存按钮
            Button.backgroundColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 保存按钮
            Button.fontColor(Color.White);
            // 保存按钮
            Button.fontSize(14);
            // 保存按钮
            Button.fontWeight(FontWeight.Bold);
            // 保存按钮
            Button.borderRadius(20);
            // 保存按钮
            Button.padding({ left: 16, right: 16 });
            // 保存按钮
            Button.height(36);
            // 保存按钮
            Button.enabled(!this.isSaving);
            // 保存按钮
            Button.onClick(() => {
                this.onSave();
            });
        }, Button);
        // 保存按钮
        Button.pop();
        // 顶部导航栏
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.debugLine("entry/src/main/ets/pages/EditPage.ets(105:7)", "entry");
            Divider.color({ "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Divider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 表单内容
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/EditPage.ets(109:7)", "entry");
            // 表单内容
            Scroll.layoutWeight(1);
            // 表单内容
            Scroll.backgroundColor({ "id": 16777265, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 20 });
            Column.debugLine("entry/src/main/ets/pages/EditPage.ets(110:9)", "entry");
            Column.padding(20);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 标题输入
            TextInput.create({ placeholder: '给今天起个标题吧...', text: this.title });
            TextInput.debugLine("entry/src/main/ets/pages/EditPage.ets(112:11)", "entry");
            // 标题输入
            TextInput.fontSize(20);
            // 标题输入
            TextInput.fontWeight(FontWeight.Bold);
            // 标题输入
            TextInput.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 标题输入
            TextInput.placeholderColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 标题输入
            TextInput.backgroundColor(Color.Transparent);
            // 标题输入
            TextInput.padding(0);
            // 标题输入
            TextInput.border({ width: { bottom: 1 }, color: { "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } });
            // 标题输入
            TextInput.onChange((value: string) => {
                this.title = value;
            });
        }, TextInput);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new 
                    // 心情选择器 (@Link)
                    MoodSelector(this, { selectedMood: this.__mood }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/EditPage.ets", line: 125, col: 11 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            selectedMood: this.mood
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {});
                }
            }, { name: "MoodSelector" });
        }
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new 
                    // 天气选择器 (@Link)
                    WeatherSelector(this, { selectedWeather: this.__weather }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/EditPage.ets", line: 128, col: 11 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            selectedWeather: this.weather
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {});
                }
            }, { name: "WeatherSelector" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 正文输入
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/EditPage.ets(131:11)", "entry");
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('日记内容');
            Text.debugLine("entry/src/main/ets/pages/EditPage.ets(132:13)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.margin({ bottom: 10 });
            Text.alignSelf(ItemAlign.Start);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextArea.create({ placeholder: '记录今天的故事...', text: this.content });
            TextArea.debugLine("entry/src/main/ets/pages/EditPage.ets(138:13)", "entry");
            TextArea.fontSize(16);
            TextArea.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            TextArea.placeholderColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            TextArea.backgroundColor({ "id": 16777278, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            TextArea.borderRadius({ "id": 16777287, "type": 10002, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            TextArea.padding(14);
            TextArea.height(220);
            TextArea.maxLength(5000);
            TextArea.border({ width: 1, color: { "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } });
            TextArea.onChange((value: string) => {
                this.content = value;
            });
        }, TextArea);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 字数统计
            Text.create(`${this.content.length} / 5000`);
            Text.debugLine("entry/src/main/ets/pages/EditPage.ets(153:13)", "entry");
            // 字数统计
            Text.fontSize(12);
            // 字数统计
            Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            // 字数统计
            Text.alignSelf(ItemAlign.End);
            // 字数统计
            Text.margin({ top: 4 });
        }, Text);
        // 字数统计
        Text.pop();
        // 正文输入
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 标签输入
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/EditPage.ets(161:11)", "entry");
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('标签');
            Text.debugLine("entry/src/main/ets/pages/EditPage.ets(162:13)", "entry");
            Text.fontSize(14);
            Text.fontColor({ "id": 16777282, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Text.margin({ bottom: 10 });
            Text.alignSelf(ItemAlign.Start);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 标签显示区
            if (this.tags.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Flex.create({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start });
                        Flex.debugLine("entry/src/main/ets/pages/EditPage.ets(170:15)", "entry");
                        Flex.margin({ bottom: 8 });
                    }, Flex);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const tag = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.debugLine("entry/src/main/ets/pages/EditPage.ets(172:19)", "entry");
                                Row.padding({ left: 12, right: 12, top: 6, bottom: 6 });
                                Row.borderRadius(16);
                                Row.backgroundColor({ "id": 16777279, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                                Row.margin({ right: 8, bottom: 8 });
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(tag);
                                Text.debugLine("entry/src/main/ets/pages/EditPage.ets(173:21)", "entry");
                                Text.fontSize(13);
                                Text.fontColor({ "id": 16777272, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(' ×');
                                Text.debugLine("entry/src/main/ets/pages/EditPage.ets(176:21)", "entry");
                                Text.fontSize(14);
                                Text.fontColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
                                Text.onClick(() => {
                                    this.tags.splice(index, 1);
                                });
                            }, Text);
                            Text.pop();
                            Row.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.tags, forEachItemGenFunction, undefined, true, false);
                    }, ForEach);
                    ForEach.pop();
                    Flex.pop();
                });
            }
            // 标签输入行
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 标签输入行
            Row.create({ space: 8 });
            Row.debugLine("entry/src/main/ets/pages/EditPage.ets(193:13)", "entry");
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '添加标签...', text: this.tagInput });
            TextInput.debugLine("entry/src/main/ets/pages/EditPage.ets(194:15)", "entry");
            TextInput.fontSize(14);
            TextInput.fontColor({ "id": 16777281, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            TextInput.placeholderColor({ "id": 16777280, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            TextInput.backgroundColor({ "id": 16777278, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            TextInput.borderRadius(20);
            TextInput.padding({ left: 14, right: 14 });
            TextInput.height(40);
            TextInput.layoutWeight(1);
            TextInput.border({ width: 1, color: { "id": 16777267, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" } });
            TextInput.maxLength(10);
            TextInput.onChange((value: string) => {
                this.tagInput = value;
            });
            TextInput.onSubmit(() => {
                this.addTag();
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('添加');
            Button.debugLine("entry/src/main/ets/pages/EditPage.ets(212:15)", "entry");
            Button.type(ButtonType.Normal);
            Button.backgroundColor({ "id": 16777274, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Button.fontColor({ "id": 16777273, "type": 10001, params: [], "bundleName": "com.example.timenotebook", "moduleName": "entry" });
            Button.fontSize(13);
            Button.borderRadius(20);
            Button.height(40);
            Button.padding({ left: 16, right: 16 });
            Button.onClick(() => {
                this.addTag();
            });
        }, Button);
        Button.pop();
        // 标签输入行
        Row.pop();
        // 标签输入
        Column.pop();
        Column.pop();
        // 表单内容
        Scroll.pop();
        Column.pop();
    }
    /**
     * 添加标签
     */
    addTag(): void {
        const tag = this.tagInput.trim();
        if (tag && this.tags.indexOf(tag) === -1 && this.tags.length < 5) {
            this.tags.push(tag);
            this.tagInput = '';
        }
        else if (this.tags.length >= 5) {
            promptAction.showToast({ message: '最多添加5个标签', duration: 1500 });
        }
        // 如果标签已存在，静默忽略
    }
    /**
     * 保存日记
     */
    async onSave(): Promise<void> {
        // 表单验证
        if (!this.title.trim() || !this.content.trim()) {
            AlertDialog.show({
                title: '提示',
                message: '标题和内容不能为空',
                confirm: {
                    value: '确定',
                    action: () => {
                    }
                }
            });
            return;
        }
        this.isSaving = true;
        try {
            if (this.isEditMode) {
                await this.viewModel.updateEntry(this.entryId, {
                    title: this.title.trim(),
                    content: this.content.trim(),
                    mood: this.mood,
                    weather: this.weather,
                    tags: [...this.tags]
                });
            }
            else {
                await this.viewModel.createEntry({
                    title: this.title.trim(),
                    content: this.content.trim(),
                    mood: this.mood,
                    weather: this.weather,
                    tags: [...this.tags]
                });
            }
            promptAction.showToast({
                message: this.isEditMode ? '修改已保存' : '日记已创建',
                duration: 1500
            });
            router.back();
        }
        catch (err) {
            AlertDialog.show({
                title: '错误',
                message: '保存失败，请重试',
                confirm: {
                    value: '确定',
                    action: () => {
                    }
                }
            });
        }
        finally {
            this.isSaving = false;
        }
    }
    pageTransition() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransition.create();
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionEnter.create({ duration: 350, curve: Curve.EaseOut });
            PageTransitionEnter.slide(SlideEffect.Bottom);
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionExit.create({ duration: 300, curve: Curve.EaseIn });
            PageTransitionExit.slide(SlideEffect.Bottom);
        }, null);
        PageTransition.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "EditPage";
    }
}
registerNamedRoute(() => new EditPage(undefined, {}), "", { bundleName: "com.example.timenotebook", moduleName: "entry", pagePath: "pages/EditPage", pageFullPath: "entry/src/main/ets/pages/EditPage", integratedHsp: "false", moduleType: "followWithHap" });
