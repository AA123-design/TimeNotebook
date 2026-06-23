/**
 * 日期分组头组件
 * 在时间轴列表中用作日期分隔标记
 */
import { getDateGroupLabel, getWeekday } from '../utils/DateUtils';

@Component
export struct DateGroupHeader {
  @Prop timestamp: number = Date.now();
  @Prop entryCount: number = 1;

  build() {
    Row() {
      // 日期文本
      Text(getDateGroupLabel(this.timestamp))
        .fontSize(16)
        .fontWeight(FontWeight.Bold)
        .fontColor($r('app.color.primary_dark'))

      Blank()

      // 星期
      Text(getWeekday(this.timestamp))
        .fontSize(13)
        .fontColor($r('app.color.text_secondary'))

      // 日记数
      Text(`  ${this.entryCount}篇`)
        .fontSize(13)
        .fontColor($r('app.color.text_hint'))
    }
    .width('100%')
    .padding({ left: 20, right: 20, top: 20, bottom: 10 })
    .backgroundColor($r('app.color.background'))
  }
}
