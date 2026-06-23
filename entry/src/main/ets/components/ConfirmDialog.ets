/**
 * 确认对话框组件
 * 用于删除确认等场景
 */
@CustomDialog
export struct ConfirmDialog {
  controller: CustomDialogController;
  title: string = '确认';
  message: string = '确定要执行此操作吗？';
  confirmText: string = '确定';
  cancelText: string = '取消';
  confirmAction: () => void = () => {};
  isDestructive: boolean = false; // 是否为危险操作（红色按钮）

  build() {
    Column() {
      // 标题
      Text(this.title)
        .fontSize(18)
        .fontWeight(FontWeight.Bold)
        .fontColor($r('app.color.text_primary'))
        .margin({ top: 24, bottom: 12 })

      // 内容
      Text(this.message)
        .fontSize(15)
        .fontColor($r('app.color.text_secondary'))
        .textAlign(TextAlign.Center)
        .maxLines(4)
        .padding({ left: 20, right: 20 })
        .margin({ bottom: 24 })

      // 分割线
      Divider()
        .color($r('app.color.divider'))

      // 按钮区
      Row() {
        // 取消按钮
        Button(this.cancelText)
          .type(ButtonType.Normal)
          .backgroundColor(Color.Transparent)
          .fontColor($r('app.color.text_secondary'))
          .fontSize(16)
          .layoutWeight(1)
          .onClick(() => {
            this.controller.close();
          })

        // 分割竖线
        Divider()
          .vertical(true)
          .height(44)
          .color($r('app.color.divider'))

        // 确认按钮
        Button(this.confirmText)
          .type(ButtonType.Normal)
          .backgroundColor(Color.Transparent)
          .fontColor(this.isDestructive ? $r('app.color.error') : $r('app.color.primary'))
          .fontSize(16)
          .fontWeight(FontWeight.Bold)
          .layoutWeight(1)
          .onClick(() => {
            this.confirmAction();
            this.controller.close();
          })
      }
      .width('100%')
      .height(48)
    }
    .width('100%')
    .borderRadius($r('app.float.border_radius_md'))
    .backgroundColor($r('app.color.surface'))
  }
}
