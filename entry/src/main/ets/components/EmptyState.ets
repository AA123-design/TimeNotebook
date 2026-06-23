/**
 * 空状态占位组件
 * 当日记列表为空时展示引导提示
 */
@Component
export struct EmptyState {
  @Prop title: string = '还没有日记';
  @Prop hint: string = '点击右下角 + 开始记录吧';
  @Prop iconSize: number = 80;

  build() {
    Column() {
      // 空状态插图（用emoji代替）
      Text('📔')
        .fontSize(this.iconSize)
        .opacity(0.6)
        .margin({ bottom: 16 })

      Text(this.title)
        .fontSize(18)
        .fontWeight(FontWeight.Medium)
        .fontColor($r('app.color.text_primary'))
        .margin({ bottom: 8 })

      Text(this.hint)
        .fontSize(14)
        .fontColor($r('app.color.text_secondary'))
        .textAlign(TextAlign.Center)
        .maxLines(2)
    }
    .width('100%')
    .height(300)
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
    .padding({ left: 32, right: 32 })
  }
}
