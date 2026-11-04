# 約書亞團 2027 台灣屏東短宣

宣道會基蔭堂約書亞團，2027 年 3 月 26 日至 29 日（4 日 3 夜）短宣資訊頁。

網站：https://joshua-2027-taiwan-mission.ymtwill.workers.dev

## 頁面有啲咩

倒數、航班同交通、四日行程、準備清單、禱告、須知、費用、地圖、常見問題，同埋[參加者期望](https://joshua-2027-taiwan-mission.ymtwill.workers.dev/expectations)。航班、住宿仍待確認；團費暫定每人 HKD$6,000，頁面有標明。

期望頁：https://joshua-2027-taiwan-mission.ymtwill.workers.dev/expectations

管理員頁（改公開頁文字，儲存後全隊都見到）：https://joshua-2027-taiwan-mission.ymtwill.workers.dev/admin

密碼只交畀隊長，唔會寫喺呢度。

## 更新

公開頁文字喺管理員頁改就得。如果要改版面或者加功能，先改 `public/` 同 `src/`，然後喺呢個資料夾部署：

```bash
cd "/Users/mingtakyau/Documents/AI Project/joshua-2027-taiwan-mission"
npx wrangler deploy
```

部署完，上面條 Cloudflare 網址就會係最新版本。
