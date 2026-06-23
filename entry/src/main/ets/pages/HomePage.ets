/**
 * 时光轴主页 - 应用核心页面
 *
 * 技术演示:
 * - @State 状态管理 + ForEach 响应式列表
 * - 网络访问 (QuoteService)
 * - router 页面导航
 * - onPageShow 生命周期
 * - 下拉刷新
 * - FAB
 */
import { router } from '@kit.ArkUI';
import { JournalViewModel } from '../viewmodel/JournalViewModel';
import { JournalEntry } from '../model/JournalEntry';
import { QuoteService } from '../network/QuoteService';
import { JournalCard } from '../components/JournalCard';
import { DateGroupHeader } from '../components/DateGroupHeader';
import { EmptyState } from '../components/EmptyState';
import { isSameDay } from '../utils/DateUtils';
import { FAB_SIZE } from '../utils/Constants';

@Entry
@Component
struct HomePage {
  @State journalList: JournalEntry[] = [];
  @State dailyQuote: string = '';
  @State dailyQuoteAuthor: string = '';
  @State isLoading: boolean = true;
  @State isRefreshing: boolean = false;
  @State showQuote: boolean = true;
  private viewModel: JournalViewModel = JournalViewModel.getInstance();

  aboutToAppear(): void {
    this.loadData();
  }

  onPageShow(): void {
    // 每次页面显示时重新加载
    this.loadEntriesOnly();
  }

  async loadData(): Promise<void> {
    this.isLoading = true;
    try {
      await Promise.all([
        this.loadEntriesOnly(),
        this.fetchQuote()
      ]);
    } catch (err) {
      // ignore
    }
    this.isLoading = false;
  }

  async loadEntriesOnly(): Promise<void> {
    try {
      const entries: JournalEntry[] = await this.viewModel.loadAllEntries();
      this.journalList = entries;
    } catch (err) {
      // keep old list on error
    }
  }

  async fetchQuote(): Promise<void> {
    try {
      const quote = await QuoteService.fetchDailyQuote();
      this.dailyQuote = quote.content;
      this.dailyQuoteAuthor = quote.author;
    } catch (err) {
      // use default
    }
  }

  async onRefresh(): Promise<void> {
    this.isRefreshing = true;
    try {
      await Promise.all([
        this.loadEntriesOnly(),
        this.fetchQuote()
      ]);
    } catch (err) {
      // ignore
    }
    this.isRefreshing = false;
  }

  async deleteEntryById(entryId: string): Promise<void> {
    try {
      await this.viewModel.deleteEntry(entryId);
      // remove from local list
      const idx: number = this.journalList.findIndex((e: JournalEntry) => e.id === entryId);
      if (idx >= 0) {
        const newList: JournalEntry[] = [...this.journalList];
        newList.splice(idx, 1);
        this.journalList = newList;
      }
    } catch (err) {
      // ignore
    }
  }

  shouldShowGroupHeader(index: number): boolean {
    if (index === 0) {
      return true;
    }
    if (index >= this.journalList.length) {
      return false;
    }
    const current: JournalEntry = this.journalList[index];
    const prev: JournalEntry = this.journalList[index - 1];
    return !isSameDay(current.createdAt, prev.createdAt);
  }

  countEntriesOnSameDay(startIndex: number): number {
    if (startIndex >= this.journalList.length) {
      return 0;
    }
    let count: number = 0;
    const startTs: number = this.journalList[startIndex].createdAt;
    for (let i: number = startIndex; i < this.journalList.length; i++) {
      if (isSameDay(this.journalList[i].createdAt, startTs)) {
        count++;
      } else {
        break;
      }
    }
    return count;
  }

  build() {
    Stack() {
      Column() {
        // ===== 顶部栏 =====
        Row() {
          Text('📔')
            .fontSize(22)
            .margin({ right: 8 })

          Text('时光手账')
            .fontSize(22)
            .fontWeight(FontWeight.Bold)
            .fontColor($r('app.color.text_primary'))

          Blank()

          if (this.journalList.length > 0) {
            Badge({
              count: this.journalList.length,
              style: { badgeSize: 18, badgeColor: $r('app.color.primary') }
            }) {
              Text('📝')
                .fontSize(20)
            }
            .margin({ right: 12 })
          }

          Button() {
            Text('⚙️')
              .fontSize(20)
          }
          .type(ButtonType.Normal)
          .backgroundColor(Color.Transparent)
          .width(44)
          .height(44)
          .onClick(() => {
            router.pushUrl({ url: 'pages/SettingsPage' });
          })
        }
        .width('100%')
        .height(56)
        .padding({ left: 16, right: 12 })
        .backgroundColor($r('app.color.surface'))

        // ===== 每日一言 =====
        if (this.showQuote && this.dailyQuote.length > 0) {
          Column() {
            Row() {
              Text('💬')
                .fontSize(18)
                .margin({ right: 8 })
              Text('每日一言')
                .fontSize(13)
                .fontWeight(FontWeight.Bold)
                .fontColor($r('app.color.primary'))
              Blank()
              Text('✕')
                .fontSize(14)
                .fontColor($r('app.color.text_hint'))
                .onClick(() => { this.showQuote = false; })
            }
            .width('100%')
            .margin({ bottom: 8 })

            Text(this.dailyQuote)
              .fontSize(15)
              .fontColor($r('app.color.text_primary'))
              .fontStyle(FontStyle.Italic)
              .lineHeight(22)
              .maxLines(3)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
              .margin({ bottom: 6 })

            Text('—— ' + this.dailyQuoteAuthor)
              .fontSize(12)
              .fontColor($r('app.color.text_hint'))
              .alignSelf(ItemAlign.End)
          }
          .width('100%')
          .padding(16)
          .borderRadius($r('app.float.border_radius_md'))
          .backgroundColor($r('app.color.quote_background'))
          .margin({ left: 16, right: 16, top: 12, bottom: 4 })
        }

        // ===== 内容区 =====
        if (this.isLoading) {
          Column() {
            LoadingProgress()
              .width(24)
              .height(24)
              .color($r('app.color.primary'))
              .margin({ top: 100 })
            Text('加载中...')
              .fontSize(14)
              .fontColor($r('app.color.text_secondary'))
              .margin({ top: 12 })
          }
          .width('100%')
          .layoutWeight(1)
        } else if (this.journalList.length === 0) {
          EmptyState()
        } else {
          Refresh({ refreshing: $$this.isRefreshing }) {
            List({ space: 0 }) {
              ForEach(this.journalList, (entry: JournalEntry, index: number) => {
                ListItem() {
                  Column() {
                    if (this.shouldShowGroupHeader(index)) {
                      DateGroupHeader({
                        timestamp: entry.createdAt,
                        entryCount: this.countEntriesOnSameDay(index)
                      })
                    }
                    JournalCard({
                      entry: entry,
                      onCardClick: () => {
                        router.pushUrl({
                          url: 'pages/DetailPage',
                          params: { entryId: entry.id }
                        });
                      }
                    })
                  }
                  .width('100%')
                }
                .swipeAction({
                  end: {
                    builder: () => {
                      this.deleteBuilder(entry.id)
                    },
                    onAction: () => {
                      this.deleteEntryById(entry.id);
                    }
                  }
                })
              }, (entry: JournalEntry) => entry.id)
            }
            .width('100%')
            .layoutWeight(1)
            .scrollBar(BarState.Off)
            .padding({ top: 4, bottom: 80 })
          }
          .onRefreshing(() => {
            this.onRefresh();
          })
          .layoutWeight(1)
        }
      }
      .width('100%')
      .height('100%')
      .backgroundColor($r('app.color.background'))

      // ===== FAB =====
      Button() {
        Text('+')
          .fontSize(28)
          .fontColor(Color.White)
      }
      .width(FAB_SIZE)
      .height(FAB_SIZE)
      .borderRadius(FAB_SIZE / 2)
      .backgroundColor($r('app.color.primary'))
      .shadow({ radius: 8, color: '#40000000', offsetX: 0, offsetY: 4 })
      .position({ x: '85%', y: '85%' })
      .onClick(() => {
        router.pushUrl({
          url: 'pages/EditPage',
          params: { mode: 'create' }
        });
      })
    }
    .width('100%')
    .height('100%')
  }

  @Builder
  deleteBuilder(entryId: string) {
    Column() {
      Text('🗑').fontSize(20)
      Text('删除').fontSize(12).margin({ top: 2 })
    }
    .width(72)
    .height('100%')
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
    .backgroundColor($r('app.color.error'))
    .borderRadius({ topRight: 12, bottomRight: 12 })
  }
}
