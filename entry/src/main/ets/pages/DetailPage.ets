/**
 * 日记详情页
 * 展示单篇日记的完整内容
 *
 * 技术演示:
 * - @State 页面本地状态
 * - @Consume 消费全局ViewModel
 * - router.getParams() 接收路由参数
 * - router.back() / router.pushUrl() 页面导航
 * - onPageShow 生命周期(刷新数据)
 * - AlertDialog 删除确认
 * - Scroll + Column 长内容展示
 */
import { router } from '@kit.ArkUI';
import { JournalViewModel } from '../viewmodel/JournalViewModel';
import { JournalEntry } from '../model/JournalEntry';
import { formatFullDate, formatTime } from '../utils/DateUtils';
import { promptAction } from '@kit.ArkUI';

/** 详情页路由参数 */
interface DetailParams {
  entryId: string;
}

@Entry
@Component
struct DetailPage {
  @State entry: JournalEntry | null = null;
  @State entryId: string = '';

  private viewModel: JournalViewModel = JournalViewModel.getInstance();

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

  build() {
    Column() {
      // 顶部导航栏
      Row() {
        // 返回按钮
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

        Blank()

        // 编辑按钮
        Button() {
          Text('✎')
            .fontSize(20)
            .fontColor($r('app.color.primary'))
        }
        .type(ButtonType.Normal)
        .backgroundColor(Color.Transparent)
        .width(44)
        .height(44)
        .onClick(() => {
          router.pushUrl({
            url: 'pages/EditPage',
            params: {
              mode: 'edit',
              entryId: this.entryId
            }
          });
        })

        // 删除按钮
        Button() {
          Text('🗑')
            .fontSize(20)
            .fontColor($r('app.color.error'))
        }
        .type(ButtonType.Normal)
        .backgroundColor(Color.Transparent)
        .width(44)
        .height(44)
        .onClick(() => {
          this.showDeleteConfirm();
        })
      }
      .width('100%')
      .height(56)
      .padding({ left: 12, right: 12 })
      .backgroundColor($r('app.color.surface'))

      Divider()
        .color($r('app.color.divider'))

      if (this.entry === null) {
        // 加载中或数据为空
        Column() {
          LoadingProgress()
            .width(24)
            .height(24)
            .color($r('app.color.primary'))
            .margin({ top: 100 })
        }
        .width('100%')
        .layoutWeight(1)
      } else {
        // 日记内容
        Scroll() {
          Column() {
            // 日期头部
            Column() {
              Text(formatFullDate(this.entry!.createdAt))
                .fontSize(22)
                .fontWeight(FontWeight.Bold)
                .fontColor($r('app.color.text_primary'))
                .margin({ bottom: 4 })

              Text(formatTime(this.entry!.createdAt))
                .fontSize(14)
                .fontColor($r('app.color.text_secondary'))
            }
            .width('100%')
            .alignItems(HorizontalAlign.Center)
            .padding({ top: 24, bottom: 20 })

            // 心情 + 天气 标签
            Row({ space: 12 }) {
              // 心情标签
              Row() {
                Text(this.entry!.mood)
                  .fontSize(18)
                  .margin({ right: 4 })
                Text(this.getMoodLabel(this.entry!.mood))
                  .fontSize(13)
                  .fontColor($r('app.color.text_secondary'))
              }
              .padding({ left: 12, right: 12, top: 6, bottom: 6 })
              .borderRadius(16)
              .backgroundColor($r('app.color.mood_selected_bg'))

              // 天气标签
              Row() {
                Text(this.entry!.weather)
                  .fontSize(18)
                  .margin({ right: 4 })
                Text(this.getWeatherLabel(this.entry!.weather))
                  .fontSize(13)
                  .fontColor($r('app.color.text_secondary'))
              }
              .padding({ left: 12, right: 12, top: 6, bottom: 6 })
              .borderRadius(16)
              .backgroundColor($r('app.color.weather_selected_bg'))
            }
            .margin({ bottom: 24 })
            .justifyContent(FlexAlign.Center)
            .width('100%')

            // 分割线
            Divider()
              .color($r('app.color.divider'))
              .margin({ left: 20, right: 20, bottom: 20 })
              .width('90%')

            // 标题
            Text(this.entry!.title)
              .fontSize(24)
              .fontWeight(FontWeight.Bold)
              .fontColor($r('app.color.text_primary'))
              .width('100%')
              .padding({ left: 20, right: 20 })
              .margin({ bottom: 16 })

            // 正文
            Text(this.entry!.content)
              .fontSize(16)
              .fontColor($r('app.color.text_primary'))
              .lineHeight(28)
              .width('100%')
              .padding({ left: 20, right: 20 })
              .margin({ bottom: 32 })

            // 标签区
            if (this.entry!.tags.length > 0) {
              Flex({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start }) {
                ForEach(this.entry!.tags, (tag: string) => {
                  Text(`#${tag}`)
                    .fontSize(13)
                    .fontColor($r('app.color.primary'))
                    .padding({ left: 14, right: 14, top: 6, bottom: 6 })
                    .borderRadius(16)
                    .backgroundColor($r('app.color.tag_background'))
                    .margin({ right: 8, bottom: 8 })
                })
              }
              .width('100%')
              .padding({ left: 20, right: 20 })
              .margin({ bottom: 32 })
            }

            // 底部间距
            Blank()
              .height(60)
          }
          .width('100%')
          .alignItems(HorizontalAlign.Start)
        }
        .layoutWeight(1)
        .backgroundColor($r('app.color.background'))
        .scrollBar(BarState.Off)
      }
    }
    .width('100%')
    .height('100%')
    .backgroundColor($r('app.color.background'))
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
    PageTransitionEnter({ type: RouteType.Push, duration: 400 })
      .slide(SlideEffect.Right)
    PageTransitionEnter({ type: RouteType.Pop, duration: 400 })
      .slide(SlideEffect.Left)
    PageTransitionExit({ type: RouteType.Push, duration: 400 })
      .slide(SlideEffect.Left)
    PageTransitionExit({ type: RouteType.Pop, duration: 400 })
      .slide(SlideEffect.Right)
  }
}
