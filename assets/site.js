// ViewPin 웹사이트 공통: 설정 · 4개 언어 · 상단바 · 푸터 · 지원 국가 확인
// 스토어 주소가 정해지면 STORE 만 채우면 됨 (비어 있으면 '출시 예정')
'use strict';

const VP = {
  STORE: { play: '', ios: '' },
  EMAIL: 'viewpin.support@gmail.com',
  PHONE: '010-4698-1490',
  // 출시하지 않는 지역 (2026-12-10 결정): 중국 본토 · EU 27개국 · EEA(노르웨이 · 아이슬란드 · 리히텐슈타인) · 영국
  UNSUPPORTED: new Set(['CN',
    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
    'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB']),
  BIZ: {
    ko: { name: '백종성 스튜디오', owner: '백종성', addr: '대전광역시 대덕구 한밭대로 1119, 3층 301호(중리동)' },
    en: { name: 'Baek Jongsung Studio', owner: 'BAEK JONGSUNG', addr: '3F 301, 1119 Hanbat-daero, Daedeok-gu, Daejeon, 34394, Republic of Korea' },
  },
  REG_NO: '296-52-01201',
  LANGS: [['ko', '한국어'], ['en', 'English'], ['ja', '日本語'], ['zh', '繁體中文']],
};

// 문구: [ko, en, ja, zh]
const T = {
  nav_features: ['기능', 'Features', '機能', '功能'],
  nav_screens: ['화면', 'Screens', '画面', '畫面'],
  nav_download: ['다운로드', 'Download', 'ダウンロード', '下載'],
  nav_contact: ['문의', 'Contact', 'お問い合わせ', '聯絡我們'],
  coming: ['출시 예정', 'Coming soon', '近日公開', '即將推出'],

  hero_eyebrow: ['사진가를 위한 출사지 지도', 'Photo spot map for photographers', '写真家のための撮影地マップ', '為攝影師打造的拍攝地地圖'],
  hero_title: ['출사지 · 빛 · 날씨를<br><span class="hl">지도 하나로.</span>', 'Spots, light and weather<br><span class="hl">on one map.</span>', '撮影地・光・天気を<br><span class="hl">ひとつの地図に。</span>', '拍攝地・光線・天氣<br><span class="hl">一張地圖搞定。</span>'],
  hero_lead: ['그 사진은 어디서, 어떤 설정으로 찍었을까? 언제 가야 빛이 좋을까? 다른 사진가가 남긴 출사지와 촬영값을 지도에서 찾고, 해 · 달 · 은하수의 방향과 날씨까지 확인해 다음 출사를 계획하세요.',
    'Where was that photo taken, and with what settings? When is the light right? Find spots and settings other photographers shared on the map, check the sun, moon, Milky Way and weather, and plan your next shoot.',
    'あの写真はどこで、どんな設定で撮ったのか。いつ行けば光が良いのか。ほかの写真家が残した撮影地と撮影設定を地図で探し、太陽・月・天の川の方向と天気まで確かめて次の撮影を計画しましょう。',
    '那張照片在哪裡、用什麼設定拍的？什麼時候去光線最好？在地圖上找到其他攝影師分享的拍攝地與拍攝參數，確認太陽、月亮、銀河的方向與天氣，規劃下一次外拍。'],
  hero_cta: ['다운로드 · 지원 국가', 'Download · Regions', 'ダウンロード・対応地域', '下載・支援地區'],
  hero_cta2: ['기능 보기', 'See features', '機能を見る', '查看功能'],
  hero_badge: ['Android · iOS 출시 예정', 'Android · iOS coming soon', 'Android・iOS 近日公開', 'Android・iOS 即將推出'],

  why_eyebrow: ['WHY VIEWPIN', 'WHY VIEWPIN', 'WHY VIEWPIN', 'WHY VIEWPIN'],
  why_title: ['출사 준비, 앱 다섯 개를<br><span class="hl">오가고 있다면</span>', 'Jumping between five apps<br><span class="hl">to prepare a shoot?</span>', '撮影の準備に<br><span class="hl">アプリを5つも行き来していませんか</span>', '準備外拍時<br><span class="hl">還在五個 App 之間切換嗎？</span>'],
  why_lead: ['장소는 SNS에서, 일출 시각은 천문 앱에서, 날씨는 날씨 앱에서, 길은 지도 앱에서. ViewPin은 이 질문들을 한 화면에서 답합니다.',
    'Spots from social media, sunrise from an astronomy app, weather from another, directions from a map app. ViewPin answers them on one screen.',
    '場所はSNS、日の出は天文アプリ、天気は天気アプリ、道順は地図アプリ。ViewPinはそれをひとつの画面で答えます。',
    '地點看社群、日出看天文 App、天氣看天氣 App、路線看地圖 App。ViewPin 在一個畫面裡回答這些問題。'],
  where_t: ['어디서 찍을까', 'Where to shoot', 'どこで撮るか', '在哪裡拍'],
  where_p: ['사진이 핀이 된 지도에서 지역 · 카테고리별 출사지를 찾습니다.', 'Find spots by region and category on a map where photos are the pins.', '写真がピンになった地図で、地域・カテゴリ別に撮影地を探します。', '在照片就是圖釘的地圖上，依地區與分類找拍攝地。'],
  when_t: ['언제 가야 할까', 'When to go', 'いつ行くか', '什麼時候去'],
  when_p: ['해 · 달 · 은하수의 위치와 16일 날씨, 촬영 조건 점수로 좋은 날을 고릅니다.', 'Pick the right day with sun, moon and Milky Way positions, a 16-day forecast and shooting scores.', '太陽・月・天の川の位置、16日間の天気、撮影条件スコアで良い日を選びます。', '用太陽、月亮、銀河位置、16 天天氣與拍攝條件分數挑選好日子。'],
  how_t: ['어떻게 찍을까', 'How to shoot', 'どう撮るか', '怎麼拍'],
  how_p: ['게시물마다 남긴 ISO · 셔터 · 조리개와 주차장 · 물때 · 드론 정보를 봅니다.', 'See the ISO, shutter and aperture of each post, plus parking, tide and drone notes.', '投稿ごとのISO・シャッター・絞りと、駐車場・潮汐・ドローン情報を確認します。', '查看每則貼文的 ISO、快門、光圈，以及停車場、潮汐、空拍資訊。'],

  f_eyebrow: ['기능', 'FEATURES', '機能', '功能'],
  f1_e: ['01 · 출사지 지도', '01 · SPOT MAP', '01 · 撮影地マップ', '01 · 拍攝地地圖'],
  f1_t: ['그 사진, 어디서<br>찍었을까?', 'Where was<br>that photo taken?', 'あの写真、<br>どこで撮った？', '那張照片<br>在哪裡拍的？'],
  f1_p: ['다른 사진가가 올린 사진이 지도 위의 핀이 됩니다. 가까운 핀은 묶여 보이고, 누르면 사진 · 위치 · 날씨를 바로 확인합니다. 한국에서는 네이버 지도, 해외에서는 구글 지도로 자동으로 바뀝니다.',
    'Photos shared by other photographers become pins on the map. Nearby pins are grouped, and a tap shows the photo, place and weather. The map switches automatically between Naver Map in Korea and Google Maps abroad.',
    'ほかの写真家が投稿した写真が地図上のピンになります。近いピンはまとまって表示され、タップすると写真・場所・天気をすぐ確認できます。韓国ではNAVER地図、海外ではGoogleマップに自動で切り替わります。',
    '其他攝影師上傳的照片會成為地圖上的圖釘。相近的圖釘會合併顯示，點一下即可查看照片、位置與天氣。在韓國自動使用 NAVER 地圖，在海外則切換為 Google 地圖。'],
  f2_e: ['02 · 해 · 달 방향선', '02 · SUN & MOON LINES', '02 · 太陽・月の方向線', '02 · 日月方向線'],
  f2_t: ['언제 가야<br>빛이 좋을까?', 'When is<br>the light right?', 'いつ行けば<br>光が良い？', '什麼時候去<br>光線最好？'],
  f2_p: ['지도에 일출 · 일몰 · 월출 · 월몰 방향을 선으로 그립니다. 시각을 움직이면 해 · 달 · 은하수 중심이 어느 방향, 몇 도 높이에 있는지 보여 주고, 은하수가 잘 보이는 시간도 알려 줍니다.',
    'Sunrise, sunset, moonrise and moonset directions are drawn as lines on the map. Move the time to see where the sun, moon and Milky Way core are and how high, plus when the Milky Way is best.',
    '日の出・日の入り・月の出・月の入りの方向を地図に線で描きます。時刻を動かすと太陽・月・天の川の中心がどの方向・何度の高さにあるかを示し、天の川がよく見える時間も教えます。',
    '在地圖上以線條畫出日出、日落、月出、月落方向。拖動時間即可看到太陽、月亮、銀河中心的方位與高度，也會告訴你銀河最佳觀賞時段。'],
  f3_e: ['03 · 촬영값 공유', '03 · SHOOTING SETTINGS', '03 · 撮影設定の共有', '03 · 拍攝參數分享'],
  f3_t: ['어떤 설정으로<br>찍었을까?', 'What settings<br>were used?', 'どんな設定で<br>撮った？', '用什麼設定<br>拍的？'],
  f3_p: ['사진마다 ISO · 셔터 속도 · 조리개 · 촬영 모드와 촬영 시간대를 남깁니다. 주차장 위치와 요금, 해안 출사지의 물때, 드론 비행 참고 정보도 함께 봅니다.',
    'Each photo keeps its ISO, shutter speed, aperture, shooting mode and time of day. Parking spots and fees, tides for coastal spots and drone notes are shown too.',
    '写真ごとにISO・シャッタースピード・絞り・撮影モードと撮影時間帯を残します。駐車場の位置と料金、海岸の撮影地の潮汐、ドローン飛行の参考情報もあわせて確認できます。',
    '每張照片都記錄 ISO、快門速度、光圈、拍攝模式與拍攝時段。停車場位置與費用、海岸拍攝地的潮汐、空拍參考資訊也一併呈現。'],
  f4_e: ['04 · 빛 예보', '04 · LIGHT FORECAST', '04 · 光の予報', '04 · 光線預報'],
  f4_t: ['좋은 날을<br>미리 알려 줍니다', 'Know the good days<br>in advance', '良い日を<br>前もって知らせます', '提前告訴你<br>哪天適合拍'],
  f4_p: ['일출 · 일몰 · 은하수 · 운해를 날마다 점수로 매기고, 16일 안에서 조건이 좋은 날을 찾아 줍니다. 핀에 알림을 켜 두면 좋은 날 전날 오후에 알려 줍니다.',
    'Sunrise, sunset, Milky Way and sea of clouds get a score every day, and the good days within 16 days are found for you. Turn on alerts for a pin and get notified the afternoon before.',
    '日の出・日の入り・天の川・雲海を毎日スコア化し、16日以内の好条件の日を見つけます。ピンの通知をオンにすると、良い日の前日午後にお知らせします。',
    '每天為日出、日落、銀河與雲海評分，並找出 16 天內條件好的日子。為圖釘開啟通知，好日子前一天下午就會提醒你。'],
  f5_e: ['05 · 출사 계획 & 기록', '05 · PLANS & LOGS', '05 · 撮影プラン＆記録', '05 · 外拍計劃與紀錄'],
  f5_t: ['다음 출사를<br>한 장의 지도로', 'Your next shoot<br>on one map', '次の撮影を<br>一枚の地図に', '把下一次外拍<br>放進一張地圖'],
  f5_p: ['가고 싶은 곳을 핀으로 모아 계획을 만들고, 순서대로 길찾기를 엽니다. 핀마다 그날의 날씨와 빛 조건을 보고, 다녀온 뒤에는 사진과 메모로 기록을 남깁니다.',
    'Collect places as pins into a plan and open directions in order. See the weather and light for each pin, and log photos and notes after you visit.',
    '行きたい場所をピンで集めてプランを作り、順番どおりに経路案内を開きます。ピンごとにその日の天気と光の条件を確認し、訪れたあとは写真とメモで記録を残します。',
    '把想去的地方收集成圖釘、建立計劃，並依序開啟路線導航。查看每個圖釘當天的天氣與光線，造訪後用照片和筆記留下紀錄。'],

  field_eyebrow: ['현장에서', 'IN THE FIELD', '現場で', '在現場'],
  field_title: ['현장에서 필요한 것까지', 'Everything you need on site', '現場で必要なことまで', '連現場需要的都有'],
  c1_t: ['물때 표시', 'Tide times', '潮汐表示', '潮汐顯示'],
  c1_p: ['해안 출사지의 몇 물 · 만조 · 간조 시각을 함께 봅니다.', 'See tide phases and high and low tide times for coastal spots.', '海岸の撮影地の潮回り・満潮・干潮の時刻を確認できます。', '查看海岸拍攝地的潮汐、滿潮與乾潮時間。'],
  c2_t: ['드론 비행 정보', 'Drone notes', 'ドローン飛行情報', '空拍資訊'],
  c2_p: ['허가 없이 가능한지, 승인이 필요한지 참고 정보를 남깁니다.', 'Notes on whether flying needs approval at the spot.', '許可なしで飛ばせるか、承認が必要かの参考情報を残します。', '記錄是否可自由飛行或需要申請的參考資訊。'],
  c3_t: ['주차장 위치', 'Parking', '駐車場の位置', '停車場位置'],
  c3_p: ['출사지 근처 주차장과 요금 · 단속 정보를 지도에서 확인합니다.', 'Check nearby parking, fees and enforcement on the map.', '撮影地近くの駐車場と料金・取締り情報を地図で確認します。', '在地圖上查看附近停車場、費用與取締資訊。'],
  c4_t: ['구역 핀', 'Area pins', 'エリアピン', '區域圖釘'],
  c4_p: ['정확한 지점 대신 반경 100~500m 구역으로 공유합니다.', 'Share a 100–500 m area instead of the exact spot.', '正確な地点の代わりに半径100〜500mのエリアで共有します。', '以半徑 100~500 公尺的區域取代精確位置分享。'],
  c5_t: ['길찾기 연결', 'Directions', '経路案内', '路線導航'],
  c5_p: ['네이버 지도 · 카카오맵 · 구글 지도로 바로 엽니다.', 'Open Naver Map, KakaoMap or Google Maps in one tap.', 'NAVER地図・カカオマップ・Googleマップをすぐ開けます。', '一鍵開啟 NAVER 地圖、Kakao 地圖或 Google 地圖。'],
  c6_t: ['4개 언어', '4 languages', '4言語', '4 種語言'],
  c6_p: ['한국어 · English · 日本語 · 繁體中文을 지원합니다.', 'Korean, English, Japanese and Traditional Chinese.', '韓国語・英語・日本語・繁体字中国語に対応します。', '支援韓文、英文、日文與繁體中文。'],

  scr_eyebrow: ['화면', 'SCREENS', '画面', '畫面'],
  scr_title: ['ViewPin 미리 보기', 'A look inside ViewPin', 'ViewPinをのぞいてみる', 'ViewPin 搶先看'],

  dl_eyebrow: ['다운로드', 'DOWNLOAD', 'ダウンロード', '下載'],
  dl_title: ['내 나라에서도<br><span class="hl">쓸 수 있을까?</span>', 'Is ViewPin available<br><span class="hl">in your country?</span>', '自分の国でも<br><span class="hl">使える？</span>', '我的國家<br><span class="hl">也能用嗎？</span>'],
  dl_lead: ['ViewPin은 Android · iOS 앱입니다. 스토어에 올라오면 아래 버튼으로 바로 받을 수 있습니다. 나라를 골라 지원 여부를 확인하세요.',
    'ViewPin is an Android and iOS app. Once it is in the stores, you can get it with the buttons below. Choose your country to check availability.',
    'ViewPinはAndroid・iOSアプリです。ストアに公開されたら下のボタンから入手できます。国を選んで対応状況を確認してください。',
    'ViewPin 是 Android 與 iOS App。上架後即可透過下方按鈕下載。請選擇國家確認是否支援。'],
  dl_store_t: ['스토어에서 받기', 'Get it from the store', 'ストアで入手', '從商店下載'],
  dl_store_p: ['정식 출시 전입니다. 출시되면 이 버튼이 스토어로 연결됩니다.', 'Not released yet. These buttons will link to the stores at launch.', '正式公開前です。公開されるとこのボタンがストアにつながります。', '尚未正式推出。上架後這些按鈕會連結到商店。'],
  dl_store_p_live: ['스토어에서 ViewPin을 받으세요. 지원하지 않는 나라에서는 스토어에 보이지 않습니다.', 'Get ViewPin from the store. It is not shown in countries where it is not available.', 'ストアからViewPinを入手してください。対応していない国ではストアに表示されません。', '請從商店下載 ViewPin。不支援的國家將不會在商店顯示。'],
  dl_country_t: ['지원 국가 확인', 'Check your country', '対応国の確認', '確認支援國家'],
  dl_country_label: ['나라를 고르세요', 'Choose your country', '国を選んでください', '請選擇國家'],
  dl_ok: ['{c}에서 ViewPin을 이용할 수 있습니다.', 'ViewPin is available in {c}.', '{c}でViewPinを利用できます。', '{c}可以使用 ViewPin。'],
  dl_ok_soon: ['정식 출시되면 위 스토어 버튼으로 받을 수 있습니다.', 'Once released, get it with the store buttons.', '正式公開後、ストアのボタンから入手できます。', '正式推出後即可透過商店按鈕下載。'],
  dl_no: ['{c}에는 아직 출시하지 않았습니다.', 'ViewPin is not yet available in {c}.', '{c}ではまだ公開していません。', '{c}目前尚未推出 ViewPin。'],
  dl_no_p: ['이 나라에서도 쓰고 싶다면 알려 주세요. 요청이 모이는 나라부터 출시를 검토합니다.', 'Want it here? Let us know. We review new countries starting with the most requested.', 'この国でも使いたい方はお知らせください。リクエストの多い国から公開を検討します。', '想在這裡使用嗎？請告訴我們。我們會優先評估請求較多的國家。'],
  dl_request: ['출시 요청 메일 보내기', 'Request ViewPin by email', '公開リクエストをメールで送る', '寄信請求推出'],
  dl_note: ['아직 출시하지 않는 곳: 중국 본토, 유럽연합(EU) · 유럽경제지역(EEA), 영국', 'Not yet available: mainland China, the EU / EEA and the United Kingdom', 'まだ公開していない地域: 中国本土、EU・EEA、英国', '尚未推出：中國大陸、歐盟（EU）・歐洲經濟區（EEA）、英國'],
  req_subject: ['[ViewPin] 출시 요청 - {c}', '[ViewPin] Release request - {c}', '[ViewPin] 公開リクエスト - {c}', '[ViewPin] 推出請求 - {c}'],
  req_body: ['안녕하세요. {c}에서도 ViewPin을 쓰고 싶습니다.\n\n주로 찍는 사진(선택):\n사용하는 휴대폰(Android / iPhone, 선택):\n',
    'Hello. I would like to use ViewPin in {c}.\n\nWhat I mostly shoot (optional):\nMy phone (Android / iPhone, optional):\n',
    'こんにちは。{c}でもViewPinを使いたいです。\n\n主に撮る写真（任意）:\n使っているスマートフォン（Android / iPhone、任意）:\n',
    '您好，我希望在{c}也能使用 ViewPin。\n\n主要拍攝的題材（選填）：\n使用的手機（Android / iPhone，選填）：\n'],

  ct_eyebrow: ['문의', 'CONTACT', 'お問い合わせ', '聯絡我們'],
  ct_title: ['궁금한 점이 있다면', 'Questions?', 'ご質問があれば', '有任何問題嗎？'],
  ct_lead: ['이메일로 보내 주시면 확인 후 답변드립니다. 앱을 쓰고 있다면 메뉴 > 문의에서도 보낼 수 있습니다.', 'Email us and we will get back to you. In the app, you can also use Menu > Contact.', 'メールでお送りいただければ、確認後にお返事します。アプリでは メニュー > お問い合わせ からも送れます。', '請寄信給我們，確認後會盡快回覆。使用 App 時也可從 選單 > 聯絡我們 傳送。'],
  ct_email: ['이메일', 'Email', 'メール', '電子郵件'],
  ct_phone: ['전화', 'Phone', '電話', '電話'],
  ct_delete: ['계정 삭제(회원 탈퇴)', 'Delete account', 'アカウント削除（退会）', '刪除帳號'],
  ct_delete_p: ['앱 없이도 웹에서 바로 탈퇴할 수 있습니다.', 'You can delete your account on the web without the app.', 'アプリがなくてもウェブですぐ退会できます。', '即使沒有 App 也能在網頁上直接刪除帳號。'],

  close_title: ['다음 출사,<br><span class="hl">ViewPin으로 준비하세요.</span>', 'Plan your next shoot<br><span class="hl">with ViewPin.</span>', '次の撮影は<br><span class="hl">ViewPinで準備しよう。</span>', '下一次外拍<br><span class="hl">就用 ViewPin 準備。</span>'],

  deleted_t: ['계정을 삭제했습니다', 'Your account has been deleted', 'アカウントを削除しました', '帳號已刪除'],
  deleted_p: ['그동안 ViewPin을 이용해 주셔서 감사합니다.', 'Thank you for using ViewPin.', 'これまでViewPinをご利用いただきありがとうございました。', '感謝您一直以來使用 ViewPin。'],
  close: ['닫기', 'Close', '閉じる', '關閉'],
  ft_biz: ['사업자 정보', 'Business information', '事業者情報', '商家資訊'],
  ft_name: ['상호', 'Company', '商号', '商號'],
  ft_owner: ['대표', 'Owner', '代表', '負責人'],
  ft_reg: ['사업자등록번호', 'Business reg. no.', '事業者登録番号', '營業登記號碼'],
  ft_addr: ['주소', 'Address', '住所', '地址'],
  ft_policy: ['정책', 'Policies', 'ポリシー', '政策'],
  ft_terms: ['이용약관', 'Terms of Service', '利用規約', '服務條款'],
  ft_privacy: ['개인정보 처리방침', 'Privacy Policy (Korean)', 'プライバシーポリシー（韓国語）', '隱私權政策（韓文）'],
  ft_privacy_en: ['Privacy Policy (English)', 'Privacy Policy', 'Privacy Policy（英語）', 'Privacy Policy（英文）'],
  ft_premium: ['프리미엄 이용 약관', 'Premium Terms (Korean)', 'プレミアム利用規約（韓国語）', '進階版使用條款（韓文）'],
  ft_guide: ['ViewPin 가이드', 'ViewPin Guide (Korean)', 'ViewPinガイド（韓国語）', 'ViewPin 指南（韓文）'],
  ft_service: ['서비스 소개서', 'Service overview (Korean)', 'サービス紹介（韓国語）', '服務介紹（韓文）'],
  ft_sources: ['데이터 출처', 'Data sources', 'データ出典', '資料來源'],
  ft_sources_p: ['지도 NAVER · Google, 장소 검색 Kakao · Geoapify(© OpenStreetMap contributors), 날씨 · 물때 Open-Meteo, 국내 행정구역 경계 통계청 SGIS(공공누리 제1유형)',
    'Maps: NAVER, Google · Place search: Kakao, Geoapify (© OpenStreetMap contributors) · Weather & tides: Open-Meteo · Korean boundaries: Statistics Korea SGIS (KOGL Type 1)',
    '地図: NAVER・Google / 場所検索: Kakao・Geoapify（© OpenStreetMap contributors）/ 天気・潮汐: Open-Meteo / 韓国の行政区域境界: 統計庁 SGIS（公共ヌリ第1類型）',
    '地圖：NAVER、Google／地點搜尋：Kakao、Geoapify（© OpenStreetMap contributors）／天氣與潮汐：Open-Meteo／韓國行政區界：統計廳 SGIS（公共授權第 1 類）'],
  ft_shots: ['화면은 개발 중인 앱이며 출시 전에 일부 바뀔 수 있습니다.', 'Screens are from the app in development and may change before release.', '画面は開発中のアプリのもので、公開前に一部変わる場合があります。', '畫面為開發中的 App，正式推出前可能有所變動。'],
};

// ── 언어 ──
const LANG_INDEX = { ko: 0, en: 1, ja: 2, zh: 3 };
function pickLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && q in LANG_INDEX) return q;
  const saved = localStorage.getItem('vp_lang');
  if (saved && saved in LANG_INDEX) return saved;
  for (const l of navigator.languages || [navigator.language || 'en']) {
    const c = String(l).toLowerCase().slice(0, 2);
    if (c in LANG_INDEX) return c;
  }
  return 'en';
}
let LANG = pickLang();
function t(key, vars) {
  const row = T[key];
  let s = row ? (row[LANG_INDEX[LANG]] ?? row[1] ?? row[0]) : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(v);
  return s;
}
function applyI18n(root = document) {
  document.documentElement.lang = LANG === 'zh' ? 'zh-Hant' : LANG;
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.dispatchEvent(new CustomEvent('vp:lang'));
}
function setLang(l) {
  LANG = l;
  localStorage.setItem('vp_lang', l);
  applyI18n();
}

// ── 상단바 · 푸터 ──
function base() { return document.documentElement.dataset.base || './'; }
function renderHeader() {
  const el = document.getElementById('vp-header');
  if (!el) return;
  const b = base();
  el.outerHTML = `
  <header class="top"><div class="wrap">
    <a class="brand" href="${b}"><img src="${b}images/icon.png" alt="">ViewPin</a>
    <nav class="nav">
      <a href="${b}#features" data-i18n="nav_features"></a>
      <a href="${b}#screens" data-i18n="nav_screens"></a>
      <a href="${b}#download" data-i18n="nav_download"></a>
      <a href="${b}#contact" data-i18n="nav_contact"></a>
    </nav>
    <select class="lang" id="vp-lang" aria-label="Language">
      ${VP.LANGS.map(([c, n]) => `<option value="${c}">${n}</option>`).join('')}
    </select>
  </div></header>`;
  const sel = document.getElementById('vp-lang');
  sel.value = LANG;
  sel.addEventListener('change', () => setLang(sel.value));
}
function renderFooter() {
  const el = document.getElementById('vp-footer');
  if (!el) return;
  el.outerHTML = `<footer><div class="wrap"><div class="cols">
      <div><h5 data-i18n="ft_biz"></h5><table id="vp-biz"></table></div>
      <div><h5 data-i18n="ft_policy"></h5><ul>
        <li><a href="${base()}terms" data-i18n="ft_terms"></a></li>
        <li><a href="${base()}privacy" data-i18n="ft_privacy"></a></li>
        <li><a href="${base()}privacy_en" data-i18n="ft_privacy_en"></a></li>
        <li><a href="${base()}premium_terms" data-i18n="ft_premium"></a></li>
        <li><a href="${base()}community_guidelines" data-i18n="ft_guide"></a></li>
        <li><a href="${base()}delete_account" data-i18n="ct_delete"></a></li>
        <li><a href="${base()}service.html" data-i18n="ft_service"></a></li>
      </ul></div>
      <div><h5 data-i18n="ft_sources"></h5><p data-i18n="ft_sources_p" style="margin:0"></p>
        <p class="small" data-i18n="ft_shots"></p></div>
    </div>
    <div class="copy">© 2026 <span id="vp-copy"></span>. All rights reserved.</div>
  </div></footer>`;
  const draw = () => {
    const biz = VP.BIZ[LANG === 'ko' ? 'ko' : 'en'];
    document.getElementById('vp-copy').textContent = biz.name;
    document.getElementById('vp-biz').innerHTML = [
      ['ft_name', biz.name], ['ft_owner', biz.owner], ['ft_reg', VP.REG_NO], ['ft_addr', biz.addr],
      ['ct_phone', `<a href="tel:${VP.PHONE.replace(/-/g, '')}">${VP.PHONE}</a>`],
      ['ct_email', `<a href="mailto:${VP.EMAIL}">${VP.EMAIL}</a>`],
    ].map(([k, v]) => `<tr><td>${t(k)}</td><td>${v}</td></tr>`).join('');
  };
  document.addEventListener('vp:lang', draw);
}

// ── 지원 국가 확인 (첫 화면) ──
function regionCodes() {
  const dn = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' });
  const skip = new Set(['EU', 'EZ', 'UN', 'QO', 'ZZ', 'XA', 'XB', 'AN', 'BU', 'CS', 'DD', 'FX', 'NT', 'SU', 'TP', 'YD', 'YU', 'ZR', 'CP', 'DG', 'EA', 'IC', 'TA', 'AC', 'CQ']);
  const out = [];
  for (let a = 65; a <= 90; a++) for (let b = 65; b <= 90; b++) {
    const c = String.fromCharCode(a, b);
    if (skip.has(c)) continue;
    try {
      // 별칭 코드(UK → GB 등)는 표준 코드와 겹치므로 뺌
      if (new Intl.Locale(`und-${c}`).region !== c) continue;
      if (Intl.getCanonicalLocales(`und-${c}`)[0] !== `und-${c}`) continue;
      if (dn.of(c)) out.push(c);
    } catch (_) { /* 없는 코드 */ }
  }
  return out;
}
function guessRegion() {
  for (const l of navigator.languages || [navigator.language || '']) {
    const m = String(l).match(/[-_]([A-Za-z]{2})\b/);
    if (m) return m[1].toUpperCase();
  }
  return LANG === 'ja' ? 'JP' : LANG === 'zh' ? 'TW' : LANG === 'ko' ? 'KR' : 'US';
}
function setupCountryCheck() {
  const sel = document.getElementById('country');
  if (!sel) return;
  const codes = regionCodes();
  let current = guessRegion();
  const draw = () => {
    const dn = new Intl.DisplayNames([LANG === 'zh' ? 'zh-Hant' : LANG], { type: 'region' });
    const coll = new Intl.Collator(LANG === 'zh' ? 'zh-Hant' : LANG);
    const items = codes.map((c) => [c, dn.of(c)]).sort((x, y) => coll.compare(x[1], y[1]));
    sel.innerHTML = items.map(([c, n]) => `<option value="${c}">${n}</option>`).join('');
    sel.value = codes.includes(current) ? current : 'KR';
    show();
  };
  const show = () => {
    current = sel.value;
    const name = sel.options[sel.selectedIndex]?.text ?? current;
    const box = document.getElementById('country-result');
    if (VP.UNSUPPORTED.has(current)) {
      const mail = `mailto:${VP.EMAIL}?subject=${encodeURIComponent(t('req_subject', { c: name }))}&body=${encodeURIComponent(t('req_body', { c: name }))}`;
      box.className = 'result no';
      box.innerHTML = `<p><b>${t('dl_no', { c: name })}</b></p><p>${t('dl_no_p')}</p>
        <a class="btn main" href="${mail}">${t('dl_request')}</a>`;
    } else {
      box.className = 'result ok';
      const live = VP.STORE.play || VP.STORE.ios;
      box.innerHTML = `<p><b>${t('dl_ok', { c: name })}</b></p>${live ? '' : `<p>${t('dl_ok_soon')}</p>`}`;
    }
  };
  sel.addEventListener('change', show);
  document.addEventListener('vp:lang', draw);
}
function setupStores() {
  const box = document.getElementById('stores');
  if (!box) return;
  const draw = () => {
    const btn = (url, label) => url
      ? `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`
      : `<span class="btn off" aria-disabled="true">${label} · ${t('coming')}</span>`;
    box.innerHTML = btn(VP.STORE.play, 'Google Play') + btn(VP.STORE.ios, 'App Store');
    const p = document.getElementById('stores-p');
    if (p) p.textContent = t(VP.STORE.play || VP.STORE.ios ? 'dl_store_p_live' : 'dl_store_p');
  };
  document.addEventListener('vp:lang', draw);
}

// 웹 탈퇴를 마치고 첫 화면으로 왔을 때 안내 (?deleted=1)
function setupDeletedNotice() {
  if (new URLSearchParams(location.search).get('deleted') !== '1') return;
  history.replaceState(null, '', location.pathname);
  const box = document.createElement('div');
  box.className = 'notice';
  document.body.appendChild(box);
  const draw = () => {
    box.innerHTML = `<div><b>${t('deleted_t')}</b><p>${t('deleted_p')}</p></div><button aria-label="${t('close')}">✕</button>`;
    box.querySelector('button').onclick = () => box.remove();
  };
  document.addEventListener('vp:lang', draw);
}

document.addEventListener('DOMContentLoaded', () => {
  setupDeletedNotice();
  renderHeader();
  renderFooter();
  setupCountryCheck();
  setupStores();
  applyI18n();
});
