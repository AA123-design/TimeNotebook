/**
 * 心情选择器组件
 * 使用 @Link 实现与父组件的双向绑定
 * 点击emoji带有缩放动画反馈
 */
import { MOOD_OPTIONS, MoodOption } from '../utils/Constants';

@Component
export struct MoodSelector {
  @Link selectedMood: string;

  build() {
    Column() {
      Text('今日心情')
        .fontSize(14)
        .fontColor($r('app.color.text_secondary'))
        .margin({ bottom: 10 })
        .alignSelf(ItemAlign.Start)

      Flex({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start }) {
        ForEach(MOOD_OPTIONS, (option: MoodOption, index: number) => {
          Column() {
            Text(option.emoji)
              .fontSize(28)
              .scale({ x: this.selectedMood === option.emoji ? 1.3 : 1.0 })
              .opacity(this.selectedMood === option.emoji ? 1.0 : 0.5)
              .animation({ duration: 200, curve: Curve.EaseOut })
              .margin({ bottom: 2 })

            Text(option.label)
              .fontSize(10)
              .fontColor(
                this.selectedMood === option.emoji ?
                $r('app.color.primary') :
                $r('app.color.text_hint')
              )
          }
          .padding({ top: 6, bottom: 6, left: 6, right: 6 })
          .borderRadius(8)
          .margin({ right: 8, bottom: 8 })
          .backgroundColor(
            this.selectedMood === option.emoji ?
            $r('app.color.mood_selected_bg') :
            Color.Transparent
          )
          .onClick(() => {
            this.selectedMood = option.emoji;
          })
        })
      }
    }
    .width('100%')
  }
}
