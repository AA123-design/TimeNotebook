/**
 * 设置与关于页
 *
 * 技术演示:
 * - @StorageLink 持久化偏好设置
 * - @Consume 跨层级获取ViewModel
 * - AlertDialog 弹窗确认
 * - Toggle, Slider 组件
 * - router.back() 返回
 */
import { router } from '@kit.ArkUI';
import { JournalViewModel } from '../viewmodel/JournalViewModel';
import { APP_NAME, APP_VERSION, DEV_FRAMEWORK, COURSE_NAME } from '../utils/Constants';
import { promptAction } from '@kit.ArkUI';

@Entry
@Component
struct SettingsPage {
  @StorageLink('darkMode') darkMode: boolean = false;
  @StorageLink('fontSize') fontSize: number = 16;
  @State sortOrder: string = 'newest';
  @State entryCount: number = 0;
  @State showClearDialog: boolean = false;
  private viewModel: JournalViewModel = JournalViewModel.getInstance();

  private clearDialogController: CustomDialogController | null = null;

  aboutToAppear(): void {
    this.loadEntryCount();
  }

  async loadEntryCount(): Promise<void> {
    this.entryCount = await this.viewModel.getEntryCount();
  }

  build() {
    Column() {
      // 顶部导航栏
      Row() {
        Button() {
          Text('←')
            .fontSize(22)
            .fontColor($r('app.color.text_primary'))
        }
        .type(ButtonType.Normal)
        .backgroundColor(Color.Transparent)
        .width(44)
        .height(44)
        .onClick(() => {
          router.back();
        })

        Text('设置与关于')
          .fontSize(20)
          .fontWeight(FontWeight.Bold)
          .fontColor($r('app.color.text_primary'))
          .layoutWeight(1)
          .textAlign(TextAlign.Center)

        // 占位，保持标题居中
        Blank()
          .width(44)
      }
      .width('100%')
      .height(56)
      .padding({ left: 12, right: 12 })
      .backgroundColor($r('app.color.surface'))

      Divider()
        .color($r('app.color.divider'))

      // 内容区域
      Scroll() {
        Column() {
          // === 用户偏好 ===
          this.sectionHeader('用户偏好')

          // 深色模式开关
          this.settingItemWithToggle('深色模式', '切换深色/浅色外观', this.darkMode, (value: boolean) => {
            this.darkMode = value;
          })

          // 字体大小
          Column() {
            Row() {
              Column() {
                Text('默认字体大小')
                  .fontSize(16)
                  .fontColor($r('app.color.text_primary'))
                Text(`${this.fontSize.toFixed(0)}sp`)
                  .fontSize(12)
                  .fontColor($r('app.color.text_secondary'))
              }
              .alignItems(HorizontalAlign.Start)

              Blank()

              Slider({
                value: this.fontSize,
                min: 12,
                max: 24,
                step: 1,
                style: SliderStyle.OutSet
              })
                .width('40%')
                .trackColor($r('app.color.primary_light'))
                .selectedColor($r('app.color.primary'))
                .onChange((value: number) => {
                  this.fontSize = value;
                })
            }
            .width('100%')
            .padding(16)
          }

          // 排序方式
          Row() {
            Text('排序方式')
              .fontSize(16)
              .fontColor($r('app.color.text_primary'))

            Blank()

            Row() {
              Text(this.sortOrder === 'newest' ? '最新在前' : '最早在前')
                .fontSize(14)
                .fontColor($r('app.color.primary'))
                .margin({ right: 4 })

              Text('›')
                .fontSize(18)
                .fontColor($r('app.color.text_hint'))
            }
            .onClick(() => {
              this.sortOrder = this.sortOrder === 'newest' ? 'oldest' : 'newest';
              AppStorage.setOrCreate('sortOrder', this.sortOrder);
              promptAction.showToast({
                message: this.sortOrder === 'newest' ? '已切换为最新在前' : '已切换为最早在前',
                duration: 1500
              });
            })
          }
          .width('100%')
          .padding(16)
          .border({ width: { bottom: 0.5 }, color: $r('app.color.divider') })

          // === 数据管理 ===
          this.sectionHeader('数据管理')

          // 日记统计
          Row() {
            Text('日记总数')
              .fontSize(16)
              .fontColor($r('app.color.text_primary'))

            Blank()

            Text(`${this.entryCount} 篇`)
              .fontSize(14)
              .fontColor($r('app.color.primary'))
          }
          .width('100%')
          .padding(16)
          .border({ width: { bottom: 0.5 }, color: $r('app.color.divider') })

          // 清空所有日记
          Row() {
            Text('清空所有日记')
              .fontSize(16)
              .fontColor($r('app.color.error'))

            Blank()

            Text('›')
              .fontSize(18)
              .fontColor($r('app.color.text_hint'))
          }
          .width('100%')
          .padding(16)
          .border({ width: { bottom: 0.5 }, color: $r('app.color.divider') })
          .onClick(() => {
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
          })

          // === 关于 ===
          this.sectionHeader('关于')

          this.aboutItem('应用名称', APP_NAME)
          this.aboutItem('应用版本', APP_VERSION)
          this.aboutItem('开发框架', DEV_FRAMEWORK)
          this.aboutItem('课程项目', COURSE_NAME)

          // 底部Logo
          Column() {
            Text('📔')
              .fontSize(40)
              .opacity(0.5)
              .margin({ bottom: 8, top: 32 })

            Text(`${APP_NAME} v${APP_VERSION}`)
              .fontSize(13)
              .fontColor($r('app.color.text_hint'))
              .margin({ bottom: 4 })

            Text('© 2026 移动端应用程序开发 课程项目')
              .fontSize(12)
              .fontColor($r('app.color.text_hint'))
          }
          .width('100%')
          .alignItems(HorizontalAlign.Center)
          .margin({ top: 20, bottom: 40 })
        }
      }
      .layoutWeight(1)
      .backgroundColor($r('app.color.background'))
    }
    .width('100%')
    .height('100%')
    .backgroundColor($r('app.color.background'))
  }

  @Builder
  sectionHeader(title: string) {
    Text(title)
      .fontSize(13)
      .fontWeight(FontWeight.Bold)
      .fontColor($r('app.color.text_secondary'))
      .padding({ left: 16, right: 16, top: 20, bottom: 8 })
      .width('100%')
      .backgroundColor($r('app.color.background'))
  }

  @Builder
  settingItemWithToggle(title: string, subtitle: string, value: boolean, onChange: (value: boolean) => void) {
    Row() {
      Column() {
        Text(title)
          .fontSize(16)
          .fontColor($r('app.color.text_primary'))
        Text(subtitle)
          .fontSize(12)
          .fontColor($r('app.color.text_secondary'))
          .margin({ top: 2 })
      }
      .alignItems(HorizontalAlign.Start)

      Blank()

      Toggle({ type: ToggleType.Switch, isOn: value })
        .selectedColor($r('app.color.primary'))
        .onChange((isOn: boolean) => {
          onChange(isOn);
        })
    }
    .width('100%')
    .padding(16)
    .border({ width: { bottom: 0.5 }, color: $r('app.color.divider') })
  }

  @Builder
  aboutItem(label: string, value: string) {
    Row() {
      Text(label)
        .fontSize(14)
        .fontColor($r('app.color.text_secondary'))

      Blank()

      Text(value)
        .fontSize(14)
        .fontColor($r('app.color.text_primary'))
    }
    .width('100%')
    .padding(16)
    .border({ width: { bottom: 0.5 }, color: $r('app.color.divider') })
  }

  pageTransition() {
    PageTransitionEnter({ type: RouteType.Push, duration: 300 })
      .slide(SlideEffect.Right)
    PageTransitionExit({ type: RouteType.Pop, duration: 300 })
      .slide(SlideEffect.Right)
  }
}
