/**
 * 闪屏欢迎页
 * 展示应用Logo、名称和副标题
 *
 * 技术演示:
 * - @State 状态管理
 * - animateTo() 入口动画(淡入+缩放)
 * - router.replaceUrl() 页面跳转(不可返回)
 * - aboutToAppear 生命周期
 */
import { router } from '@kit.ArkUI';
import { APP_NAME } from '../utils/Constants';

@Entry
@Component
struct SplashPage {
  @State opacityValue: number = 0;
  @State scaleValue: number = 0.7;
  @State subtitleOpacity: number = 0;
  @State progressValue: number = 0;

  aboutToAppear(): void {
    // 第一阶段动画：Logo渐入+缩放
    animateTo({
      duration: 1000,
      curve: Curve.EaseOut
    }, () => {
      this.opacityValue = 1;
      this.scaleValue = 1;
    });

    // 第二阶段动画：副标题淡入
    setTimeout(() => {
      animateTo({
        duration: 600,
        curve: Curve.EaseOut
      }, () => {
        this.subtitleOpacity = 1;
      });
    }, 400);

    // 显示进度条并自动跳转
    setTimeout(() => {
      animateTo({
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

  build() {
    Stack() {
      // 渐变背景
      Column()
        .width('100%')
        .height('100%')
        .linearGradient({
          direction: GradientDirection.Bottom,
          colors: [
            ['#FFF8F0', 0.0],
            ['#FFE0E5', 0.5],
            ['#FFB3C1', 1.0]
          ]
        })

      // 主内容区域
      Column() {
        // Logo图标
        Text('📔')
          .fontSize(80)
          .opacity(this.opacityValue)
          .scale({ x: this.scaleValue, y: this.scaleValue })
          .margin({ bottom: 24 })

        // 应用名称
        Text(APP_NAME)
          .fontSize(36)
          .fontWeight(FontWeight.Bold)
          .fontColor('#2D3436')
          .opacity(this.opacityValue)
          .scale({ x: this.scaleValue, y: this.scaleValue })
          .margin({ bottom: 12 })

        // 副标题
        Text('记录每一天的美好')
          .fontSize(16)
          .fontColor('#636E72')
          .opacity(this.subtitleOpacity)
          .margin({ bottom: 48 })

        // 加载进度条
        Progress({
          value: this.progressValue,
          total: 100,
          type: ProgressType.Linear
        })
          .width('40%')
          .height(3)
          .color('#FF6B81')
          .backgroundColor('#20FF6B81')
          .opacity(this.subtitleOpacity)
      }
      .width('100%')
      .height('100%')
      .justifyContent(FlexAlign.Center)
      .alignItems(HorizontalAlign.Center)

      // 底部版权信息
      Column() {
        Text('© 2026 移动端应用程序开发 课程项目')
          .fontSize(12)
          .fontColor('#B2BEC3')
          .margin({ bottom: 8 })

        Text('HarmonyOS NEXT · ArkTS · ArkUI')
          .fontSize(12)
          .fontColor('#B2BEC3')
      }
      .width('100%')
      .position({ x: 0, y: '85%' })
      .alignItems(HorizontalAlign.Center)
    }
    .width('100%')
    .height('100%')
  }

  pageTransition() {
    PageTransitionEnter({ duration: 0 })
    PageTransitionExit({ duration: 400, curve: Curve.EaseIn })
      .opacity(0)
  }
}
