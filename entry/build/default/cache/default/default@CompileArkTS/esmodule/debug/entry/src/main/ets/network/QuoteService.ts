import http from "@ohos:net.http";
import { QuoteModel } from "@bundle:com.example.timenotebook/entry/ets/model/QuoteModel";
import { QUOTE_API_URL, REQUEST_TIMEOUT } from "@bundle:com.example.timenotebook/entry/ets/utils/Constants";
import hilog from "@ohos:hilog";
const TAG = 'QuoteService';
/** 一言API响应结构 */
interface HitokotoResponse {
    hitokoto: string;
    from: string;
    from_who: string;
}
export class QuoteService {
    static async fetchDailyQuote(): Promise<QuoteModel> {
        const httpRequest = http.createHttp();
        try {
            hilog.info(0x0000, TAG, 'Fetching daily quote from API...');
            const response = await httpRequest.request(QUOTE_API_URL, {
                method: http.RequestMethod.GET,
                connectTimeout: REQUEST_TIMEOUT,
                readTimeout: REQUEST_TIMEOUT,
                header: {
                    'Content-Type': 'application/json'
                }
            });
            if (response.responseCode === 200) {
                const resultStr: string = response.result as string;
                hilog.info(0x0000, TAG, 'Quote API response received');
                return parseQuoteResponse(resultStr);
            }
            hilog.warn(0x0000, TAG, 'Quote API returned code: %{public}d', response.responseCode);
            return QuoteModel.createDefault();
        }
        catch (err) {
            hilog.error(0x0000, TAG, 'Failed to fetch quote');
            return QuoteModel.createDefault();
        }
        finally {
            httpRequest.destroy();
            hilog.info(0x0000, TAG, 'HTTP request destroyed');
        }
    }
}
function parseQuoteResponse(jsonStr: string): QuoteModel {
    try {
        const data: HitokotoResponse = JSON.parse(jsonStr) as HitokotoResponse;
        const content: string = data.hitokoto || '每一天都是新的开始，用心去记录。';
        const author: string = data.from || data.from_who || '佚名';
        return new QuoteModel(content, author);
    }
    catch (err) {
        return QuoteModel.createDefault();
    }
}
