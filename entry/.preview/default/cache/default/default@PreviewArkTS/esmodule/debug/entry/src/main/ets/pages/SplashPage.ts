if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SplashPage_Params {
    opacityValue?: number;
    scaleValue?: number;
    subtitleOpacity?: number;
    progressValue?: number;
}
import router from "@ohos:router";
import { APP_NAME } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
class SplashPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__opacityValue = new ObservedPropertySimplePU(0, this, "opacityValue");
        this.__scaleValue = new ObservedPropertySimplePU(0.7, this, "scaleValue");
        this.__subtitleOpacity = new ObservedPropertySimplePU(0, this, "subtitleOpacity");
        this.__progressValue = new ObservedPropertySimplePU(0, this, "progressValue");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SplashPage_Params) {
        if (params.opacityValue !== undefined) {
            this.opacityValue = params.opacityValue;
        }
        if (params.scaleValue !== undefined) {
            this.scaleValue = params.scaleValue;
        }
        if (params.subtitleOpacity !== undefined) {
            this.subtitleOpacity = params.subtitleOpacity;
        }
        if (params.progressValue !== undefined) {
            this.progressValue = params.progressValue;
        }
    }
    updateStateVars(params: SplashPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__opacityValue.purgeDependencyOnElmtId(rmElmtId);
        this.__scaleValue.purgeDependencyOnElmtId(rmElmtId);
        this.__subtitleOpacity.purgeDependencyOnElmtId(rmElmtId);
        this.__progressValue.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__opacityValue.aboutToBeDeleted();
        this.__scaleValue.aboutToBeDeleted();
        this.__subtitleOpacity.aboutToBeDeleted();
        this.__progressValue.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __opacityValue: ObservedPropertySimplePU<number>;
    get opacityValue() {
        return this.__opacityValue.get();
    }
    set opacityValue(newValue: number) {
        this.__opacityValue.set(newValue);
    }
    private __scaleValue: ObservedPropertySimplePU<number>;
    get scaleValue() {
        return this.__scaleValue.get();
    }
    set scaleValue(newValue: number) {
        this.__scaleValue.set(newValue);
    }
    private __subtitleOpacity: ObservedPropertySimplePU<number>;
    get subtitleOpacity() {
        return this.__subtitleOpacity.get();
    }
    set subtitleOpacity(newValue: number) {
        this.__subtitleOpacity.set(newValue);
    }
    private __progressValue: ObservedPropertySimplePU<number>;
    get progressValue() {
        return this.__progressValue.get();
    }
    set progressValue(newValue: number) {
        this.__progressValue.set(newValue);
    }
    aboutToAppear(): void {
        // 第一阶段动画：Logo渐入+缩放
        Context.animateTo({
            duration: 1000,
            curve: Curve.EaseOut
        }, () => {
            this.opacityValue = 1;
            this.scaleValue = 1;
        });
        // 第二阶段动画：副标题淡入
        setTimeout(() => {
            Context.animateTo({
                duration: 600,
                curve: Curve.EaseOut
            }, () => {
                this.subtitleOpacity = 1;
            });
        }, 400);
        // 显示进度条并自动跳转
        setTimeout(() => {
            Context.animateTo({
                duration: 800,
                curve: Curve.Linear
            }, () => {
                this.progressValue = 100;
            });
        }, 800);
        // 2.5秒后跳转到主页
        setTimeout(() => {
            router.replaceUrl({
                url: 'pages/HomePage'
            }).catch((err: Error) => {
                console.error('Failed to navigate to HomePage: ' + err.message);
            });
        }, 2500);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/pages/SplashPage.ets(63:5)", "entry");
            Stack.width('100%');
            Stack.height('100%');
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 渐变背景
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SplashPage.ets(65:7)", "entry");
            // 渐变背景
            Column.width('100%');
            // 渐变背景
            Column.height('100%');
            // 渐变背景
            Column.linearGradient({
                direction: GradientDirection.Bottom,
                colors: [
                    ['#FFF8F0', 0.0],
                    ['#FFE0E5', 0.5],
                    ['#FFB3C1', 1.0]
                ]
            });
        }, Column);
        // 渐变背景
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 主内容区域
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SplashPage.ets(78:7)", "entry");
            // 主内容区域
            Column.width('100%');
            // 主内容区域
            Column.height('100%');
            // 主内容区域
            Column.justifyContent(FlexAlign.Center);
            // 主内容区域
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Logo图标
            Text.create('📔');
            Text.debugLine("entry/src/main/ets/pages/SplashPage.ets(80:9)", "entry");
            // Logo图标
            Text.fontSize(80);
            // Logo图标
            Text.opacity(this.opacityValue);
            // Logo图标
            Text.scale({ x: this.scaleValue, y: this.scaleValue });
            // Logo图标
            Text.margin({ bottom: 24 });
        }, Text);
        // Logo图标
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 应用名称
            Text.create(APP_NAME);
            Text.debugLine("entry/src/main/ets/pages/SplashPage.ets(87:9)", "entry");
            // 应用名称
            Text.fontSize(36);
            // 应用名称
            Text.fontWeight(FontWeight.Bold);
            // 应用名称
            Text.fontColor('#2D3436');
            // 应用名称
            Text.opacity(this.opacityValue);
            // 应用名称
            Text.scale({ x: this.scaleValue, y: this.scaleValue });
            // 应用名称
            Text.margin({ bottom: 12 });
        }, Text);
        // 应用名称
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 副标题
            Text.create('记录每一天的美好');
            Text.debugLine("entry/src/main/ets/pages/SplashPage.ets(96:9)", "entry");
            // 副标题
            Text.fontSize(16);
            // 副标题
            Text.fontColor('#636E72');
            // 副标题
            Text.opacity(this.subtitleOpacity);
            // 副标题
            Text.margin({ bottom: 48 });
        }, Text);
        // 副标题
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 加载进度条
            Progress.create({
                value: this.progressValue,
                total: 100,
                type: ProgressType.Linear
            });
            Progress.debugLine("entry/src/main/ets/pages/SplashPage.ets(103:9)", "entry");
            // 加载进度条
            Progress.width('40%');
            // 加载进度条
            Progress.height(3);
            // 加载进度条
            Progress.color('#FF6B81');
            // 加载进度条
            Progress.backgroundColor('#20FF6B81');
            // 加载进度条
            Progress.opacity(this.subtitleOpacity);
        }, Progress);
        // 主内容区域
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 底部版权信息
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SplashPage.ets(120:7)", "entry");
            // 底部版权信息
            Column.width('100%');
            // 底部版权信息
            Column.position({ x: 0, y: '85%' });
            // 底部版权信息
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('© 2026 移动端应用程序开发 课程项目');
            Text.debugLine("entry/src/main/ets/pages/SplashPage.ets(121:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#B2BEC3');
            Text.margin({ bottom: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('HarmonyOS NEXT · ArkTS · ArkUI');
            Text.debugLine("entry/src/main/ets/pages/SplashPage.ets(126:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#B2BEC3');
        }, Text);
        Text.pop();
        // 底部版权信息
        Column.pop();
        Stack.pop();
    }
    pageTransition() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransition.create();
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionEnter.create({ duration: 0 });
        }, null);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            PageTransitionExit.create({ duration: 400, curve: Curve.EaseIn });
            PageTransitionExit.opacity(0);
        }, null);
        PageTransition.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "SplashPage";
    }
}
registerNamedRoute(() => new SplashPage(undefined, {}), "", { bundleName: "com.example.timenotebook", moduleName: "entry", pagePath: "pages/SplashPage", pageFullPath: "entry/src/main/ets/pages/SplashPage", integratedHsp: "false", moduleType: "followWithHap" });
