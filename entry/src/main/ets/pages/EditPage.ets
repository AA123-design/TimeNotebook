/**
 * 新建/编辑日记页
 *
 * 技术演示:
 * - @State 表单字段状态管理
 * - @Link 与子组件(MoodSelector, WeatherSelector)双向绑定
 * - @Consume 获取全局ViewModel
 * - router.getParams() 接收路由参数
 * - router.back() 返回上一页
 * - aboutToAppear 生命周期(初始化表单)
 * - 表单验证 + AlertDialog 提示
 * - TextInput + TextArea 组件
 */
import { router } from '@kit.ArkUI';
import { BusinessError } from '@kit.BasicServicesKit';
import { JournalViewModel } from '../viewmodel/JournalViewModel';
import { JournalEntry } from '../model/JournalEntry';
import { MoodSelector } from '../components/MoodSelector';
import { WeatherSelector } from '../components/WeatherSelector';
import { DEFAULT_MOOD, DEFAULT_WEATHER } from '../utils/Constants';
import { promptAction } from '@kit.ArkUI';

/** 编辑页路由参数 */
interface EditParams {
  mode: string;
  entryId: string;
}

@Entry
@Component
struct EditPage {
  @State title: string = '';
  @State content: string = '';
  @State mood: string = DEFAULT_MOOD;
  @State weather: string = DEFAULT_WEATHER;
  @State tags: string[] = [];
  @State tagInput: string = '';
  @State isEditMode: boolean = false;
  @State entryId: string = '';
  @State isSaving: boolean = false;
  private viewModel: JournalViewModel = JournalViewModel.getInstance();

  aboutToAppear(): void {
    const params: EditParams = router.getParams() as EditParams;
    if (params && params.mode === 'edit' && params.entryId) {
      this.isEditMode = true;
      this.entryId = params.entryId;
      this.loadEntryData();
    }
  }

  async loadEntryData(): Promise<void> {
    const entry = await this.viewModel.getEntryById(this.entryId);
    if (entry) {
      this.title = entry.title;
      this.content = entry.content;
      this.mood = entry.mood;
      this.weather = entry.weather;
      this.tags = [...entry.tags];
    }
  }

  build() {
    Column() {
      // 顶部导航栏
      Row() {
        // 取消按钮
        Button('取消')
          .type(ButtonType.Normal)
          .backgroundColor(Color.Transparent)
          .fontColor($r('app.color.text_secondary'))
          .fontSize(16)
          .onClick(() => {
            router.back();
          })

        // 标题
        Text(this.isEditMode ? '编辑日记' : '新建日记')
          .fontSize(18)
          .fontWeight(FontWeight.Bold)
          .fontColor($r('app.color.text_primary'))
          .layoutWeight(1)
          .textAlign(TextAlign.Center)

        // 保存按钮
        Button('保存')
          .type(ButtonType.Normal)
          .backgroundColor($r('app.color.primary'))
          .fontColor(Color.White)
          .fontSize(14)
          .fontWeight(FontWeight.Bold)
          .borderRadius(20)
          .padding({ left: 16, right: 16 })
          .height(36)
          .enabled(!this.isSaving)
          .onClick(() => {
            this.onSave();
          })
      }
      .width('100%')
      .height(56)
      .padding({ left: 16, right: 16 })
      .backgroundColor($r('app.color.surface'))

      Divider()
        .color($r('app.color.divider'))

      // 表单内容
      Scroll() {
        Column({ space: 20 }) {
          // 标题输入
          TextInput({ placeholder: '给今天起个标题吧...', text: this.title })
            .fontSize(20)
            .fontWeight(FontWeight.Bold)
            .fontColor($r('app.color.text_primary'))
            .placeholderColor($r('app.color.text_hint'))
            .backgroundColor(Color.Transparent)
            .padding(0)
            .border({ width: { bottom: 1 }, color: $r('app.color.divider') })
            .onChange((value: string) => {
              this.title = value;
            })

          // 心情选择器 (@Link)
          MoodSelector({ selectedMood: $mood })

          // 天气选择器 (@Link)
          WeatherSelector({ selectedWeather: $weather })

          // 正文输入
          Column() {
            Text('日记内容')
              .fontSize(14)
              .fontColor($r('app.color.text_secondary'))
              .margin({ bottom: 10 })
              .alignSelf(ItemAlign.Start)

            TextArea({ placeholder: '记录今天的故事...', text: this.content })
              .fontSize(16)
              .fontColor($r('app.color.text_primary'))
              .placeholderColor($r('app.color.text_hint'))
              .backgroundColor($r('app.color.surface'))
              .borderRadius($r('app.float.border_radius_sm'))
              .padding(14)
              .height(220)
              .maxLength(5000)
              .border({ width: 1, color: $r('app.color.divider') })
              .onChange((value: string) => {
                this.content = value;
              })

            // 字数统计
            Text(`${this.content.length} / 5000`)
              .fontSize(12)
              .fontColor($r('app.color.text_hint'))
              .alignSelf(ItemAlign.End)
              .margin({ top: 4 })
          }

          // 标签输入
          Column() {
            Text('标签')
              .fontSize(14)
              .fontColor($r('app.color.text_secondary'))
              .margin({ bottom: 10 })
              .alignSelf(ItemAlign.Start)

            // 标签显示区
            if (this.tags.length > 0) {
              Flex({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start }) {
                ForEach(this.tags, (tag: string, index: number) => {
                  Row() {
                    Text(tag)
                      .fontSize(13)
                      .fontColor($r('app.color.primary'))
                    Text(' ×')
                      .fontSize(14)
                      .fontColor($r('app.color.text_hint'))
                      .onClick(() => {
                        this.tags.splice(index, 1);
                      })
                  }
                  .padding({ left: 12, right: 12, top: 6, bottom: 6 })
                  .borderRadius(16)
                  .backgroundColor($r('app.color.tag_background'))
                  .margin({ right: 8, bottom: 8 })
                })
              }
              .margin({ bottom: 8 })
            }

            // 标签输入行
            Row({ space: 8 }) {
              TextInput({ placeholder: '添加标签...', text: this.tagInput })
                .fontSize(14)
                .fontColor($r('app.color.text_primary'))
                .placeholderColor($r('app.color.text_hint'))
                .backgroundColor($r('app.color.surface'))
                .borderRadius(20)
                .padding({ left: 14, right: 14 })
                .height(40)
                .layoutWeight(1)
                .border({ width: 1, color: $r('app.color.divider') })
                .maxLength(10)
                .onChange((value: string) => {
                  this.tagInput = value;
                })
                .onSubmit(() => {
                  this.addTag();
                })

              Button('添加')
                .type(ButtonType.Normal)
                .backgroundColor($r('app.color.primary_light'))
                .fontColor($r('app.color.primary_dark'))
                .fontSize(13)
                .borderRadius(20)
                .height(40)
                .padding({ left: 16, right: 16 })
                .onClick(() => {
                  this.addTag();
                })
            }
          }
        }
        .padding(20)
      }
      .layoutWeight(1)
      .backgroundColor($r('app.color.background'))
    }
    .width('100%')
    .height('100%')
    .backgroundColor($r('app.color.background'))
  }

  /**
   * 添加标签
   */
  addTag(): void {
    const tag = this.tagInput.trim();
    if (tag && this.tags.indexOf(tag) === -1 && this.tags.length < 5) {
      this.tags.push(tag);
      this.tagInput = '';
    } else if (this.tags.length >= 5) {
      promptAction.showToast({ message: '最多添加5个标签', duration: 1500 });
    }
    // 如果标签已存在，静默忽略
  }

  /**
   * 保存日记
   */
  async onSave(): Promise<void> {
    // 表单验证
    if (!this.title.trim() || !this.content.trim()) {
      AlertDialog.show({
        title: '提示',
        message: '标题和内容不能为空',
        confirm: {
          value: '确定',
          action: () => {
          }
        }
      });
      return;
    }

    this.isSaving = true;

    try {
      if (this.isEditMode) {
        await this.viewModel.updateEntry(this.entryId, {
          title: this.title.trim(),
          content: this.content.trim(),
          mood: this.mood,
          weather: this.weather,
          tags: [...this.tags]
        });
      } else {
        await this.viewModel.createEntry({
          title: this.title.trim(),
          content: this.content.trim(),
          mood: this.mood,
          weather: this.weather,
          tags: [...this.tags]
        });
      }

      promptAction.showToast({
        message: this.isEditMode ? '修改已保存' : '日记已创建',
        duration: 1500
      });

      router.back();
    } catch (err) {
      AlertDialog.show({
        title: '错误',
        message: '保存失败，请重试',
        confirm: {
          value: '确定',
          action: () => {
          }
        }
      });
    } finally {
      this.isSaving = false;
    }
  }

  pageTransition() {
    PageTransitionEnter({ duration: 350, curve: Curve.EaseOut })
      .slide(SlideEffect.Bottom)
    PageTransitionExit({ duration: 300, curve: Curve.EaseIn })
      .slide(SlideEffect.Bottom)
  }
}
