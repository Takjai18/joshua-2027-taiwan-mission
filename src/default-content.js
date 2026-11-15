export const COLORS = ["pink", "yellow", "blue", "green"];

export const DEFAULT_CONTENT = {
  hero: {
    badge: "3月28日 · 復活節主日",
    title: "約書亞團2027\n台灣屏東短宣之旅",
    dateStart: "2027年3月26日（五）出發",
    dateEnd: "至 3月29日（一）返港",
    summary: "出行 3/26–29 · 預計 16 人",
    leader: "隊長：邱明德（德仔）",
    tags: ["宣道會基蔭堂", "中華福音使命團", "台灣 · 屏東石門"],
    countdownNote: "2027年3月26日 08:00 香港時間起飛（暫定）",
    departAt: "2027-03-26T08:00:00+08:00",
  },
  about: {
    purpose: "讓一眾青少年體驗海外宣教，同時讓他們認識台灣的教會。",
    hope: "參加者能在過程中經歷上主，被主使用，同時能開眼界。",
    verse: "「你當剛強壯膽！不要懼怕，也不要驚惶；因為你無論往哪裡去，耶和華你的神必與你同在。」",
    verseRef: "約書亞記 1:9",
    note: "工場日程由中華福音使命團同當地聯絡人郭牧師最後編排。下面的航班、住宿同每日流程係隊伍籌備方向，確認後會更新這頁。",
  },
  signup: {
    heading: "✍️ 報名參加",
    title: "基蔭青年台灣屏東石門訪宣之旅",
    note: "掃描 QR Code，或按按鈕開啟報名表。",
    button: "✍️ 填寫報名表",
    url: "https://forms.gle/Uxf2gN9dJjGjvZMKA",
    qrSrc: "/signup-form-qr.png",
    qrAlt: "基蔭青年台灣屏東石門訪宣之旅報名表 QR Code",
    qrCaption: "報名表 QR Code",
  },
  transport: {
    outbound: {
      badge: "去程 · 暫定",
      date: "3/26（五）· 出行日",
      departTime: "08:00",
      departPlace: "HKG 香港",
      meta: "HK Express UO130 · 約 08:00–09:00（暫定；以最後機票為準）",
      arriveTime: "09:00",
      arrivePlace: "KHH 高雄小港",
      note: "落地後過關、取行李，兩輛九人車（各 8 人）由高雄小港往石門；每輛 NTD3,500，去程共 NTD7,000。行程表 09:00–12:00 到石門。",
    },
    inbound: {
      badge: "回程 · 暫定",
      date: "3/29（一）",
      departTime: "16:45",
      departPlace: "KHH 高雄小港",
      meta: "國泰 CX433（暫定）",
      arriveTime: "18:20",
      arrivePlace: "HKG 香港",
      note: "行程表 14:00–18:00 前往機場。兩輛九人車（各 8 人）石門 → 高雄小港；每輛 NTD3,500，回程共 NTD7,000。預留報到同安檢。",
    },
    note: "出行 3/26、返港 3/29。來回機場包車合計 NTD14,000（兩輛九人車 × NTD3,500 × 2）。集合同航班出發前在群組公布；機票未出前只係籌備用。",
  },
  itineraryNote: "出行 3/26–29。粉紅點係這日的重心。時間仍可因工場／郭牧師安排改動。",
  days: [
    {
      tab: "3/26（五）出行",
      color: "pink",
      title: "3/26 抵達石門",
      items: [
        { tag: "08:00–09:00", tagColor: "blue", tag2: "", tag2Color: "yellow", title: "香港 → 高雄", body: "暫定航班。小港機場出境大堂集合、點名。護照同入台證放在伸手可及的地方。", focus: false },
        { tag: "09:00–12:00", tagColor: "yellow", tag2: "", tag2Color: "yellow", title: "往石門", body: "兩輛九人車（各 8 人）高雄小港 → 石門部落・石門古長老民宿。車上可以小休。", focus: false },
        { tag: "12:00–13:00", tagColor: "green", tag2: "", tag2Color: "yellow", title: "午餐", body: "抵達後用膳；地點跟工場安排。", focus: false },
        { tag: "13:00–14:00", tagColor: "blue", tag2: "", tag2Color: "yellow", title: "小休", body: "放低行李、稍作休息。", focus: false },
        { tag: "重心", tagColor: "pink", tag2: "14:00–15:00", tag2Color: "green", title: "Briefing", body: "短宣隊 Briefing：這幾日點行、安全同工場注意事項。聯絡人：郭牧師。", focus: true },
        { tag: "15:00–21:00", tagColor: "yellow", tag2: "", tag2Color: "yellow", title: "待定", body: "由工場／郭牧師安排。確認後會更新這頁。", focus: false },
      ],
    },
    {
      tab: "3/27（六）",
      color: "yellow",
      title: "3/27 兒童日營",
      items: [
        { tag: "重心", tagColor: "pink", tag2: "09:00–15:00", tag2Color: "green", title: "兒童日營", body: "敬拜、聖經、手機、遊戲；包 Lunch。預計約 10–20 名兒童。集訓會討論日營內容。", focus: true },
        { tag: "15:00–18:00", tagColor: "blue", tag2: "", tag2Color: "yellow", title: "預留／空檔", body: "休息或跟工場安排。", focus: false },
        { tag: "18:00–21:00", tagColor: "yellow", tag2: "", tag2Color: "yellow", title: "待定", body: "由工場／郭牧師安排。確認後會更新這頁。", focus: false },
      ],
    },
    {
      tab: "3/28（日）復活",
      color: "blue",
      title: "3/28 復活節主日",
      items: [
        { tag: "重心", tagColor: "pink", tag2: "09:00–11:00", tag2Color: "yellow", title: "崇拜（獻詩兩首）", body: "石門教會主日崇拜。這日是復活節。預備獻詩兩首，認識在地的弟兄姊妹。", focus: true },
        { tag: "11:00–13:00", tagColor: "green", tag2: "", tag2Color: "yellow", title: "午餐", body: "與教會飯桌相交。食飯的時候，往往是最真實的認識。", focus: false },
        { tag: "13:00–18:00", tagColor: "yellow", tag2: "", tag2Color: "yellow", title: "待定 · 排灣族文化", body: "由長老決定；體驗排灣族文化。細節確認後會更新這頁。", focus: false },
        { tag: "18:00–21:00", tagColor: "blue", tag2: "", tag2Color: "yellow", title: "待定", body: "由工場／郭牧師安排。確認後會更新這頁。", focus: false },
      ],
    },
    {
      tab: "3/29（一）",
      color: "green",
      title: "3/29 賦歸",
      items: [
        { tag: "午前", tagColor: "green", tag2: "", tag2Color: "yellow", title: "退房、收拾", body: "古長老報價退房日 3/29。行李要托運，液體同重量自己看清楚。伴手禮建議改為奉獻（不必強買禮品）。", focus: false },
        { tag: "要準時", tagColor: "pink", tag2: "14:00–18:00", tag2Color: "yellow", title: "前往機場", body: "石門古長老民宿 → 高雄小港機場；兩輛九人車（各 8 人）。車程約兩個多小時，再加上報到。暫定回程航班約 16:45。", focus: true },
        { tag: "回程航班", tagColor: "blue", tag2: "", tag2Color: "yellow", title: "飛返香港", body: "暫定國泰 CX433；預計傍晚抵港。以最後機票為準。回家之後，把這次看見的跟身邊的人說。", focus: false },
      ],
    },
  ],
  stay: {
    status: "已暫定・12人報價",
    name: "石門部落・石門古長老民宿",
    body: "地址：屏東縣牡丹鄉石門村石門路129號。電話：08-8831076／0933384904。報價客戶行：香港羅牧師（復活節短宣）。報價入住 2027-03-26、退房 03-29（4日3夜）。古長老 12 人報價／暫定：每晚合計 NTD9,600 × 3 = NTD28,800（報價入住 3/26–29）。房型參考：單人小房 900×2、單人 1000×2、一大一小床 1300×1、兩大床 1500×3。為湊預計 16 人，另加 1 間 4 人房參考（紅瓦價：NTD1,500／晚 × 3 ≈ NTD4,500；2 人房 NTD1,000／晚只供參考）。住宿合計粗算約 NTD33,300（古長老 12 + 一間 4 人房）——暫定／待確認訂邊間。",
    direction: "位於石門部落，方便往來石門教會同工場活動。民宿暫時不需訂金。紅瓦價只作加房參考（非已訂主住宿）：4人房(2床) NTD1,500／晚、2人房(1床) NTD1,000／晚。主住宿仍以古長老為準；加房訂邊間待確認。",
  },
  todos: {
    docs: [
      { id: "passport", label: "護照有效期 ≥6 個月（涵蓋全程）" },
      { id: "permit", label: "出發前約一個月網上辦入台證（勿落地簽）" },
      { id: "insurance", label: "旅遊保險須含無限「24小時緊急支援服務」" },
      { id: "copies", label: "證件／機票／保單各影印兩份（隊長＋教會）" },
      { id: "form", label: "2027年1月26日前交齊隊員資料表" },
      { id: "reading", label: "集訓前讀《鼓動普天下》《無心插柳》（中福團或基道）" },
      { id: "adminfee", label: "集訓當日交行政費 HKD$400（劃線支票／匯豐）" },
      { id: "training", label: "出席短宣集訓至少 3 次（含兒童日營討論；日期／地點待定）" },
      { id: "intent", label: "建議交意向書、健康狀況、緊急聯絡人給隊長" },
      { id: "consent", label: "15–17 歲：家長書面同意" },
      { id: "testimony", label: "準備一個短見證，三分鐘內講完" },
      { id: "songs", label: "預備崇拜獻詩兩首（3/28）" },
      { id: "offering", label: "伴手禮建議改為奉獻（不必強買禮品）" },
    ],
    bags: [
      { id: "medicine", label: "常用藥放在原裝盒，隨手提行李" },
      { id: "sun", label: "防曬、帽、水樽、可濕的鞋" },
      { id: "plug", label: "轉接插頭。台灣是 110V、扁腳" },
      { id: "cash", label: "新台幣現金、行動電源" },
      { id: "bible", label: "聖經、筆記、《鼓動普天下》《無心插柳》" },
      { id: "luggage", label: "行李建議 ≤26 吋；托運跟航司規定" },
      { id: "nomeat", label: "勿帶含肉類食品入境台灣" },
    ],
  },
  milestones: [
    { tag: "已完成", color: "green", title: "2026年10月7日 · 申請已交", body: "宣道會基蔭堂向中華福音使命團申請這次台灣短宣。教牧是麥志江牧師，領隊是邱明德。", focus: true },
    { tag: "2027年1月26日前", color: "yellow", title: "交齊隊員資料表", body: "約出發前兩個月為限。資料交齊，工場才編得到日程。建議同時交意向書、健康狀況同緊急聯絡人。", focus: false },
    { tag: "集訓前", color: "yellow", title: "購讀指定書", body: "《鼓動普天下》HK$45、《無心插柳》HK$65；可向中福團或基道購買，集訓前讀完。", focus: false },
    { tag: "至少 3 次", color: "blue", title: "短宣集訓（必須）", body: "集訓至少 3 次，內容包括兒童日營討論。日期／地點待定。當日繳行政費 HKD$400／人（劃線支票「中華福音使命團」或匯豐 014-014625-001，備註組別＋「短宣行政費」）。", focus: true },
    { tag: "出發前約一個月", color: "yellow", title: "網上辦入台證", body: "建議網上辦理，避免落地簽證。護照有效期須 ≥6 個月。", focus: false },
    { tag: "2027年3月26日", color: "pink", title: "由香港出發", body: "出行 3/26–29。工場聯絡人：郭牧師。3月28日是復活節主日；3/27 兒童日營。", focus: true },
  ],
  prayers: [
    { tag: "隊員的心", color: "pink", text: "求主預備這預計 16 人的隊伍，敢於被使用，也肯被在地的弟兄姊妹教導。" },
    { tag: "工場安排", color: "yellow", text: "為中華福音使命團、石門教會同聯絡人郭牧師禱告。住宿、交通、聚會對象，都在上帝手裡。" },
    { tag: "兒童日營", color: "green", text: "為 3/27 兒童日營（約 10–20 名兒童）禱告：敬拜、聖經、遊戲都能叫孩子遇見主。" },
    { tag: "復活節主日", color: "blue", text: "3月28日一齊敬拜的時候，求主讓兩邊的教會都遇見復活的主，而不只是完成一個行程。" },
    { tag: "身體與安全", color: "green", text: "飛行、長途車、工場服事、飲食。求主保守沒有人掉隊，也沒有人硬撐。" },
    { tag: "回來之後", color: "pink", text: "求主讓這次看見的，變成回到基蔭堂之後仍然在意的人。" },
  ],
  notes: [
    { title: "證件", body: "香港居民去台灣要辦入台證，不是只帶回鄉證或身份證。建議出發前約一個月網上辦理，避免落地簽證。香港出生、停留不多於 30 日，多數可以辦免費網簽；不是香港出生，或第一次去台灣，可能要走雲端申請，要預早數星期。自己到內政部移民署網站按最新規定辦理，並存好證明。", linkLabel: "移民署", linkUrl: "https://www.immigration.gov.tw/" },
    { title: "保險", body: "使命團要求旅遊保險必須包括無限「24小時緊急支援服務」。出發前把保單資料交一份給隊長；證件、機票、保單各影印兩份，隊長同教會各存一份，應急用。", linkLabel: "", linkUrl: "" },
    { title: "短宣集訓", body: "集訓至少 3 次（必須），內容包括兒童日營討論；日期同地點待定。集訓前須閱讀《鼓動普天下》（HK$45）同《無心插柳》（HK$65），可向中福團或基道購買。集訓當日繳交行政費每人 HKD$400：劃線支票抬頭「中華福音使命團」，或匯入匯豐 014-014625-001，備註組別名稱同「短宣行政費」。", linkLabel: "", linkUrl: "" },
    { title: "工場聯絡", body: "工場聯絡人：郭牧師。日程細節（待定時段、排灣族文化體驗等）跟郭牧師／長老最後通知。", linkLabel: "", linkUrl: "" },
    { title: "住宿訂金", body: "石門古長老民宿暫時不需訂金；加房／邊間仍待確認。報價入住 3/26–29。", linkLabel: "", linkUrl: "" },
    { title: "伴手禮", body: "伴手禮建議改為奉獻，不必強買禮品。個人零用自理。", linkLabel: "", linkUrl: "" },
    { title: "隊員資料", body: "約出發前兩個月（約 2027 年 1 月 26 日前）交齊隊員資料表，工場才編得到日程。建議同時交意向書、健康狀況同緊急聯絡人。15 至 17 歲要有家長書面同意。", linkLabel: "", linkUrl: "" },
    { title: "誰可以去", body: "這次預計 16 人；人數仍可跟工場安排微調。使命團的一般規定是 8 至 70 歲，行動自如；8 至 14 歲要有父親或母親同行。", linkLabel: "", linkUrl: "" },
    { title: "天氣同裝備", body: "3 月底屏東石門一帶大致溫暖，日間可以是短袖，早晚加一件薄外套。要備防曬、帽同薄雨衣。工場服事當日穿可以弄污的衣服。行李建議不超過 26 吋，托運跟航司規定。", linkLabel: "", linkUrl: "" },
    { title: "電、錢、上網", body: "台灣電壓 110V，插座是扁腳（A 型）。手機充電器多數 100–240V 都可用，風筒這類大電器先看標籤。夜市同小店多用現金，預先換一些新台幣。上網可以用漫遊或落地再買卡，出發前在群組講定。", linkLabel: "", linkUrl: "" },
    { title: "入境禁忌", body: "勿帶含肉類的食品入境台灣。個人貴重物品自己看管。有不適要即時跟隊長說，不要自己硬撐。在工場跟負責人指示生活同工作。", linkLabel: "", linkUrl: "" },
  ],
  emergency: {
    leaderLabel: "隊長邱明德（德仔）",
    leaderPhone: "66448374",
    churchLabel: "基蔭堂辦事處",
    churchPhone: "24926502",
    churchDetail: "荃灣新領域廣場 11 樓 1113 室",
    local: "在台灣：報案 110，救護同消防 119。",
  },
  budgetIntro: "團費暫定每人 HKD$6,000（成團預計 16 人；15 人付費攤 16 人份）。住宿粗算約 NTD33,300（古長老 12 人報價 NTD28,800 + 一間 4 人房約 NTD4,500）——暫定／待確認訂邊間。以下為參考明細。",
  budget: [
    { name: "團費（每人；預計 16 人，15 人付費攤 16 人份）", tag: "HKD$6,000 暫定", color: "green" },
    { name: "來回機票 HKG ↔ KHH（約 HKD$2,500）", tag: "參考", color: "yellow" },
    { name: "行政費＋指定書（約 HKD$510）", tag: "參考", color: "yellow" },
    { name: "住宿粗算約 NTD33,300（古長老28,800＋4人房≈4,500）", tag: "暫定／待確認", color: "yellow" },
    { name: "膳食約 4 日（約 HKD$765）", tag: "參考", color: "yellow" },
    { name: "機場包車來回（兩輛九人車；NTD14,000）", tag: "參考", color: "yellow" },
    { name: "旅遊保險", tag: "另計／自費", color: "blue" },
    { name: "入台證（如適用）", tag: "自費", color: "blue" },
    { name: "個人零用、奉獻（代伴手禮）、教材／雜費", tag: "自費", color: "blue" },
  ],
  budgetFoot: "住宿：古長老 NTD28,800（12 人報價／暫定）＋加房約 NTD4,500 ≈ NTD33,300——暫定／待確認訂邊間；暫時不需訂金。機場包車來回 NTD14,000。伴手禮建議改為奉獻。匯率參考 1 NTD≈0.239 HKD。",
  mapIntro: "暫定石門部落・石門古長老民宿。地圖用搜尋連結（未嵌入未核實座標），方便你自己認路。",
  maps: [
    { label: "📍 石門古長老民宿（石門路129號）", url: "https://www.google.com/maps/search/?api=1&query=%E5%B1%8F%E6%9D%B1%E7%B8%A3%E7%89%A1%E4%B8%B9%E9%84%89%E7%9F%B3%E9%96%80%E6%9D%91%E7%9F%B3%E9%96%80%E8%B7%AF129%E8%99%9F", color: "yellow" },
    { label: "🗺 OSM 搜尋・石門路129號", url: "https://www.openstreetmap.org/search?query=%E5%B1%8F%E6%9D%B1%E7%B8%A3%E7%89%A1%E4%B8%B9%E9%84%89%E7%9F%B3%E9%96%80%E6%9D%91%E7%9F%B3%E9%96%80%E8%B7%AF129%E8%99%9F", color: "blue" },
    { label: "📍 屏東石門／石門部落", url: "https://www.google.com/maps/search/?api=1&query=%E5%B1%8F%E6%9D%B1%E7%9F%B3%E9%96%80", color: "pink" },
    { label: "✈️ 高雄小港機場", url: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E9%9B%84%E5%9C%8B%E9%9A%9B%E6%A9%9F%E5%A0%B4", color: "green" },
  ],
  mapCaption: "石門部落・古長老民宿（搜尋連結；未嵌入座標）",
  faqs: [
    { q: "住宿在哪？", a: "主住宿暫定石門部落・石門古長老民宿（牡丹鄉石門村石門路129號；08-8831076／0933384904）。古長老 12 人報價 NTD28,800／暫定；為 16 人另加 1 間 4 人房參考約 NTD4,500，合計粗算約 NTD33,300——暫定／待確認訂邊間。紅瓦非主住宿。" },
    { q: "航班是不是已經訂了？", a: "未當已訂。頁上的 UO130 同 CX433 是籌備方向，以最後機票為準。" },
    { q: "要不要參加集訓？", a: "要。集訓至少 3 次（含兒童日營討論），日期同地點待定。集訓前要讀完指定書，當日交行政費 HKD$400。" },
    { q: "指定書去邊度買？", a: "《鼓動普天下》HK$45、《無心插柳》HK$65，可向中福團或基道購買，集訓前讀完。" },
    { q: "行政費點交？", a: "每人 HKD$400，集訓當日交。劃線支票抬頭「中華福音使命團」，或匯入匯豐 014-014625-001，備註組別名稱同「短宣行政費」。" },
    { q: "團費多少？", a: "暫定每人 HKD$6,000（成團預計 16 人；15 人付費攤 16 人份）。住宿粗算約 NTD33,300（暫定／待確認訂邊間）。明細見「費用」一頁。" },
    { q: "餐費怎樣算？", a: "團費參考已含約四日膳食預算；愛宴同部分團隊用餐跟行程，其餘自理。石門一帶在地小食視工場安排，自己帶少量現金。" },
    { q: "我未滿 18 歲，可以去嗎？", a: "可以先問隊長。15 至 17 歲要家長書面同意。8 至 14 歲按使命團規定要有父或母同行。這次隊伍以青少年為主。" },
    { q: "工場聯絡人是誰？", a: "郭牧師。隊長德仔 6644 8374。不要把問題只留在心裡直到機場。" },
    { q: "要不要買伴手禮？", a: "建議改為奉獻，不必強買禮品。" },
    { q: "民宿要訂金嗎？", a: "暫時不需訂金。加房／邊間仍待確認。" },
  ],
  footer: {
    line1: "宣道會基蔭堂約書亞團 · 2027 台灣屏東短宣",
    leaderLabel: "隊長邱明德",
    leaderPhone: "66448374",
    line3: "與中華福音使命團同行。日程以工場最後通知為準。",
  },
};

function clip(value, max, newlines) {
  if (typeof value !== "string") return "";
  let text = value.replace(/[<>]/g, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  if (newlines) text = text.replace(/\r\n/g, "\n").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
  else text = text.replace(/\s+/g, " ");
  return text.trim().slice(0, max);
}

function color(value) {
  return COLORS.includes(value) ? value : "blue";
}

function httpsUrl(value) {
  if (typeof value !== "string" || value.trim() === "") return "";
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:") return "";
    return url.toString().slice(0, 500);
  } catch {
    return "";
  }
}

function phone(value) {
  const digits = String(value || "").replace(/\D/g, "").slice(0, 15);
  return digits.length >= 4 ? digits : "";
}

function departAt(value) {
  if (typeof value !== "string") return DEFAULT_CONTENT.hero.departAt;
  const time = Date.parse(value);
  if (Number.isNaN(time)) return DEFAULT_CONTENT.hero.departAt;
  return value.slice(0, 40);
}

function item(value) {
  const source = value && typeof value === "object" ? value : {};
  return {
    tag: clip(source.tag, 40),
    tagColor: color(source.tagColor),
    tag2: clip(source.tag2, 40),
    tag2Color: color(source.tag2Color),
    title: clip(source.title, 80),
    body: clip(source.body, 400),
    focus: source.focus === true,
  };
}

function list(value, max, map) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, max).map(map).filter(Boolean);
}

export function sanitizeContent(input) {
  const source = input && typeof input === "object" ? input : {};
  const hero = source.hero || {};
  const about = source.about || {};
  const transport = source.transport || {};
  const stay = source.stay || {};
  const emergency = source.emergency || {};
  const footer = source.footer || {};
  const todos = source.todos || {};
  const signup = source.signup || {};
  const signupPath = (value, fallback) => {
    const path = typeof value === "string" ? value.trim() : "";
    return /^\/[A-Za-z0-9._-]+$/.test(path) ? path.slice(0, 120) : fallback;
  };
  const flight = (value, fallback) => {
    const row = value && typeof value === "object" ? value : {};
    return {
      badge: clip(row.badge, 40) || fallback.badge,
      date: clip(row.date, 40) || fallback.date,
      departTime: clip(row.departTime, 20) || fallback.departTime,
      departPlace: clip(row.departPlace, 40) || fallback.departPlace,
      meta: clip(row.meta, 120),
      arriveTime: clip(row.arriveTime, 20) || fallback.arriveTime,
      arrivePlace: clip(row.arrivePlace, 40) || fallback.arrivePlace,
      note: clip(row.note, 400),
    };
  };
  const todo = (value, prefix) => list(value, 20, (row, index) => {
    const label = clip(row?.label, 80);
    if (!label) return null;
    const id = clip(row?.id, 40).replace(/[^\w-]/g, "") || prefix + "-" + (index + 1);
    return { id, label };
  });
  let days = list(source.days, 4, (day) => {
    const items = list(day?.items, 8, item).filter((row) => row.title || row.body);
    if (!items.length) return null;
    return {
      tab: clip(day?.tab, 30) || "一日",
      color: color(day?.color),
      title: clip(day?.title, 80) || "行程",
      items,
    };
  });
  if (!days.length) days = DEFAULT_CONTENT.days;

  return {
    hero: {
      badge: clip(hero.badge, 40),
      title: clip(hero.title, 80, true) || DEFAULT_CONTENT.hero.title,
      dateStart: clip(hero.dateStart, 40),
      dateEnd: clip(hero.dateEnd, 40),
      summary: clip(hero.summary, 60),
      leader: clip(hero.leader, 60),
      tags: list(hero.tags, 6, (tag) => clip(tag, 30)).filter(Boolean),
      countdownNote: clip(hero.countdownNote, 80),
      departAt: departAt(hero.departAt),
    },
    about: {
      purpose: clip(about.purpose, 300),
      hope: clip(about.hope, 300),
      verse: clip(about.verse, 300),
      verseRef: clip(about.verseRef, 40),
      note: clip(about.note, 400),
    },
    signup: {
      heading: clip(signup.heading, 40) || DEFAULT_CONTENT.signup.heading,
      title: clip(signup.title, 80) || DEFAULT_CONTENT.signup.title,
      note: clip(signup.note, 200) || DEFAULT_CONTENT.signup.note,
      button: clip(signup.button, 40) || DEFAULT_CONTENT.signup.button,
      url: httpsUrl(signup.url) || DEFAULT_CONTENT.signup.url,
      qrSrc: signupPath(signup.qrSrc, DEFAULT_CONTENT.signup.qrSrc),
      qrAlt: clip(signup.qrAlt, 80) || DEFAULT_CONTENT.signup.qrAlt,
      qrCaption: clip(signup.qrCaption, 80) || DEFAULT_CONTENT.signup.qrCaption,
    },
    transport: {
      outbound: flight(transport.outbound, DEFAULT_CONTENT.transport.outbound),
      inbound: flight(transport.inbound, DEFAULT_CONTENT.transport.inbound),
      note: clip(transport.note, 400),
    },
    itineraryNote: clip(source.itineraryNote, 200),
    days,
    stay: {
      status: clip(stay.status, 40),
      name: clip(stay.name, 80),
      body: clip(stay.body, 400),
      direction: clip(stay.direction, 300),
    },
    todos: {
      docs: todo(todos.docs, "doc"),
      bags: todo(todos.bags, "bag"),
    },
    milestones: list(source.milestones, 8, (row) => {
      const title = clip(row?.title, 80);
      const body = clip(row?.body, 400);
      if (!title && !body) return null;
      return { tag: clip(row?.tag, 40), color: color(row?.color), title, body, focus: row?.focus === true };
    }),
    prayers: list(source.prayers, 12, (row) => {
      const text = clip(row?.text, 300);
      if (!text) return null;
      return { tag: clip(row?.tag, 20), color: color(row?.color), text };
    }),
    notes: list(source.notes, 12, (row) => {
      const title = clip(row?.title, 40);
      const body = clip(row?.body, 500);
      if (!title && !body) return null;
      return { title, body, linkLabel: clip(row?.linkLabel, 20), linkUrl: httpsUrl(row?.linkUrl) };
    }),
    emergency: {
      leaderLabel: clip(emergency.leaderLabel, 40),
      leaderPhone: phone(emergency.leaderPhone),
      churchLabel: clip(emergency.churchLabel, 40),
      churchPhone: phone(emergency.churchPhone),
      churchDetail: clip(emergency.churchDetail, 80),
      local: clip(emergency.local, 120),
    },
    budgetIntro: clip(source.budgetIntro, 300),
    budget: list(source.budget, 12, (row) => {
      const name = clip(row?.name, 60);
      if (!name) return null;
      return { name, tag: clip(row?.tag, 20), color: color(row?.color) };
    }),
    budgetFoot: clip(source.budgetFoot, 300),
    mapIntro: clip(source.mapIntro, 200),
    maps: list(source.maps, 8, (row) => {
      const url = httpsUrl(row?.url);
      const label = clip(row?.label, 40);
      if (!url || !label) return null;
      return { label, url, color: color(row?.color) };
    }),
    mapCaption: clip(source.mapCaption, 80),
    faqs: list(source.faqs, 12, (row) => {
      const q = clip(row?.q, 80);
      const a = clip(row?.a, 400);
      if (!q || !a) return null;
      return { q, a };
    }),
    footer: {
      line1: clip(footer.line1, 80),
      leaderLabel: clip(footer.leaderLabel, 40),
      leaderPhone: phone(footer.leaderPhone),
      line3: clip(footer.line3, 120),
    },
  };
}
