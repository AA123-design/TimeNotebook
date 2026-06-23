import type AbilityConstant from "@ohos:app.ability.AbilityConstant";
import UIAbility from "@ohos:app.ability.UIAbility";
import type Want from "@ohos:app.ability.Want";
import type window from "@ohos:window";
import hilog from "@ohos:hilog";
import { DatabaseHelper } from "@bundle:com.example.timenotebook/entry/ets/database/DatabaseHelper";
const TAG = 'EntryAbility';
export default class EntryAbility extends UIAbility {
    onCreate(want: Want, launchParam: AbilityConstant.LaunchParam): void {
        hilog.info(0x0000, TAG, 'Application onCreate');
        AppStorage.setOrCreate<boolean>('darkMode', false);
        AppStorage.setOrCreate<number>('fontSize', 16);
        AppStorage.setOrCreate<string>('sortOrder', 'newest');
    }
    async onWindowStageCreate(windowStage: window.WindowStage): Promise<void> {
        hilog.info(0x0000, TAG, 'onWindowStageCreate');
        try {
            await DatabaseHelper.getInstance().initialize(this.context);
            hilog.info(0x0000, TAG, 'Database initialized successfully');
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Database initialization failed');
        }
        windowStage.loadContent('pages/SplashPage', (err) => {
            if (err.code) {
                hilog.error(0x0000, TAG, 'Failed to load the content. Cause: %{public}s', JSON.stringify(err) ?? '');
                return;
            }
            hilog.info(0x0000, TAG, 'Succeeded in loading SplashPage');
        });
        windowStage.getMainWindow().then((windowClass: window.Window) => {
            windowClass.setWindowBackgroundColor('#FFF8F0');
        });
    }
    onForeground(): void {
        hilog.info(0x0000, TAG, 'Application onForeground');
    }
    onBackground(): void {
        hilog.info(0x0000, TAG, 'Application onBackground');
    }
    onWindowStageDestroy(): void {
        hilog.info(0x0000, TAG, 'onWindowStageDestroy');
    }
    onDestroy(): void {
        hilog.info(0x0000, TAG, 'Application onDestroy');
    }
}
