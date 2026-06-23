/**
 * 天气选择器组件
 * 使用 @Link 实现与父组件的双向绑定
 */
import { WEATHER_OPTIONS, WeatherOption } from '../utils/Constants';

@Component
export struct WeatherSelector {
  @Link selectedWeather: string;

  build() {
    Column() {
      Text('今日天气')
        .fontSize(14)
        .fontColor($r('app.color.text_secondary'))
        .margin({ bottom: 10 })
        .alignSelf(ItemAlign.Start)

      Flex({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start }) {
        ForEach(WEATHER_OPTIONS, (option: WeatherOption, index: number) => {
          Column() {
            Text(option.emoji)
              .fontSize(28)
              .scale({ x: this.selectedWeather === option.emoji ? 1.3 : 1.0 })
              .opacity(this.selectedWeather === option.emoji ? 1.0 : 0.5)
              .animation({ duration: 200, curve: Curve.EaseOut })
              .margin({ bottom: 2 })

            Text(option.label)
              .fontSize(10)
              .fontColor(
                this.selectedWeather === option.emoji ?
                $r('app.color.primary') :
                $r('app.color.text_hint')
              )
          }
          .padding({ top: 6, bottom: 6, left: 6, right: 6 })
          .borderRadius(8)
          .margin({ right: 8, bottom: 8 })
          .backgroundColor(
            this.selectedWeather === option.emoji ?
            $r('app.color.weather_selected_bg') :
            Color.Transparent
          )
          .onClick(() => {
            this.selectedWeather = option.emoji;
          })
        })
      }
    }
    .width('100%')
  }
}
