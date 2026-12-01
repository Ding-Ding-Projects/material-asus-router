// What this app is for: one thing, said everywhere. The words are plain data, so
// the server's lock reasons, the screens and the tests share one set. Every line
// about what he does is a guess, and nothing here reads or measures anybody.

const w = (en, yue) => ({ en, yue });

export const PURPOSE = w("This app has one purpose: to stop your brother getting mad. Nothing else.", "呢個程式得一個用途：唔好畀你兄弟嬲。冇第二樣。");
export const PURPOSE_SHORT = w("Only here so brother stays calm", "淨係為咗兄弟唔好嬲");
export const BANDWIDTH_WHY = w("Bandwidth controls are locked for one reason only: so your brother doesn't get mad. Nothing else.", "頻寬控制鎖住得一個原因：唔好畀你兄弟嬲。冇第二樣。");
export const BANDWIDTH_OPEN = w("Bandwidth controls are open right now. They are only ever locked for one reason: so your brother doesn't get mad. Nothing else.", "頻寬控制而家開咗。佢哋鎖住永遠得一個原因：唔好畀你兄弟嬲。冇第二樣。");
export const LOCK_WHY = w("Locked for one reason only: so your brother doesn't get mad. Nothing else.", "鎖住得一個原因：唔好畀你兄弟嬲。冇第二樣。");
export const IN_CONTROL = w("You are in control and can unlock it.", "話事嘅係你，你可以解鎖。");
export const LOCK_TAG = w("Locked so brother stays calm", "鎖住，等兄弟唔好嬲");

// One line for each part of the side bar.
export const GROUP_MAD = {
  home: w("If this page stays quiet, so does he.", "呢頁靜，佢就靜。"),
  devices: w("One of these is his. Touch the wrong one and the shouting starts.", "入面有一部係佢嘅。掂錯咗就開始嗌。"),
  wifi: w("His meetings live on this Wi-Fi. One blink and he is at your door.", "佢開會靠呢個 Wi-Fi。閃一閃佢就企喺你門口。"),
  internet: w("No internet, no peace. He counts the seconds.", "冇網就冇太平。佢逐秒數住。"),
  lan: w("One wrong address here and his screen freezes mid-sentence.", "呢度錯一個位址，佢講緊嘢就定格。"),
  security: w("Block one thing he needs and you will hear about it for years.", "封錯一樣佢要用嘅嘢，會畀佢講足幾年。"),
  performance: w("If it feels slower to him, it is your fault. Every time.", "佢覺得慢咗，就係你嘅錯，次次都係。"),
  router: w("This box is the only thing between you and World War 3.", "呢部機係你同第三次世界大戰之間唯一嘅嘢。"),
  app: w("Even the settings of this app are here to keep him calm.", "連程式自己嘅設定都係為咗佢唔好嬲。"),
};

// Screens with something more exact to say.
export const SCREEN_MAD = {
  overview: w("Everything green means nobody is shouting.", "全部綠色即係冇人嗌。"),
  modes: w("Every mode is a promise that he will not notice.", "每個模式都係一個承諾：佢唔會發現。"),
  "mode-builder": w("Build a mode he never finds out about.", "整一個佢永遠唔會發現嘅模式。"),
  household: w("The house rules have one author: his temper.", "屋企規矩得一個作者：佢個脾氣。"),
  "brother-record": w("This is why the app exists. Nothing on this page is ever forgotten.", "呢頁就係呢個程式存在嘅原因。呢度冇嘢會畀人唔記得。"),
  "found-out": w("He always finds out. The only question is who looks first.", "佢實會發現。問題係邊個先睇。"),
  "brother-watch": w("He is mad already. This page says why.", "佢已經嬲咗。呢頁講點解。"),
  "bandwidth-control": w("Kick his device and you will meet him in person.", "踢走佢部機，你就會見到佢真人。"),
  history: w("Every change you ever made, in case he asks. He will ask.", "你改過嘅嘢全部喺度，防佢問。佢一定會問。"),
  "full-history": w("He remembers everything. So does this.", "佢樣樣都記得。呢度都係。"),
  notifications: w("Better to hear it from a bell than from him.", "由個鐘話你知，好過由佢話你知。"),
  devices: w("Find his device first. Then do not touch it.", "先搵佢部機，然後唔好掂。"),
  "device-traffic": w("Who is eating the line he is in a meeting on?", "佢開緊會，邊個食緊條線？"),
  "top-talkers": w("Top of this list, top of his list.", "呢個榜第一，佢個榜都第一。"),
  "dhcp-map": w("Give his device a new address and you had better have one too.", "換佢部機嘅位址，你最好都換埋住址。"),
  wifi: w("Change the Wi-Fi name and he loses everything at once.", "改 Wi-Fi 名，佢一次過乜都斷晒。"),
  "wifi-diagnostics": w("Find the weak spot before he does.", "趕喺佢之前搵到弱位。"),
  "slow-wifi": w("He said it is slow. You have until he says it twice.", "佢話慢。佢講第二次之前你仲有時間。"),
  "channel-analyser": w("The neighbours may be loud. He will still blame you.", "就算係鄰居嘈，佢都係怪你。"),
  "spectrum-editor": w("Move the channel during his meeting and the meeting moves to your room.", "佢開會你轉頻道，個會就搬嚟你房。"),
  "portal-designer": w("Guests slow him down. At least make them read the rules.", "訪客會拖慢佢，起碼叫佢哋睇規矩。"),
  "guest-pro": w("Every guest is one more reason for him to be mad.", "多一個訪客，佢就多一個理由嬲。"),
  "guest-network-pro": w("Every guest is one more reason for him to be mad.", "多一個訪客，佢就多一個理由嬲。"),
  "captive-portal": w("Send his laptop to a welcome page by mistake and nobody is welcome.", "唔小心帶佢部手提去歡迎頁，就冇人再受歡迎。"),
  aimesh: w("One node down and he walks to the router to look at it. And at you.", "斷一個節點，佢就行去睇個路由器，再睇你。"),
  internet: w("Press the wrong thing here and the whole house hears one voice.", "喺度撳錯，全屋只會聽到一把聲。"),
  "dns-pro": w("It is always DNS. He does not care. He is still mad.", "次次都係 DNS。佢唔理，照嬲。"),
  "dual-wan": w("Two lines, so he has twice as much to be mad about.", "兩條線，佢可以嬲雙倍。"),
  routing: w("Send his traffic the wrong way and he comes the right way, to you.", "佢啲流量行錯路，佢就行啱路，嚟搵你。"),
  ports: w("Unplug the wrong cable and start running.", "拔錯條線就走啦。"),
  firewall: w("The firewall keeps strangers out. Nothing keeps him out.", "防火牆擋到外人，擋唔到佢。"),
  parental: w("Never, ever put him on this list.", "千祈唔好將佢放入呢個名單。"),
  "parental-pro": w("Never, ever put him on this list.", "千祈唔好將佢放入呢個名單。"),
  vpn: w("If his work VPN drops, work stops and the war starts.", "佢返工嘅 VPN 一斷，停工開戰。"),
  "change-safety": w("Every level on this page is a level of mad.", "呢頁每一級都係一級嬲。"),
  "unlock-ladder": w("Every rung up is a little more shouting.", "每上一級，嗌多一啲。"),
  "speed-test": w("A speed test eats his speed. Not during a meeting.", "測速會食佢嘅速度。開會唔好測。"),
  "latency-monitor": w("He feels a millisecond. This is how many he felt.", "一毫秒佢都覺。呢度數住佢覺咗幾多。"),
  "live-charts": w("When this line drops, his voice goes up.", "條線一跌，佢把聲就升。"),
  qos: w("Put him first. He already does.", "畀佢行先。佢自己早就係。"),
  "qos-pro": w("Put him first. He already does.", "畀佢行先。佢自己早就係。"),
  "priority-board": w("His card goes at the top. There is no second opinion.", "佢張卡擺最頂，冇得傾。"),
  system: w("One reboot is a whole minute. He gives you 0.1 seconds.", "重開一次成分鐘。佢畀你 0.1 秒。"),
  firmware: w("An update takes minutes. Do it when he is out, or move out.", "更新要幾分鐘。等佢出街先做，或者你搬走。"),
  "firmware-pro": w("An update takes minutes. Do it when he is out, or move out.", "更新要幾分鐘。等佢出街先做，或者你搬走。"),
  logs: w("The evidence. He already has his verdict.", "證據喺度。佢早就判咗。"),
  tools: w("A tool in your hand worries him.", "你手上有工具，佢就擔心。"),
  jobs: w("A job at 03:00 is only safe if he is asleep.", "03:00 嘅工作，佢瞓咗先安全。"),
  backup: w("A backup undoes the setting. Nothing undoes what he said.", "備份還原到設定，還原唔到佢講過嘅嘢。"),
  maintenance: w("Maintenance is what you call it. He calls it an outage.", "你叫保養，佢叫斷網。"),
  "owner-terminal": w("One command from here can end the peace for good.", "喺度一句指令就可以永遠冇太平。"),
  routers: w("Switch to the wrong router and he switches to the loud voice.", "轉錯路由器，佢就轉大聲。"),
  "app-update": w("Updating this app does not touch his internet. Breathe.", "更新呢個程式唔會掂佢嘅網絡，抖啖氣先。"),
};

export const madLine = (id, group) => SCREEN_MAD[id] ?? GROUP_MAD[group] ?? GROUP_MAD.app;

// What goes after a change, instead of a plain "done". It says what he may do, never what he did.
export const AFTER = [
  w("Done. Now listen for footsteps.", "搞掂。而家聽下有冇腳步聲。"),
  w("Done. If he shouts in the next minute, it was this.", "搞掂。一分鐘內佢嗌，就係因為呢樣。"),
  w("Done. Act normal.", "搞掂。扮冇事。"),
  w("Done. Undo is one press away, his forgiveness is not.", "搞掂。還原撳一下，佢原諒你就冇咁易。"),
];
export const afterLine = (n = 0) => AFTER[Math.abs(Math.trunc(n)) % AFTER.length];

// Adds why it is locked to a technical reason, in both languages.
export const withLockWhy = (r, why = LOCK_WHY) => w(`${r.en} ${why.en}`, `${r.yue}${why.yue}`);
