// 所有教材內容都在這個檔案，要加單字或對話改這裡就好。
// 單字格式：id: [英文, KK/IPA 音標, 中文, 英文例句, 例句中文]
window.WORDS = {
  // ---- 廚房 ----
  fridge: ['fridge', '/frɪdʒ/', '冰箱', 'The milk is in the fridge.', '牛奶在冰箱裡。'],
  stove: ['stove', '/stoʊv/', '爐子', 'Turn off the stove before you leave.', '離開前要關爐火。'],
  oven: ['oven', '/ˈʌvən/', '烤箱', 'The cookies are in the oven.', '餅乾在烤箱裡。'],
  sink: ['sink', '/sɪŋk/', '水槽', 'Put the dirty dishes in the sink.', '把髒碗盤放進水槽。'],
  faucet: ['faucet', '/ˈfɔːsɪt/', '水龍頭', 'The faucet is dripping.', '水龍頭在滴水。'],
  kettle: ['kettle', '/ˈketl/', '水壺', 'I put the kettle on for tea.', '我燒開水要泡茶。'],
  toaster: ['toaster', '/ˈtoʊstər/', '烤麵包機', 'Put two slices in the toaster.', '放兩片麵包到烤麵包機。'],
  microwave: ['microwave', '/ˈmaɪkrəweɪv/', '微波爐', 'Heat it in the microwave for one minute.', '用微波爐加熱一分鐘。'],
  fryingpan: ['frying pan', '/ˈfraɪɪŋ pæn/', '平底鍋', 'Crack an egg into the frying pan.', '打一顆蛋到平底鍋裡。'],
  cuttingboard: ['cutting board', '/ˈkʌtɪŋ bɔːrd/', '砧板', 'Use the cutting board for vegetables.', '切菜請用砧板。'],
  knife: ['knife', '/naɪf/', '刀子', 'Be careful, the knife is sharp.', '小心，刀子很利。'],
  fork: ['fork', '/fɔːrk/', '叉子', 'Could I have another fork?', '可以再給我一支叉子嗎？'],
  spoon: ['spoon', '/spuːn/', '湯匙', 'Stir the soup with a spoon.', '用湯匙攪一攪湯。'],
  plate: ['plate', '/pleɪt/', '盤子', 'Put the toast on a plate.', '把吐司放在盤子上。'],
  bowl: ['bowl', '/boʊl/', '碗', 'I ate a bowl of cereal.', '我吃了一碗麥片。'],
  mug: ['mug', '/mʌɡ/', '馬克杯', 'This mug is too hot to hold.', '這個馬克杯燙到拿不住。'],
  apple: ['apple', '/ˈæpl/', '蘋果', 'I eat an apple every morning.', '我每天早上吃一顆蘋果。'],
  banana: ['banana', '/bəˈnænə/', '香蕉', 'The banana is not ripe yet.', '香蕉還沒熟。'],
  bread: ['bread', '/bred/', '麵包', 'We need to buy some bread.', '我們得買些麵包。'],
  table: ['table', '/ˈteɪbl/', '桌子', 'Breakfast is on the table.', '早餐在桌上。'],
  chair: ['chair', '/tʃer/', '椅子', 'Pull up a chair and sit down.', '拉張椅子坐下吧。'],
  cabinet: ['cabinet', '/ˈkæbɪnət/', '櫥櫃', 'The cups are in the cabinet.', '杯子在櫥櫃裡。'],
  window: ['window', '/ˈwɪndoʊ/', '窗戶', 'Could you open the window?', '可以打開窗戶嗎？'],
  clock: ['clock', '/klɑːk/', '時鐘', 'The clock is five minutes fast.', '這個時鐘快了五分鐘。'],
  umbrella: ['umbrella', '/ʌmˈbrelə/', '雨傘', 'Take an umbrella, just in case.', '帶把傘，以防萬一。'],
  trashcan: ['trash can', '/ˈtræʃ kæn/', '垃圾桶', 'Throw it in the trash can.', '把它丟進垃圾桶。'],
  broom: ['broom', '/bruːm/', '掃把', 'Sweep the floor with a broom.', '用掃把掃地。'],
  // ---- 街道 ----
  trafficlight: ['traffic light', '/ˈtræfɪk laɪt/', '紅綠燈', 'Stop! The traffic light is red.', '停！現在是紅燈。'],
  crosswalk: ['crosswalk', '/ˈkrɔːswɔːk/', '斑馬線', 'Always use the crosswalk.', '過馬路一定要走斑馬線。'],
  sidewalk: ['sidewalk', '/ˈsaɪdwɔːk/', '人行道', 'Please walk on the sidewalk.', '請走人行道。'],
  road: ['road', '/roʊd/', '馬路', 'Look both ways before you cross the road.', '過馬路前要看兩邊。'],
  car: ['car', '/kɑːr/', '汽車', 'He drives his car to work.', '他開車上班。'],
  taxi: ['taxi', '/ˈtæksi/', '計程車', 'Let’s take a taxi.', '我們搭計程車吧。'],
  bicycle: ['bicycle', '/ˈbaɪsɪkl/', '腳踏車', 'She locked her bicycle to the rack.', '她把腳踏車鎖在車架上。'],
  bench: ['bench', '/bentʃ/', '長椅', 'We sat on a bench and waited.', '我們坐在長椅上等。'],
  busstop: ['bus stop', '/ˈbʌs stɑːp/', '公車站', 'I’ll meet you at the bus stop.', '我們在公車站碰面。'],
  streetlight: ['streetlight', '/ˈstriːtlaɪt/', '路燈', 'The streetlights come on at six.', '路燈六點會亮。'],
  mailbox: ['mailbox', '/ˈmeɪlbɑːks/', '郵筒', 'Drop the letter in the mailbox.', '把信投進郵筒。'],
  hydrant: ['fire hydrant', '/ˈfaɪər ˌhaɪdrənt/', '消防栓', 'Don’t park next to a fire hydrant.', '別停在消防栓旁邊。'],
  tree: ['tree', '/triː/', '樹', 'Let’s rest under that tree.', '我們在那棵樹下休息。'],
  cone: ['traffic cone', '/ˈtræfɪk koʊn/', '交通錐', 'Traffic cones block the road.', '交通錐擋住了路。'],
  manhole: ['manhole cover', '/ˈmænhoʊl ˌkʌvər/', '人孔蓋', 'The manhole cover is slippery when wet.', '人孔蓋濕的時候很滑。'],
  dog: ['dog', '/dɔːɡ/', '狗', 'She walks her dog every day.', '她每天遛狗。'],
  pigeon: ['pigeon', '/ˈpɪdʒɪn/', '鴿子', 'Please don’t feed the pigeons.', '請勿餵食鴿子。'],
  flowerpot: ['flowerpot', '/ˈflaʊərpɑːt/', '花盆', 'The flowerpot is by the door.', '花盆在門邊。'],
  bakery: ['bakery', '/ˈbeɪkəri/', '麵包店', 'The bakery smells wonderful.', '麵包店聞起來好香。'],
  bookstore: ['bookstore', '/ˈbʊkstɔːr/', '書店', 'I spent an hour in the bookstore.', '我在書店待了一小時。'],
  coffeecart: ['coffee cart', '/ˈkɔːfi kɑːrt/', '咖啡攤車', 'I got a latte from the coffee cart.', '我在咖啡攤車買了杯拿鐵。'],
  // ---- 車站 ----
  ticketmachine: ['ticket machine', '/ˈtɪkɪt məˌʃiːn/', '售票機', 'The ticket machine only takes cards.', '這台售票機只收卡。'],
  ticketgate: ['ticket gate', '/ˈtɪkɪt ɡeɪt/', '驗票閘門', 'Tap your card at the ticket gate.', '在驗票閘門刷卡。'],
  board: ['departure board', '/dɪˈpɑːrtʃər bɔːrd/', '發車時刻看板', 'Check the departure board for delays.', '看一下發車看板有沒有誤點。'],
  platform: ['platform', '/ˈplætfɔːrm/', '月台', 'The train leaves from platform two.', '火車從第二月台出發。'],
  track: ['railroad track', '/ˈreɪlroʊd træk/', '鐵軌', 'Never step onto the railroad track.', '絕對不要走上鐵軌。'],
  yellowline: ['yellow line', '/ˈjeloʊ laɪn/', '黃線（月台警戒線）', 'Please stand behind the yellow line.', '請站在黃線後方。'],
  train: ['train', '/treɪn/', '火車', 'The train is ten minutes late.', '火車誤點十分鐘。'],
  suitcase: ['suitcase', '/ˈsuːtkeɪs/', '行李箱', 'My suitcase is too heavy.', '我的行李箱太重了。'],
  backpack: ['backpack', '/ˈbækpæk/', '後背包', 'Keep your backpack in front of you.', '把後背包背在前面。'],
  vending: ['vending machine', '/ˈvendɪŋ məˌʃiːn/', '自動販賣機', 'I bought water from the vending machine.', '我在販賣機買了水。'],
  elevator: ['elevator', '/ˈelɪveɪtər/', '電梯', 'Take the elevator to the second floor.', '搭電梯到二樓。'],
  map: ['map', '/mæp/', '地圖', 'You are here on the map.', '你在地圖上的這個位置。'],
  loudspeaker: ['loudspeaker', '/ˈlaʊdˌspiːkər/', '擴音器', 'The loudspeaker announced the next train.', '擴音器廣播了下一班車。'],
  camera: ['security camera', '/sɪˈkjʊrəti ˌkæmərə/', '監視器', 'There is a security camera above the door.', '門上方有監視器。'],
  exitsign: ['exit sign', '/ˈeksɪt saɪn/', '出口標示', 'Follow the exit signs.', '跟著出口標示走。'],
  extinguisher: ['fire extinguisher', '/ˈfaɪər ɪkˌstɪŋɡwɪʃər/', '滅火器', 'The fire extinguisher is on the wall.', '滅火器在牆上。'],
  infodesk: ['information desk', '/ˌɪnfərˈmeɪʃn desk/', '服務台', 'Ask at the information desk.', '到服務台問問看。'],
  // ---- 火車上 ----
  seat: ['seat', '/siːt/', '座位', 'Is this seat taken?', '這個位子有人坐嗎？'],
  priority: ['priority seat', '/praɪˈɔːrəti siːt/', '博愛座', 'Please offer the priority seat to the elderly.', '請把博愛座讓給長者。'],
  handstrap: ['hand strap', '/hænd stræp/', '吊環', 'Hold on to the hand strap.', '請握好吊環。'],
  pole: ['pole', '/poʊl/', '扶手桿', 'Hold the pole when the train moves.', '車行進時請握住扶手桿。'],
  rack: ['luggage rack', '/ˈlʌɡɪdʒ ræk/', '行李架', 'Put your bag on the luggage rack.', '把袋子放到行李架上。'],
  routemap: ['route map', '/ruːt mæp/', '路線圖', 'Our stop is on the route map.', '我們那站在路線圖上。'],
  traindoor: ['door', '/dɔːr/', '車門', 'Please don’t lean on the door.', '請勿倚靠車門。'],
  trainwindow: ['view', '/vjuː/', '風景', 'What a beautiful view!', '好美的風景！'],
  emergency: ['emergency button', '/ɪˈmɜːrdʒənsi ˌbʌtn/', '緊急按鈕', 'Press the emergency button for help.', '需要協助請按緊急按鈕。'],
  newspaper: ['newspaper', '/ˈnuːzˌpeɪpər/', '報紙', 'He reads the newspaper on the train.', '他在火車上看報紙。'],
  headphones: ['headphones', '/ˈhedfoʊnz/', '耳罩式耳機', 'Please use headphones for music.', '聽音樂請戴耳機。'],
  laptop: ['laptop', '/ˈlæptɑːp/', '筆記型電腦', 'She is working on her laptop.', '她正在用筆電工作。'],
  bottle: ['water bottle', '/ˈwɔːtər ˌbɑːtl/', '水瓶', 'I always carry a water bottle.', '我總是帶著水瓶。'],
  screen: ['screen', '/skriːn/', '螢幕', 'The screen shows the next stop.', '螢幕顯示下一站。'],
};

// 對話格式：say = [英文, 中文]；opts = [英文, 中文, 分數, 講解]
// 分數 2 = 最自然、1 = 可以但有更好的說法、0 = 不適合，要重選
window.DIALOGS = {
  amy: { who: 'Amy', role: '室友', title: '早餐聊天', pitch: 1.2, turns: [
    { say: ['Good morning! Did you sleep well?', '早安！睡得好嗎？'], opts: [
      ['Yes, I slept like a log.', '很好，我睡得很熟。', 2, 'sleep like a log 是「睡得像木頭」，形容睡很熟，非常道地。'],
      ['Yes, I sleep very good.', '很好，我睡很好。', 1, '意思懂，但在講昨晚要用過去式，而且修飾動詞要用 well：I slept very well.'],
      ['I am sleeping now.', '我現在正在睡。', 0, '這句是「我正在睡覺」，對方問的是昨晚睡得如何。']] },
    { say: ['Great. What would you like for breakfast?', '太好了。早餐想吃什麼？'], opts: [
      ['I’d like some toast, please.', '我想要一些吐司，麻煩了。', 2, 'I’d like… please 是最實用的禮貌點餐句。'],
      ['Give me toast.', '給我吐司。', 1, '文法對，但像在命令人。改成 Could I have some toast? 會更有禮貌。'],
      ['I like breakfast yesterday.', '我喜歡昨天的早餐。', 0, '時態和意思都不對，對方在問你現在想吃什麼。']] },
    { say: ['Sure. Could you get the butter from the fridge?', '好。可以幫我從冰箱拿奶油嗎？'], opts: [
      ['No problem. Here you go.', '沒問題，給你。', 2, '遞東西給別人時就說 Here you go.'],
      ['Yes, I could.', '是的，我可以。', 1, 'Could you…? 是請求，不是問能力。回 Sure 或 No problem 比較自然。'],
      ['The fridge is butter.', '冰箱是奶油。', 0, '意思變成冰箱就是奶油了。']] },
    { say: ['Thanks. It looks like rain. Are you taking the train today?', '謝啦。看起來要下雨了，你今天搭火車嗎？'], opts: [
      ['Yes, so I’d better take an umbrella.', '對，所以我最好帶把傘。', 2, 'I’d better = I had better，後面接原形動詞。'],
      ['Yes, I take train.', '對，我搭火車。', 1, '別忘了冠詞：I’m taking the train. 今天的安排常用現在進行式。'],
      ['No, the rain is a train.', '不，雨是火車。', 0, 'rain 和 train 發音很像，注意分辨！']] },
    { say: ['Good idea. Have a nice day!', '好主意。祝你有美好的一天！'], opts: [
      ['Thanks, you too! See you tonight.', '謝謝，你也是！晚上見。', 2, '完美的道別。'],
      ['Me too.', '我也是。', 1, '這裡要說 You too（你也是），Me too 會變成「我也祝我自己」。'],
      ['Nice to meet you.', '很高興認識你。', 0, '這句只用在第一次見面。']] } ] },
  tourist: { who: 'Leo', role: '迷路的觀光客', title: '幫人指路', pitch: 0.95, turns: [
    { say: ['Excuse me, could you help me? I think I’m lost.', '不好意思，可以幫我嗎？我好像迷路了。'], opts: [
      ['Of course. Where are you going?', '當然，你要去哪裡？', 2, '先答應再問目的地，很自然。'],
      ['Yes. What you want?', '好，你要什麼？', 1, '少了助動詞 do，而且語氣偏衝。改成 How can I help?'],
      ['You lost the game.', '你輸了比賽。', 0, 'lost 在這裡是「迷路」不是「輸了」。']] },
    { say: ['I’m looking for the train station.', '我在找火車站。'], opts: [
      ['It’s just across the street.', '就在馬路對面。', 2, 'just across the street = 就在對街。'],
      ['Station is there.', '車站在那。', 1, '加上 the 並說清楚：The station is over there.'],
      ['I’m looking at you.', '我正在看你。', 0, 'look for 是「尋找」，look at 是「看著」。']] },
    { say: ['Do I have to cross here?', '我要從這裡過馬路嗎？'], opts: [
      ['Yes, use the crosswalk and wait for the green light.', '對，走斑馬線，等綠燈。', 2, 'wait for + 等待的東西。'],
      ['Yes, wait the green light.', '對，等綠燈。', 1, 'wait 後面要加 for：wait for the green light。'],
      ['Yes, run on the red light!', '對，紅燈快跑！', 0, '太危險了！']] },
    { say: ['Got it. How long does it take to walk there?', '了解。走過去要多久？'], opts: [
      ['It takes about two minutes.', '大約要兩分鐘。', 2, 'It takes + 時間，是回答「多久」的標準句型。'],
      ['About two minute.', '大約兩分鐘。', 1, '兩分鐘是複數：two minutes。'],
      ['At two o’clock.', '兩點的時候。', 0, 'How long 問時間長度，不是幾點。']] },
    { say: ['Thank you so much!', '太感謝你了！'], opts: [
      ['You’re welcome. Enjoy your trip!', '不客氣，旅途愉快！', 2, '很溫暖的回應。'],
      ['No thanks.', '不用了謝謝。', 0, 'No thanks 是拒絕別人。不客氣是 You’re welcome 或 No problem。'],
      ['It’s nothing.', '沒什麼。', 1, '可以，但 No problem 或 My pleasure 更常用。']] } ] },
  barista: { who: 'Mia', role: '咖啡師', title: '點一杯咖啡', pitch: 1.1, turns: [
    { say: ['Hi there! What can I get for you?', '嗨！要喝點什麼？'], opts: [
      ['Can I get a latte, please?', '可以給我一杯拿鐵嗎？', 2, 'Can I get… 是美式點餐最常用的句型。'],
      ['I want a latte.', '我要一杯拿鐵。', 1, '正確但直接，加上 please 或改用 I’d like 更好。'],
      ['I am a latte.', '我是一杯拿鐵。', 0, '你變成咖啡了！']] },
    { say: ['Sure. What size would you like?', '好的，要什麼尺寸？'], opts: [
      ['Medium, please.', '中杯，謝謝。', 2, '簡短又禮貌。'],
      ['Middle.', '中間。', 1, '中杯是 medium，middle 是「中間位置」。'],
      ['My size is M for shirts.', '我衣服穿 M。', 0, '對方問的是杯子大小。']] },
    { say: ['Hot or iced?', '熱的還是冰的？'], opts: [
      ['Iced, with less ice, please.', '冰的，少冰，謝謝。', 2, 'less ice = 少冰；no ice = 去冰。'],
      ['Ice.', '冰。', 1, '形容詞要用 iced：Iced, please.'],
      ['It’s hot today.', '今天很熱。', 0, '這是在聊天氣，沒有回答問題。']] },
    { say: ['Is that for here or to go?', '內用還是外帶？'], opts: [
      ['To go, please.', '外帶，謝謝。', 2, '美式外帶是 to go；英式說 takeaway。'],
      ['I will go.', '我會走。', 0, '變成「我要離開」了。'],
      ['Take out.', '外帶。', 1, '聽得懂，但回答 for here or to go 時說 To go, please. 最自然。']] },
    { say: ['That’ll be four fifty. Cash or card?', '一共四塊半。付現還是刷卡？'], opts: [
      ['Can I pay by card?', '可以刷卡嗎？', 2, 'pay by card = 刷卡；pay in cash = 付現。'],
      ['I use card.', '我用卡。', 1, '改成 I’ll pay by card. 當下決定用 will。'],
      ['Keep the train.', '把火車留著。', 0, '你想說的可能是 Keep the change（不用找了）。']] } ] },
  clerk: { who: 'Mr. Brown', role: '售票員', title: '買火車票', pitch: 0.8, turns: [
    { say: ['Next, please. Where are you headed?', '下一位。您要去哪裡？'], opts: [
      ['I’d like a ticket to Seaside, please.', '我想買一張到海濱站的票。', 2, 'a ticket to + 地點。'],
      ['I go to Seaside.', '我去海濱站。', 1, '要表達接下來的計畫：I’m going to Seaside.'],
      ['My head is fine.', '我的頭沒事。', 0, 'Where are you headed? 是「你要去哪」，跟頭沒關係。']] },
    { say: ['One-way or round-trip?', '單程還是來回？'], opts: [
      ['Round-trip, please.', '來回，謝謝。', 2, 'one-way 單程；round-trip 來回（英式 return）。'],
      ['Two ways.', '兩條路。', 0, '來回票是 round-trip。'],
      ['Go and back.', '去和回來。', 1, '聽得懂，但正式說法是 round-trip。']] },
    { say: ['The next train leaves at nine fifteen. Is that OK?', '下一班九點十五分開，可以嗎？'], opts: [
      ['That’s perfect. Which platform is it?', '太好了，在第幾月台？', 2, '主動問月台，很實用！'],
      ['OK. Where platform?', '好，哪裡月台？', 1, '完整說法：Which platform is it? 或 Where is the platform?'],
      ['I am fifteen years old.', '我十五歲。', 0, 'nine fifteen 是 9:15。']] },
    { say: ['Platform two. That’s twelve dollars.', '第二月台，十二元。'], opts: [
      ['Here you are.', '給您。', 2, '付錢或遞東西都可以說 Here you are.'],
      ['Here are you.', '你在這裡。', 0, '語序不同意思不同，要說 Here you are.'],
      ['Take my money.', '收下我的錢。', 1, '聽起來像開玩笑，Here you are 較得體。']] },
    { say: ['Here’s your ticket. Please go through the gate.', '這是您的票，請過閘門。'], opts: [
      ['Thank you. Have a good one!', '謝謝，祝您順心！', 2, 'Have a good one! 是很道地的道別。'],
      ['Thank you gate.', '謝謝閘門。', 0, '你在跟閘門道謝。'],
      ['Thanks.', '謝啦。', 1, '可以，對服務人員多說一句 Have a good day! 更親切。']] } ] },
  waiter: { who: 'Grace', role: '等車的乘客', title: '月台上等車', pitch: 1.15, turns: [
    { say: ['Excuse me, is this the right platform for Seaside?', '不好意思，去海濱站是在這個月台嗎？'], opts: [
      ['Yes, I’m going there too.', '對，我也要去那裡。', 2, '親切又清楚。'],
      ['Yes, it right.', '對，它對。', 1, '少了 be 動詞：Yes, it is.'],
      ['No, it’s the left hand.', '不，是左手。', 0, 'right 這裡是「正確的」，不是「右邊」。']] },
    { say: ['Good. Do you know if the train is on time?', '太好了。你知道火車準時嗎？'], opts: [
      ['It’s running a few minutes late.', '它會晚幾分鐘。', 2, 'running late = 誤點、遲到。'],
      ['It late a little.', '它晚一點。', 1, '少了 be 動詞：It’s a little late.'],
      ['I have no watch time.', '我沒有看時間。', 0, '句子不通，不知道可以說 I’m not sure.']] },
    { say: ['Oh well. Have you been waiting long?', '好吧。你等很久了嗎？'], opts: [
      ['No, I just got here.', '沒有，我剛到。', 2, 'I just got here = 我剛到。'],
      ['No, I am just come.', '沒有，我剛來。', 1, '應為 I just came. 或 I just got here.'],
      ['I am long.', '我很長。', 0, '對方問的是等待時間。']] },
    { say: ['Look, here it comes!', '看，車來了！'], opts: [
      ['Great! After you.', '太好了！您先請。', 2, 'After you 是讓別人先走的禮貌說法。'],
      ['You go first.', '你先走。', 1, '可以，After you 更有禮貌。'],
      ['I come after.', '我來之後。', 0, '讓對方先走請說 After you.']] } ] },
  passenger: { who: 'Emma', role: '鄰座乘客', title: '火車上聊天', pitch: 1.2, turns: [
    { say: ['Hi, are you looking for a seat?', '嗨，你在找位子嗎？'], opts: [
      ['Yes. Is this seat taken?', '對，這位子有人坐嗎？', 2, 'Is this seat taken? 是找位子必學句。'],
      ['Yes. Can I sit?', '對，我可以坐嗎？', 1, '可以，加上 here 更完整：Can I sit here?'],
      ['I take the seat home.', '我把座位帶回家。', 0, 'taken 是「被坐走了」。']] },
    { say: ['No, go ahead. Are you traveling for work?', '沒人，請坐。你是出差嗎？'], opts: [
      ['No, I’m on vacation.', '不是，我在度假。', 2, 'on vacation 度假；on business 出差。'],
      ['No, I vacation.', '不，我度假。', 1, '常用片語是 I’m on vacation.'],
      ['Yes, the train works.', '對，火車有在運作。', 0, '對方問的是旅行目的。']] },
    { say: ['Nice! What are you going to do there?', '真好！你要去那裡做什麼？'], opts: [
      ['I’m going to walk along the beach.', '我要沿著海灘散步。', 2, '用 be going to 說計畫，完全正確。'],
      ['I going to beach.', '我去海灘。', 1, '少了 am 和 the：I’m going to the beach.'],
      ['I did my homework.', '我寫了作業。', 0, '對方問的是未來的計畫。']] },
    { say: ['Sounds fun. Would you mind opening the window?', '聽起來很好玩。你介意開個窗嗎？'], opts: [
      ['Not at all.', '一點也不介意。', 2, 'Would you mind…? 答應時要說 Not at all（不介意）。'],
      ['Yes, I open.', '好，我開。', 1, '小心！對 mind 回答 Yes 其實是「我介意」。'],
      ['My mind is open.', '我心胸開放。', 0, 'mind 這裡是動詞「介意」。']] } ] },
  conductor: { who: 'Officer Kim', role: '列車長', title: '查票與下車', pitch: 0.85, turns: [
    { say: ['Good morning. May I see your ticket, please?', '早安，可以看一下您的車票嗎？'], opts: [
      ['Sure, here it is.', '當然，在這裡。', 2, 'Here it is 用在拿出對方要的東西。'],
      ['See ticket here.', '看票這裡。', 1, '完整說法：Here’s my ticket.'],
      ['I see you.', '我看見你。', 0, '對方想看的是你的票。']] },
    { say: ['Thank you. Do you have any questions?', '謝謝，有什麼問題嗎？'], opts: [
      ['Yes, when do we arrive at Seaside?', '有，我們幾點到海濱站？', 2, 'arrive at + 車站；arrive in + 城市。'],
      ['When we arrive?', '我們何時到？', 1, '疑問句要加助動詞：When do we arrive?'],
      ['Yes, you have questions.', '有，你有問題。', 0, '對方問的是你有沒有問題。']] },
    { say: ['In about five minutes. It’s the next stop.', '大約五分鐘後，就是下一站。'], opts: [
      ['Thanks. Which side do the doors open on?', '謝謝。車門開哪一側？', 2, '很實用的搭車問句。'],
      ['Which door open?', '哪個門開？', 1, '完整說法：Which door opens?'],
      ['Stop the train now!', '現在就停車！', 0, '下一站才到，別急！']] },
    { say: ['On the left. Don’t forget your belongings!', '左側。別忘了隨身物品！'], opts: [
      ['I won’t. Thanks for your help!', '不會的，謝謝您的幫忙！', 2, 'Don’t forget → I won’t，回得很漂亮。'],
      ['OK, I don’t forget.', '好，我不忘記。', 1, '對未來的承諾要用 won’t：I won’t forget.'],
      ['I forgot my name.', '我忘了我的名字。', 0, 'belongings 是隨身物品。']] } ] },
};

window.SCENES = {
  kitchen: { en: 'The Kitchen', zh: '廚房', goal: '和 Amy 聊聊早餐，再從門口出門' },
  street: { en: 'On the Street', zh: '街道', goal: '在斑馬線等綠燈，走到對面的車站' },
  station: { en: 'Train Station', zh: '火車站', goal: '向售票員買票，過閘門等火車' },
  train: { en: 'On the Train', zh: '火車上', goal: '讓列車長查票，到站從車門下車' },
};
