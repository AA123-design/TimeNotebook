/**
 * 加载指示器组件
 */
@Component
export struct LoadingSpinner {
  @Prop loadingText: string = '加载中...';
  @Prop size: number = 24;

  build() {
    Column() {
      LoadingProgress()
        .width(this.size)
        .height(this.size)
        .color($r('app.color.primary'))

      Text(this.loadingText)
        .fontSize(14)
        .fontColor($r('app.color.text_secondary'))
        .margin({ top: 12 })
    }
    .width('100%')
    .height(200)
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
  }
}
