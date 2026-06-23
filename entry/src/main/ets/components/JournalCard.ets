/**
 * 日记卡片组件
 * 在主页时间轴列表中展示日记预览
 * 使用 @Prop 接收父组件传递的日记数据
 */
import { JournalEntry } from '../model/JournalEntry';

@Component
export struct JournalCard {
  @Prop entry: JournalEntry;
  onCardClick: () => void = () => {};

  build() {
    Column() {
      // 心情 + 内容区
      Row() {
        // 左侧：心情emoji
        Column() {
          Text(this.entry.mood)
            .fontSize(36)
            .padding(8)
            .borderRadius(12)
            .backgroundColor($r('app.color.mood_selected_bg'))
        }
        .margin({ right: 14 })

        // 右侧：内容信息
        Column() {
          // 第一行：标题
          Text(this.entry.title)
            .fontSize(17)
            .fontWeight(FontWeight.Bold)
            .fontColor($r('app.color.text_primary'))
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
            .margin({ bottom: 6 })

          // 第二行：内容摘要
          Text(this.entry.getSummary(60))
            .fontSize(14)
            .fontColor($r('app.color.text_secondary'))
            .maxLines(2)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
            .lineHeight(20)
            .margin({ bottom: 10 })

          // 第三行：时间和标签
          Row() {
            // 天气emoji
            Text(this.entry.weather)
              .fontSize(14)
              .margin({ right: 8 })

            // 时间
            Text(this.entry.getTimeString())
              .fontSize(12)
              .fontColor($r('app.color.text_hint'))
              .margin({ right: 12 })

            // 标签（最多显示2个）
            if (this.entry.tags.length > 0) {
              ForEach(this.entry.tags.slice(0, 2), (tag: string) => {
                Text(tag)
                  .fontSize(10)
                  .fontColor($r('app.color.primary'))
                  .padding({ left: 8, right: 8, top: 2, bottom: 2 })
                  .borderRadius(10)
                  .backgroundColor($r('app.color.tag_background'))
                  .margin({ right: 4 })
              })
            }

            // 更多标签提示
            if (this.entry.tags.length > 2) {
              Text(`+${this.entry.tags.length - 2}`)
                .fontSize(10)
                .fontColor($r('app.color.text_hint'))
            }
          }
        }
        .layoutWeight(1)
        .alignItems(HorizontalAlign.Start)
      }
      .width('100%')
      .padding(16)
      .alignItems(VerticalAlign.Top)
    }
    .width('100%')
    .borderRadius($r('app.float.border_radius_md'))
    .backgroundColor($r('app.color.card_background'))
    .shadow({
      radius: 4,
      color: '#10000000',
      offsetX: 0,
      offsetY: 2
    })
    .margin({ left: 16, right: 16, top: 4, bottom: 4 })
    .onClick(() => {
      this.onCardClick();
    })
  }
}
