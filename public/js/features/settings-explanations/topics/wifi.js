// What each Wi-Fi setting really does. The line format is explained in ../topics.js.
export default (T) => {
  T("radio", /^wl\d\.radio$/, "radio", {}, `
w: This band is one of the router's radio transmitters. Switched off it sends nothing at all: the name disappears and nothing can join on this band. The other bands and every cable keep working. || 呢個頻段係路由器其中一個無線電發射器。關咗就乜都唔發：網絡名消失，冇裝置可以喺呢個頻段連線。其他頻段同所有網線照常。
n: Everything on this band drops within a second or two, and phones look for the other band. || 呢個頻段上面嘅裝置一兩秒內全部斷線，電話會去搵另一個頻段。
x: Switch 2.4 GHz off at Maple House and the 5 GHz phones never blink, but the garage door camera, which only speaks 2.4 GHz, goes offline. || 喺楓葉屋關咗 2.4 GHz，5 GHz 嘅電話冇感覺，但車房嗰部淨係識 2.4 GHz 嘅門鏡頭就離線。
u: To rest a band nobody uses, or to find out which band a gadget is really on. || 想停用冇人用嘅頻段，或者想知道某件裝置其實連緊邊個頻段。
l: Leave it on if anything at home only speaks this band: plugs, bulbs, older printers and many cameras are 2.4 GHz only. || 屋企有裝置淨係識呢個頻段就唔好關：智能插頭、燈膽、舊打印機同好多鏡頭都淨係識 2.4 GHz。
m: Turning off the band your own phone is using and then wondering why this page stopped answering. || 關咗自己電話用緊嗰個頻段，跟住問點解呢頁冇反應。
s: On for both bands. Use the Wi-Fi schedule if you only want it off at night. || 兩個頻段都開。想淨係夜晚熄，用 Wi-Fi 排程。
b: Your brother notices within four seconds, or about one lost round of a game. || 你兄弟四秒內就會發現，大約等於輸咗一局。
on: The band is on the air and its devices can join. || 頻段開咗，裝置可以連線。
off: The band is silent. Its devices must use another band or a cable. || 頻段靜晒，裝置要轉用另一個頻段或者網線。`);

  T("ssid", /^(wl\d(\.\d)?|wifi-guest-plus\.wl\d\.\d)\.ssid$/, "name", {}, `
w: This is the name phones show in their list of networks. Devices save the name together with its password, so a new name is a brand new network to them. Capitals and spaces count. || 呢個係電話網絡清單見到嘅名。裝置會將名同密碼一齊記住，所以改名對佢哋嚟講等於一個全新網絡。大細楷同空格都計。
n: Every device that knew the old name drops and must join again by hand. Speed and range do not change. || 所有記住舊名嘅裝置會斷線，要自己再連。速度同覆蓋冇變。
x: Rename "Maple-Home" to "Maple-Cabin": the laptop asks for the password again, and the thermostat stays lost until somebody walks over to it. || 將「Maple-Home」改做「Maple-Cabin」：手提電腦會再問密碼，恆溫器就要有人行過去搞返掂先得。
u: When the name is still the factory one, or when two bands need different names so you can choose. || 仲用緊出廠名，或者想兩個頻段用唔同名方便揀。
l: Leave it if dozens of gadgets already know it. || 已經有幾十件裝置記住咗就唔好改。
m: Putting your flat number or family name in it. Everyone on the street can read it. || 將單位號碼或者姓氏放入去，成條街都睇到。
s: A short plain name without personal details, such as "Maple-Home". || 簡短普通、冇個人資料嘅名，例如「Maple-Home」。
b: Your brother will say "the Wi-Fi is gone". It is not gone, it has a new name. || 你兄弟會話「冇咗 Wi-Fi」。唔係冇咗，係改咗名。
e: Maple-Home`, [[/\.\d\.ssid$/, `
w: This is the name visitors look for. It belongs to this guest network only, so changing it never touches your home devices. Visitors' phones save it with the guest password. || 呢個係客人搵嘅名，淨係屬於呢個訪客網絡，改佢唔會影響屋企裝置。客人電話會連埋訪客密碼一齊記住。
e: Maple-Guest
s: The home name plus "Guest", so visitors pick the right one. || 屋企個名加「Guest」，客人就唔會揀錯。`]]);

  T("hidden", /wl\d(\.\d)?\.hidden$/, "name", { hidden: true }, `
w: The router normally announces this name about ten times a second. Hidden, it leaves the name out of those announcements, but the network is still on the air and scanning tools can still see its traffic. It hides a label, not the network. || 路由器平時每秒大約廣播呢個名十次。隱藏之後廣播唔寫名，但網絡仲喺度，掃描工具一樣見到。收埋嘅只係個名，唔係個網絡。
n: The name leaves the list on phones. New devices must have name, security and password typed by hand. || 電話清單見唔到個名，新裝置要自己打名、安全類型同密碼。
x: A visitor opens the list and sees nothing. They type "Maple-Home" letter by letter and join. A phone that saved it keeps calling that name out wherever it goes. || 客人打開清單乜都見唔到，要逐個字打「Maple-Home」先連到。記住咗嘅電話去到邊都會周圍嗌呢個名。
u: Almost never. Only when you want a tidier list and everyone already knows the name. || 幾乎唔使。淨係想清單整齊啲，而且大家都識個名先用。
l: Leave it visible on any network that plugs, printers or visitors use. || 有智能插頭、打印機或者客人用嘅網絡就唔好隱藏。
m: Treating it as security. Protection comes from WPA2 or WPA3 and a long password. || 當佢係保安。真正保護係 WPA2 或 WPA3 加長密碼。
s: Off. || 關。
b: Your brother spells the name wrong three times and then blames the router. || 你兄弟會串錯三次個名，然後賴路由器。
on: The name is left out of the announcements; people must type it. || 廣播唔寫名，要自己打。
off: The name shows in every phone's list. || 每部電話嘅清單都見到個名。`);

  T("security", /wl\d(\.\d)?\.auth$/, "lock", {}, `
w: This decides how a device proves it knows the password and how the radio link is scrambled. Open means no password and no scrambling. WPA2 is what nearly everything supports. WPA3 makes offline password guessing impractical. || 呢項決定裝置點樣證明識密碼，同無線訊號點樣加密。開放即係冇密碼冇加密。WPA2 差唔多乜都支援。WPA3 令人冇辦法離線估密碼。
n: Devices drop once and join again. Those that cannot do the new type never come back. || 裝置會斷一次再連，唔支援新類型嘅就連唔返。
x: Move Maple House from WPA2 to WPA3 only: the 2023 phone is back in two seconds, the 2015 tablet reports "cannot join". With WPA2 and WPA3 together both are back. || 楓葉屋由 WPA2 轉做淨係 WPA3：2023 年電話兩秒返嚟，2015 年平板話「無法加入」。揀 WPA2 同 WPA3 一齊，兩部都返到嚟。
u: When the network is Open, or when every device is new enough for WPA3. || 網絡仲係開放，或者所有裝置都夠新用 WPA3。
l: Leave the mixed choice alone while you own anything older than about 2019. || 仲有 2019 年之前嘅裝置就留返混合。
m: Choosing WPA3 alone and finding the printer gone a week later. || 揀咗淨係 WPA3，一個星期後先發現打印機冇咗。
s: WPA2 and WPA3 together, or WPA2 where a gadget refuses the mix. || WPA2 同 WPA3 一齊；有裝置唔肯就用 WPA2。
b: Your brother's old console will not join WPA3, and he will tell you so, loudly. || 你兄弟部舊遊戲機連唔到 WPA3，而且會大大聲話你知。
o[open]: No password and no encryption: anyone nearby can join and listen. || 冇密碼冇加密，附近任何人都可以入嚟同偷聽。
o[psk2]: A password with AES encryption. Works with nearly every device. || 密碼加 AES 加密，差唔多所有裝置都用到。
o[psk2sae]: New devices use WPA3, older ones use WPA2, both with the same password. || 新裝置用 WPA3，舊裝置用 WPA2，密碼一樣。
o[sae]: Only WPA3 devices may join. Strongest, and older devices are left out. || 淨係 WPA3 裝置入到，最強，舊裝置就冇份。`);

  T("wifi-password", /^(wl\d(\.\d)?|wifi-guest-plus\.wl\d\.\d)\.password$/, "card", { to: "wifi" }, `
w: The password everyone types to join this network. Length matters most: each extra character multiplies the guesses an attacker needs. Every device keeps its own copy. || 大家連呢個網絡要打嘅密碼。最重要係夠長：每加一個字，攻擊者要試嘅次數就倍增。每部裝置都自己記住一份。
n: Everything on this network drops and stays out until the new password is typed on it. || 呢個網絡所有裝置斷線，未打新密碼都入唔返。
x: "four-wooden-otters-bicycle" is 26 characters and easy to say aloud; "Wifi1234" is 8 and among the first guesses. || 「four-wooden-otters-bicycle」有 26 個字又易讀；「Wifi1234」得 8 個字，第一批就會被估中。
u: After a visitor, builder or old flatmate learnt it, or when it is shorter than 12 characters. || 客人、師傅或者舊室友知道咗，或者短過 12 個字。
l: Leave a long private one alone. Changing it every month only makes people choose weak ones. || 夠長又冇外洩就唔好改。月月換只會令人揀弱密碼。
m: Changing it just before bed and leaving the alarm, the camera and the heating offline all night. || 瞓覺前改，搞到警報、鏡頭同暖氣離線成晚。
s: Four unrelated words, 16 characters or more, used nowhere else. || 四個無關嘅字，16 個字以上，其他地方冇用過。
b: Your brother asks for it again, although it is on the fridge. || 你兄弟會再問一次，雖然貼咗喺雪櫃。`, [[/\.\d\.password$/, `
w: The password visitors type on this guest network. It is separate from the home one, so you can give it away and change it later without touching a single device of your own. || 客人連呢個訪客網絡打嘅密碼。同屋企密碼分開，派出去都得，之後改亦唔影響自己裝置。
m: Using the home password here as well, which hands visitors both. || 用返屋企密碼，即係兩個都俾埋客人。`]]);

  T("channel", /^wl\d\.channel$/, "channel", {}, `
w: A channel is a slice of the air. Neighbours on the same slice take turns with you; neighbours half on your slice simply make noise. On 2.4 GHz only channels 1, 6 and 11 do not overlap. || 頻道係空氣入面一格位。同一格嘅鄰居會同你輪流；半疊住你嗰格嘅就純粹係噪音。2.4 GHz 淨係 1、6、11 唔會重疊。
n: Wi-Fi drops for a few seconds while the radio moves, then a busy evening may feel smoother. || 無線電搬位嗰陣會斷幾秒，之後繁忙時段可能順啲。
x: Three flats shout on channel 6. Moving Maple House to 11 leaves it alone on its slice and the video call stops freezing. || 三個單位都擠喺頻道 6，楓葉屋搬去 11 就獨佔一格，視像通話唔再定格。
u: When the channel analyser keeps showing one clearly quieter channel. || 頻道分析一直顯示某個頻道明顯靜啲。
l: Leave it on Automatic if you have not measured. || 未量度過就留自動。
m: Picking 3 or 4 as "something in between". That overlaps both neighbours. || 揀 3 或 4 當「中間」，結果兩邊都撞。
s: Automatic, or the quietest of 1, 6 and 11 on 2.4 GHz. || 自動，或者 2.4 GHz 喺 1、6、11 揀最靜。
b: Your brother feels a three second gap and calls it an outage. || 你兄弟斷三秒就話斷網。
o[0]: The router listens and picks a quiet channel itself, and may move later. || 路由器自己聽，揀靜嘅頻道，之後可能會再搬。
o[1]: The lowest clean slice on 2.4 GHz. || 2.4 GHz 最低嘅乾淨位。
o[6]: The middle clean slice, and usually the busiest. || 中間嘅乾淨位，通常最擠。
o[11]: The highest clean slice on 2.4 GHz. || 2.4 GHz 最高嘅乾淨位。
o[36]: A low 5 GHz channel with no radar rules. || 5 GHz 低頻道，唔使避雷達。
o[44]: A low 5 GHz channel, sharing a wide block with 36. || 5 GHz 低頻道，頻道闊嗰陣同 36 同一個大格。
o[149]: An upper 5 GHz channel. Not allowed in every country. || 5 GHz 高頻道，唔係每個地區都准用。
o[157]: An upper 5 GHz channel, sharing a wide block with 149. || 5 GHz 高頻道，同 149 共用一個大格。`);

  T("width", /^wl\d\.width$/, "lanes", {}, `
w: Channel width is the number of lanes on the road. Twice the width can carry about twice the data, but it also covers more of your neighbours' space, so it meets more noise. || 頻道闊度好似條路有幾多線。闊一倍大約載多一倍，但亦佔多咗鄰居嘅位，噪音多咗。
n: Speed tests next to the router rise with width. In far rooms a wide channel can be slower and drop more. || 喺路由器旁邊測速會快咗，遠嘅房間用闊頻道可能更慢更易斷。
x: At 80 MHz the living room reaches 600 Mbit/s; the bedroom behind two walls gets 90, and 110 at 40 MHz. || 80 MHz 客廳有 600 Mbit/s；隔兩幅牆嘅睡房得 90，轉 40 MHz 反而有 110。
u: Wider in a detached house with few neighbours; narrower in a block of flats. || 獨立屋、鄰居少用闊；大廈用窄。
l: Leave Automatic if you are happy with both near and far rooms. || 近房遠房都滿意就留自動。
m: Forcing 40 MHz on 2.4 GHz in a tower block, which takes most of the band for yourself. || 喺大廈 2.4 GHz 硬用 40 MHz，一個人霸咗大半個頻段。
s: 20 MHz on 2.4 GHz, 80 MHz on 5 GHz. || 2.4 GHz 用 20 MHz，5 GHz 用 80 MHz。
b: Your brother runs one speed test and takes the credit. || 你兄弟測一次速就當自己功勞。
o[0]: The router narrows or widens the channel as the air allows. || 路由器睇環境自己闊窄。
o[1]: One lane: slowest, and the most reliable through walls. || 一條線：最慢但穿牆最穩。
o[2]: Two lanes. Fine on 5 GHz, greedy on 2.4 GHz. || 兩條線，5 GHz 冇問題，2.4 GHz 就霸位。
o[3]: Four lanes, the usual choice on 5 GHz. || 四條線，5 GHz 常用。
o[5]: Eight lanes. Very fast close by, and it needs channels shared with radar. || 八條線，近距離好快，要用同雷達共用嘅頻道。`);

  T("power", /^wl\d\.power$/, "cover", {}, `
w: How loudly this radio speaks. Louder reaches further, but a phone answers with its own small transmitter, so past a point the router is heard and the phone is not. Going from 100% to 50% costs only a little range. || 呢個無線電講嘢有幾大聲。大聲去得遠，但電話靠自己細細個發射器回應，去到某個位就變咗路由器聽得到、電話講唔到。由 100% 落 50% 只係少少距離。
n: Bars in far rooms go up or down. With several access points, lower power makes phones switch sooner. || 遠房嘅訊號格會升跌。有幾部無線點嗰陣，細聲啲電話會早啲轉。
x: In a 40 m² flat, 50% still shows full bars in every room, and the neighbour through the wall sees fewer bars. || 四十平方米嘅單位，50% 每間房仲係滿格，隔籬鄰居就少咗幾格。
u: Lower it in a small flat or with mesh nodes close together. || 細單位或者網狀節點好近就調低。
l: Leave it high in a big house with one router. || 大屋得一部路由器就留高。
m: Turning it up to fix a dead room. Moving the router usually does more. || 靠調高嚟救死角，搬路由器通常更有用。
s: 100% for one router in a house, 50 to 75% in a flat. || 獨立屋一部路由器用 100%，單位用 50 至 75%。
b: Your brother's room is always the one that loses a bar. || 永遠都係你兄弟間房少一格。
e: 50`);

  T("wifi-mode", /^wifi-pro\.wl\d\.mode$/, "air", { kind: "legacy" }, `
w: Chooses which generations of Wi-Fi may join this band. Letting very old devices in makes the router protect its transmissions with slow signals they can understand, which costs everyone airtime. || 揀邊幾代 Wi-Fi 可以連呢個頻段。容許好舊嘅裝置，路由器就要用佢哋識嘅慢訊號保護自己嘅發送，人人都蝕時間。
n: With newer devices only, very old gadgets vanish; with legacy, everything joins and everything slows a little. || 淨係新裝置就好舊嘅會消失；兼容舊嘅就個個連到，但大家慢啲。
x: A 2002 laptop sending at 11 Mbit/s needs more than ten times the air of a phone sending the same photo at 130 Mbit/s. || 2002 年手提電腦用 11 Mbit/s 傳一張相，佔嘅空氣時間係 130 Mbit/s 電話嘅十倍以上。
u: Only to let in one old device you cannot replace, or to shut such devices out on purpose. || 淨係為咗一件換唔到嘅舊裝置，或者特登唔俾佢哋入。
l: Leave it on Automatic. || 留自動。
m: Choosing legacy for a printer that only needed the right password. || 打印機其實係打錯密碼，卻為佢開兼容舊裝置。
s: Automatic. || 自動。
b: Your brother owns the 2002 laptop. || 2002 年部手提電腦就係你兄弟嘅。
o[0]: The router serves new devices well and still admits reasonably old ones. || 照顧新裝置，普通舊裝置都入到。
o[1]: Shuts out the oldest generations to save airtime. || 唔俾最舊嗰幾代入，慳空氣時間。
o[2]: Admits even very old devices, at a cost to everyone. || 好舊都入到，代價係人人慢啲。`);

  T("wifi6", /^wifi-pro\.wl\d\.(ax|be)$/, "air", { kind: "ofdma" }, `
w: Turns on this generation's language on the radio. Devices that speak it get denser packing and better sharing; devices that do not keep using the older language at the same time. || 喺無線電開呢一代嘅語言。識講嘅裝置擠得密啲、分得好啲；唔識嘅照樣用返舊語言。
n: New phones may connect at a higher link speed. A few old adapters stop seeing the network. || 新電話連線速度可能高咗；有少數舊網卡會見唔到個網絡。
x: With Wi-Fi 6 on, a two-antenna phone links at about 1200 Mbit/s instead of 866 on the same 80 MHz channel; the old tablet still links at 433. || 開 Wi-Fi 6，同一個 80 MHz 頻道，兩條天線嘅電話由 866 變大約 1200 Mbit/s；舊平板照樣 433。
u: Keep it on when you own devices of this generation. || 有呢一代裝置就開。
l: Turn it off only for one stubborn gadget that cannot see the network. || 得一件頑固裝置見唔到網絡先關。
m: Switching it off after one slow speed test and never turning it on again. || 測速慢一次就關咗，之後冇再開。
s: On. || 開。
b: Your brother's phone is too old to care, but he will mention that the icon changed. || 你兄弟部電話太舊冇分別，但佢會話個圖示變咗。
on: Devices of this generation use the faster language. || 呢一代裝置用較快語言。
off: Everything falls back to the generation before. || 全部退返上一代。`, [[/\.be$/, `
x: A Wi-Fi 7 laptop can use wider channels and two bands together; a Wi-Fi 6 phone beside it behaves exactly as before. || Wi-Fi 7 手提電腦可以用更闊頻道同兩個頻段一齊；隔籬 Wi-Fi 6 電話同之前一樣。`]]);

  T("mlo", /^wifi-advanced-gaps\.mlo$/, "steer", { mlo: true }, `
w: Multi-Link lets one Wi-Fi 7 device hold a link on two bands at once. If one band is busy for a moment, the packet goes on the other. || 多連結令一部 Wi-Fi 7 裝置同時用兩個頻段。一邊忙，封包就行另一邊。
n: Lower and steadier delay on Wi-Fi 7 devices. Nothing at all on others. || Wi-Fi 7 裝置延遲低啲穩啲，其他冇變。
x: While the microwave spoils 2.4 GHz, a Wi-Fi 7 laptop keeps its call going on 5 GHz without reconnecting. || 微波爐搞亂 2.4 GHz 嗰陣，Wi-Fi 7 手提電腦喺 5 GHz 繼續通話，唔使重連。
u: When you own Wi-Fi 7 devices. || 有 Wi-Fi 7 裝置。
l: Leave it off if an older gadget started misbehaving when it came on. || 開咗之後舊裝置出事就關返。
m: Expecting it to speed up a Wi-Fi 6 phone. It cannot. || 以為 Wi-Fi 6 電話會快咗，唔會。
s: On when the router has Wi-Fi 7 and the devices do too. || 路由器同裝置都係 Wi-Fi 7 就開。
b: Your brother claims his old phone got faster. It did not. || 你兄弟話佢部舊電話快咗，其實冇。
on: A Wi-Fi 7 device may use two bands together. || Wi-Fi 7 裝置可以一齊用兩個頻段。
off: Each device uses one band at a time. || 每部裝置一次用一個頻段。`);

  T("twt", /^wifi-pro\.wl\d\.twt$/, "pulse", { sleep: true }, `
w: Target Wake Time lets a Wi-Fi 6 device book when it will wake and talk. Between bookings it sleeps properly instead of listening all the time. || 目標喚醒時間令 Wi-Fi 6 裝置預約幾時醒嚟講嘢，中間可以真正瞓，唔使成日聽住。
n: Longer life for sensors and phones in standby. Some gadgets disconnect instead. || 感應器同待機電話耐用啲；有啲裝置就會斷線。
x: A door sensor books a chat every 10 seconds and sleeps nearly all of the time between. || 門感應器約好每 10 秒傾一次，中間差唔多成日瞓覺。
u: With many battery sensors on Wi-Fi 6. || 有好多用電池嘅 Wi-Fi 6 感應器。
l: Turn it off if a device drops exactly since it was turned on. || 開咗之後有裝置斷線就關。
m: Blaming the sensor and buying a second one. || 以為感應器壞咗，買多個。
s: On, unless something drops. || 開，有嘢斷先關。
b: Your brother never notices this one. Enjoy it. || 呢項你兄弟唔會發現，好好享受。
on: Devices may agree a wake-up timetable. || 裝置可以約好喚醒時間。
off: Devices wake on the ordinary beacon timetable. || 裝置跟普通信標時間醒。`);

  T("ofdma", /^wifi-pro\.wl\d\.ofdma$/, "air", { kind: "ofdma" }, `
w: OFDMA cuts one transmission into slices so several devices are served at the same moment instead of queueing. MU-MIMO does the same with separate beams. || OFDMA 將一次發送切開幾份，幾部裝置同時有份，唔使排隊。MU-MIMO 就用唔同波束做同樣嘅事。
n: In a busy home, small things such as messages and game packets wait less. One lone phone sees no change. || 裝置多嘅屋企，訊息同遊戲呢類細封包等得少啲；得一部電話就冇分別。
x: Twenty sensors each send 100 bytes. Without it that is twenty turns on the air; with it, a handful. || 二十個感應器各送 100 位元組：冇佢要輪二十次，有佢幾次就搞掂。
u: With many Wi-Fi 6 devices at once. || 好多 Wi-Fi 6 裝置同時用。
l: Step down one choice if a device keeps dropping. || 有裝置成日斷就退一級。
m: Expecting a single download to get faster. || 以為單一個下載會快啲。
s: Downlink and uplink OFDMA, if all devices behave. || 上下行 OFDMA，所有裝置都正常嘅話。
b: Your brother's sensor lamp answers half a second sooner. He takes it for respect. || 你兄弟盞感應燈快咗半秒，佢當係尊重。
o[0]: One device at a time, the old way. || 逐部輪，舊做法。
o[1]: The router can serve several devices in one go. || 路由器一次可以派俾幾部。
o[2]: Devices can also answer together. || 裝置亦可以一齊回應。
o[3]: Adds separate beams for even more at once. The most, and the fussiest. || 再加分開波束，最多嘢做，亦最揀裝置。`);

  T("mumimo", /^wifi-pro\.wl\d\.mumimo$/, "beam", { multi: true }, `
w: MU-MIMO uses the router's several antennas to send different data to several devices at the same time, as long as they are in different directions and support it. || MU-MIMO 用路由器幾條天線，同一時間向唔同方向嘅裝置送唔同資料，裝置要支援。
n: Downloads to two or three capable devices at once finish sooner. One device alone sees nothing. || 兩三部支援嘅裝置一齊下載會快啲；得一部就冇分別。
x: Two laptops in opposite rooms each get about 300 Mbit/s together instead of about 200 each in turns. || 兩部手提電腦喺相反方向，一齊各有大約 300 Mbit/s，唔使輪流各大約 200。
u: With several modern devices in different rooms. || 有幾部新裝置喺唔同房。
l: Off if old devices lose speed while it is on. || 開咗舊裝置慢咗就關。
m: Testing it with one phone. || 用一部電話嚟測。
s: On. || 開。
b: Your brother sits next to you, so the beams cannot tell you apart. Typical. || 你兄弟坐喺你隔籬，波束分唔開你哋，好典型。
on: Several devices can receive at once. || 幾部裝置可以同時收。
off: Devices receive in turns. || 裝置輪流收。`);

  T("beamforming", /^wifi-pro\.wl\d\.i?txbf$/, "beam", {}, `
w: Beamforming times the antennas so their waves add up in the direction of one device, like cupping your hands to shout. Explicit uses reports from the device; universal estimates from what the router hears. || 波束成形控制幾條天線嘅時間，令電波喺某部裝置方向疊加，好似用手圍住口嗌。明確式靠裝置回報；通用式靠路由器自己估。
n: A bit more speed at middle distance. Almost nothing right beside the router or at the very edge. || 中距離快啲；貼住路由器或者最邊緣就差唔多冇分別。
x: A tablet two rooms away climbs from 180 to 230 Mbit/s. || 隔兩間房嘅平板由 180 升到 230 Mbit/s。
u: Keep it on for rooms at middle distance. || 中距離房間就開。
l: Off only if one old device becomes unstable. || 有舊裝置唔穩先關。
m: Expecting it to pass a concrete wall. || 以為可以穿石屎牆。
s: On. || 開。
b: Your brother's bed is now in the beam. He still says the signal is bad. || 你兄弟張床而家喺波束入面，佢照樣話訊號差。
on: Signal is aimed at the device that is listening. || 訊號瞄住收緊嘅裝置。
off: Signal spreads evenly in every direction. || 訊號平均散開四周。`, [[/itxbf$/, `
x: A 2013 phone that cannot report its position still gains a few megabits, because the router guesses from what it hears. || 2013 年電話唔識回報，路由器靠聽嚟估，都快幾個 Mbit/s。
m: Leaving it on when one old device keeps dropping and everything else is fine. || 得一件舊裝置成日斷，其他都好，仲唔試關。`]]);

  T("airtime", /^wifi-pro\.wl\d\.atf$/, "air", { kind: "fair" }, `
w: Without fairness each device gets the same number of turns, and a slow device's turn lasts far longer. Fairness shares time instead, so a slow device cannot take most of the evening. || 冇公平分配就每部裝置輪同樣次數，慢裝置一次用好耐。公平分配改為分時間，慢裝置唔可以霸晒成晚。
n: Fast devices speed up when a slow one is busy; the slow one gets slower. || 慢裝置忙嗰陣快裝置會快咗，慢嗰部就再慢啲。
x: An old camera at 6 Mbit/s used 80% of the air. With fairness it uses half, and the film on the TV stops buffering. || 舊鏡頭 6 Mbit/s 用咗八成空氣時間，公平之後用一半，電視套戲唔再轉圈。
u: With a mix of old and new devices on one band. || 一個頻段有新有舊裝置。
l: Off if the slow device is the important one, such as a distant camera. || 慢嗰部先重要，例如遠處鏡頭，就關。
m: Using it to fix a slow internet line. It only shares the radio. || 用佢嚟醫上網慢，佢只分無線電時間。
s: On for mixed homes, off when every device is new. || 新舊混合就開，全部新就關。
b: Your brother's old tablet discovers democracy. || 你兄弟部舊平板第一次體驗民主。
on: Time on the air is shared. || 按時間分配。
off: Turns are shared, whatever their length. || 按次數分配，幾長都計一次。`);

  T("roam-threshold", /^wifi-pro\.wl\d\.rssi$/, "roam", { threshold: true }, `
w: The roaming assistant watches signal strength. When a device falls below this level the router disconnects it, so it picks something closer. The numbers are negative: -60 is strong, -80 is weak. || 漫遊助手睇住訊號強度，跌穿呢個數路由器就斷開佢，等佢揀近啲嘅。數字係負數：-60 強，-80 弱。
n: Phones let go of a far access point sooner. With only one router they may just be thrown out. || 電話會早啲放開遠嘅無線點；得一部路由器就可能純粹俾人踢走。
x: At -70 dBm, walking from lounge to loft moves the phone to the loft node at the stairs. At -55 it drops while still on the sofa. || -70 dBm：由客廳行上閣樓，去到樓梯就轉去閣樓節點。-55 就坐喺梳化都會斷。
u: With two or more access points, when phones cling to the far one. || 有兩部以上無線點，而電話死攬住遠嗰部。
l: Set 0 with one router, or if far devices have nothing closer. || 得一部路由器或者遠裝置冇近啲嘅可揀，就設 0。
m: Choosing -50 because it looks stronger. It disconnects nearly everyone. || 揀 -50 以為強啲，差唔多人人都會斷。
s: -70 with mesh, 0 with one router. || 有網狀網絡用 -70，一部路由器用 0。
b: Your brother in the far corner is the weak signal. || 喺最遠嗰角嘅你兄弟就係嗰個弱訊號。
e: -70`);

  T("roam-help", /^wifi-pro\.wl\d\.(rrm|wnm|ft)$/, "roam", {}, `
w: One of three standards that help a phone change access points. || 幫電話轉無線點嘅三個標準之一。
n: Calls that stuttered while walking become smoother. With one router nothing changes. || 邊行邊傾嘅通話順咗；一部路由器就冇變。
x: Walking upstairs on a call from the lounge node to the loft node: without help a long gap, with help a short one. || 邊傾邊上樓，由客廳節點去閣樓節點：冇幫手靜得耐，有幫手靜好短。
u: With mesh or several access points. || 有網狀網絡或者幾部無線點。
l: Off if an old device cannot join since it came on. || 開咗舊裝置入唔到就關。
m: Turning all three on at once and not knowing which one broke the printer. || 一次過開晒三個，唔知邊個搞壞打印機。
s: Turn on one at a time and wait a day. || 逐個開，等一日。
b: Your brother walks and talks. You hear everything. || 你兄弟邊行邊講，你句句都聽到。`, [
    [/rrm$/, `
w: 802.11k gives a phone a short list of nearby access points and their channels, so it does not have to scan every channel before roaming. || 802.11k 俾電話一張附近無線點同頻道嘅短清單，漫遊之前唔使逐個頻道掃。
on: Devices can ask for a list of neighbours. || 裝置可以問鄰居清單。
off: Devices scan the channels themselves. || 裝置自己逐個頻道掃。`],
    [/wnm$/, `
w: 802.11v lets the network say "that other access point would suit you better". The phone may follow the suggestion or ignore it. || 802.11v 令網絡可以話「嗰部無線點啱你啲」，電話可以聽可以唔聽。
on: The router may suggest a better access point. || 路由器可以建議好啲嘅無線點。
off: The router makes no suggestions. || 路由器唔建議。`],
    [/ft$/, `
w: 802.11r prepares the keys in advance, so a phone does not repeat the whole sign-in at the next access point. || 802.11r 預先準備好鎖匙，電話去到下一部無線點唔使由頭登入。
m: Leaving it on when an older printer or plug can no longer join. || 舊打印機或者插頭入唔到仲開住。
on: Sign-in at the next access point is nearly instant. || 去下一部無線點差唔多即時登入。
off: A full sign-in happens each time. || 每次都完整登入。`]]);

  T("mfp", /^wifi-pro\.wl\d\.mfp$/, "lock", { mfp: true }, `
w: Management frames are the short control notes of Wi-Fi, such as "you are disconnected". Without protection anybody nearby can forge one and throw a device off. Protected frames carry proof of who sent them. || 管理訊框係 Wi-Fi 嘅控制短訊，例如「你斷咗線」。冇保護嘅話附近任何人都可以冒充踢走裝置，保護之後就證明到係邊個送。
n: Nothing on a normal day. Under attack, devices stay connected. Required shuts out devices that do not support it. || 平日冇分別；被攻擊嗰陣裝置唔會斷。揀必須就唔支援嘅入唔到。
x: A prank app sends "leave" to a phone. With Capable the phone checks, finds it forged and stays. || 惡作劇程式送「走」俾電話，揀支援嘅話電話一驗就知係假，唔走。
u: Capable for WPA2 and WPA3 mixed; Required for WPA3 only. || WPA2／WPA3 混合用支援；淨係 WPA3 用必須。
l: Off only for a device that cannot join with Capable. || 有裝置用支援都入唔到先關。
m: Choosing Required while old devices are still around. || 仲有舊裝置就揀必須。
s: Capable. || 支援。
b: Your brother can no longer be kicked off by a forged note. He can still be kicked off by you. || 你兄弟唔會再俾假短訊踢走，但仲可以俾你踢。
o[0]: Control notes are not protected. || 控制短訊冇保護。
o[1]: Protected for devices that can, plain for the rest. || 識嘅有保護，唔識嘅照舊。
o[2]: Every device must use protection, or it may not join. || 必須有保護，唔識就入唔到。`);

  T("ctrl", /^wifi-pro\.wl\d\.ctrl$/, "lanes", { side: true }, `
w: A 40 MHz channel is two 20 MHz halves. One half is the main one, where the announcements go and where older devices live. This picks which half. || 40 MHz 頻道係兩個 20 MHz。其中一邊係主頻道，廣播同舊裝置都喺嗰邊。呢項揀邊一邊。
n: Nothing unless a neighbour sits on one half; then the other may be calmer. || 冇鄰居霸其中一邊就冇分別；有嘅話另一邊可能靜啲。
x: A strong neighbour on the upper half: with Lower, the announcements stay clear of it. || 有個強鄰居喺上半，揀下邊，廣播就避開佢。
u: When a scan shows a strong neighbour on your main half. || 掃描見到主頻道嗰邊有強鄰居。
l: It does nothing at 20 MHz, so leave it. || 20 MHz 冇作用，唔使理。
m: Changing it with Automatic channel and expecting it to stay put. || 頻道係自動仲改佢，以為會定住。
s: Lower. || 下邊。
b: Your brother would need a spectrum analyser to notice. He does not own one. Yet. || 你兄弟要有頻譜分析儀先會發現，暫時未有。
o[lower]: The lower half carries the main signal. || 下半做主頻道。
o[upper]: The upper half carries the main signal. || 上半做主頻道。`);

  T("beacon", /^wifi-pro\.wl\d\.bcn$/, "pulse", {}, `
w: A beacon is the router saying "this network is here". 100 ms means about ten times a second. Longer gaps free a sliver of air, but phones find and keep the network less reliably. || 信標係路由器講「我喺度」。100 ms 即係每秒大約十次。間距長啲慳少少空氣，但電話搵同保持連線冇咁穩。
n: Very long gaps make networks appear late and roaming clumsy. Very short ones waste air. || 太長就出現得慢、漫遊笨；太短就嘥空氣。
x: At 100 ms a phone hears the name within a tenth of a second. At 1000 ms it may scan right past it. || 100 ms 電話十分一秒就聽到；1000 ms 可能掃過都聽唔到。
u: Almost never. || 差唔多唔使改。
l: Leave 100. || 留 100。
m: Raising it as a speed trick. The gain is tiny. || 當加速秘技調高，得益好細。
s: 100 ms. || 100 ms。
b: Your brother's phone "cannot find the Wi-Fi". It was told to announce less often. || 你兄弟電話「搵唔到 Wi-Fi」，因為你叫佢少啲嗌。
e: 100`);

  T("dtim", /^wifi-pro\.wl\d\.dtim$/, "pulse", { dtim: true }, `
w: Sleeping devices wake at every DTIM beacon to collect broadcasts. A DTIM of 1 means every beacon, 3 means every third one. || 瞓緊嘅裝置每個 DTIM 信標醒一次收廣播。1 係每個信標，3 係每三個。
n: Higher saves phone charge, but casting, smart speakers and notifications may react late. || 高啲慳電，但投影、智能喇叭同通知可能遲。
x: Beacons of 100 ms with DTIM 3: a sleeping phone collects broadcasts about three times a second. || 信標 100 ms 配 DTIM 3，瞓緊嘅電話大約每秒收三次廣播。
u: Raise it a little for battery sensors. || 有電池感應器可以高少少。
l: Keep it low for casting, speakers and intercoms. || 用投影、喇叭、對講就留低。
m: 10 or more, and then "the speaker is broken". || 設到 10 以上，跟住話「喇叭壞咗」。
s: 1 to 3. || 1 至 3。
b: Your brother's speaker answers late, and he repeats himself louder. || 你兄弟個喇叭答得慢，佢就再大聲嗌一次。
e: 3`);

  T("mrate", /^wifi-pro\.wl\d\.mrate$/, "stream", { rate: true }, `
w: Multicast goes to many devices at once, so nobody confirms receiving it and the router must pick one speed for all. A slow speed reaches everyone and uses a lot of air; a fast one is quick and misses far devices. || 群播一次過俾好多裝置，冇人確認收到，路由器要揀一個速度。慢就人人收到但好食空氣；快就遠嘅收唔到。
n: IPTV on Wi-Fi either stops choking the band or starts breaking up in far rooms. || Wi-Fi 電視可能唔再塞住頻段，又或者遠房會爆格。
x: An 8 Mbit/s TV stream sent at 6 Mbit/s simply cannot fit; at 24 Mbit/s it takes about a third of the air. || 8 Mbit/s 電視串流用 6 Mbit/s 根本放唔落；用 24 Mbit/s 大約佔三分一空氣。
u: With multicast IPTV over Wi-Fi, after trying cable first. || Wi-Fi 上用群播電視，而且試過先用線。
l: Leave Automatic otherwise. || 其他情況留自動。
m: 54 Mbps, and then the far speaker group falls apart. || 設 54 Mbps，遠處喇叭群組散晒。
s: Automatic, or 24 Mbps for IPTV on a strong signal. || 自動；訊號強嘅電視用 24 Mbps。
b: Your brother's TV is the far one. || 最遠嗰部電視就係你兄弟嘅。`, [], (v, l) => v === "0" ? ["The radio driver picks the speed.", "由無線電驅動揀速度。"] : [`Every multicast packet is sent at ${l.en}: ${parseFloat(l.en) < 12 ? "slow, far reaching and greedy with air" : parseFloat(l.en) < 36 ? "a middle way between reach and airtime" : "quick, and only for devices close by"}.`, `所有群播封包用 ${l.en} 發送：${parseFloat(l.en) < 12 ? "慢、去得遠、食空氣" : parseFloat(l.en) < 36 ? "距離同空氣時間之間取中" : "快，淨係近嘅裝置收到"}。`]);

  T("crypto", /^wifi-pro\.wl\d\.crypto$/, "lock", { crypto: true }, `
w: The cipher that scrambles the radio link. AES is the modern one. TKIP is a stopgap from the early 2000s, has known weaknesses, and holds a link down to old slow speeds. || 加密無線訊號嘅演算法。AES 係現代嘅；TKIP 係 2000 年代初嘅過渡品，有已知弱點，仲會將連線限喺舊速度。
n: With TKIP allowed, devices using it drop to 54 Mbit/s or less. || 容許 TKIP，用佢嘅裝置會跌到 54 Mbit/s 或以下。
x: A 2004 game handheld joins only with TKIP. Everything else should still use AES. || 2004 年手提遊戲機要 TKIP 先入到，其他都應該用 AES。
u: Never, unless one treasured antique needs it. || 除非有件珍藏古董，否則唔使。
l: Leave AES. || 留 AES。
m: Choosing both "to be safe". It is the less safe choice. || 揀兩樣「保險啲」，其實更唔安全。
s: AES. || AES。
b: Your brother's 2004 handheld is, of course, a family heirloom. || 你兄弟部 2004 年手提機，當然係傳家之寶。
o[aes]: Modern encryption for everyone. || 人人用現代加密。
o[tkip+aes]: Also admits devices that only know the old, weak cipher. || 連淨係識舊弱加密嘅都俾入。`);

  T("radius", /^wifi-pro\.wl\d\.radius-/, "card", { to: "radius" }, `
w: With WPA Enterprise each person has a personal login, and the router asks a RADIUS server whether it is right. This setting is part of reaching that server. || WPA 企業版每人有自己登入，路由器會問 RADIUS 伺服器啱唔啱。呢項係聯絡嗰部伺服器嘅一部分。
n: Nothing on an ordinary home password network. With Enterprise, a wrong entry means nobody can sign in. || 普通密碼網絡冇分別；企業版填錯就冇人登入到。
x: A small office runs a server at 198.51.100.10, port 1812. Mia signs in as mia, and when she leaves only her login is removed. || 細辦公室伺服器係 198.51.100.10、端口 1812。Mia 用 mia 登入，離職淨係刪佢個登入。
u: Only with your own RADIUS server. || 自己有 RADIUS 伺服器先用。
l: Leave it empty at home. || 屋企留空。
m: Filling in the address but a different shared phrase on the server. || 地址填啱，但兩邊共用字串唔同。
s: Empty at home. || 屋企留空。
b: Your brother wants his own login. No. || 你兄弟想要自己嘅登入。唔得。
e: 198.51.100.10`, [[/port$/, `
e: 1812`], [/key$/, `
x: The router and the server hold the same long random phrase. It never travels to the phone. || 路由器同伺服器有同一條長隨機字串，唔會傳去電話。`]]);

  T("country", /^wifi-pro\.wl\d\.country$/, "cover", { map: true }, `
w: The region code tells the radio which channels and how much power the law allows. This app shows it and never changes it. || 地區碼話俾無線電知法律准邊啲頻道同幾大功率。本程式淨係顯示，唔會改。
n: Nothing here. A different region would list different channels. || 呢度冇嘢變；第二個地區會有唔同頻道。
x: Channel 13 on 2.4 GHz is used across Europe and is not normally available in North America. || 2.4 GHz 頻道 13 歐洲用得，北美通常冇。
u: To read why a channel is missing from the list. || 想知點解清單少咗某個頻道。
l: Always. It is for reference. || 永遠唔使改，作參考。
m: Hunting for a foreign code to get more power, which breaks the law and can disturb others. || 搵外國碼嚟加大功率，犯法又會騷擾人。
s: The country you live in. || 你住嘅地方。
b: Your brother heard another country has more bars. He may move there. || 你兄弟聽講外國多幾格，佢可以搬去。
e: HK`);

  T("wifi-schedule", /^wifi-pro\.wl\d\.sched(-on)?$/, "week", {}, `
w: A weekly timetable for this band. In the painted hours the radio is on, in the rest it is off for everybody. || 呢個頻段嘅每星期時間表。塗咗嘅時間開，其餘時間人人都冇。
n: At the edge of each block everything on this band drops or comes back at once. || 去到時間邊界，呢個頻段所有裝置一齊斷或者一齊返。
x: Painted 07:00 to 23:00 every day: at 23:00 the radio sleeps, and the 2.4 GHz door camera with it. || 每日塗 07:00 至 23:00：23:00 無線電瞓，2.4 GHz 門鏡頭都一齊瞓。
u: To quiet a band at night for everyone. || 想夜晚全屋靜一個頻段。
l: If one person is the reason, use a parental rule for their device instead. || 淨係為一個人，就用家長控制管佢部裝置。
m: Forgetting cameras, alarms and heating. || 唔記得鏡頭、警報同暖氣。
s: Off, or on from 06:00 to midnight. || 關，或者 06:00 至半夜開。
b: Your brother learns what 23:00 means. The whole house hears it. || 你兄弟會明白 23:00 係乜意思，全屋都聽到。
on: The painted timetable decides. || 跟塗好嘅時間表。
off: The band stays on all week. || 成個星期都開。
e: 0123456@07:00-23:00`);

  T("dfs", /^wifi-pro\.wl\d\.dfs$/, "channel", { radar: true }, `
w: DFS channels are shared with weather and aviation radar. They are often quiet because many routers avoid them, but if the router hears radar it must leave at once. || DFS 頻道同氣象、航空雷達共用。好多路由器避開所以通常好靜，但聽到雷達就要即刻走。
n: More channels to choose from. Near an airport or harbour, Wi-Fi may vanish for a minute now and then. || 多咗頻道揀；近機場港口間中會冇一分鐘 Wi-Fi。
x: Channel 100 is empty in the block. Once a month radar is heard, and the router moves to 36 while phones reconnect. || 大廈頻道 100 冇人用，一個月聽到一次雷達，路由器搬去 36，電話重連。
u: In crowded blocks far from radar. || 擠迫大廈而且遠離雷達。
l: Off near airports or weather stations. || 近機場或氣象站就關。
m: Thinking the router is broken when it waits a minute before starting on a DFS channel. It must listen first. || 見佢喺 DFS 頻道等一分鐘先開就以為壞咗，其實佢要聽先。
s: Off, unless the ordinary channels are packed. || 關，除非普通頻道好擠。
b: Your brother blames the weather for once, and is right. || 你兄弟難得賴天氣，仲要賴得啱。
on: Radar-shared channels may be used. || 可以用同雷達共用嘅頻道。
off: Only channels without radar rules are used. || 淨係用冇雷達規則嘅頻道。`);

  T("bw160", /^wifi-pro\.wl\d\.bw160$/, "lanes", { wide: true }, `
w: 160 MHz is eight lanes side by side, the widest channel on 5 GHz. Close to the router it can nearly double the speed of 80 MHz for devices that support it. || 160 MHz 即係八條線並排，5 GHz 最闊。近路由器，支援嘅裝置速度可以差唔多係 80 MHz 兩倍。
n: Very fast near the router; more sensitive to walls, neighbours and radar. || 近嗰陣好快；怕牆、怕鄰居、怕雷達。
x: A laptop at 2 metres goes from 900 to 1500 Mbit/s. In the far bedroom it changes nothing or gets worse. || 手提電腦兩米內由 900 升到 1500 Mbit/s，遠睡房冇變或者更差。
u: A detached home with a few very fast devices. || 獨立屋，有幾部好快嘅裝置。
l: Off in flats. || 單位就關。
m: Turning it on for a 300 Mbit/s internet line. || 上網得 300 Mbit/s 都開。
s: Off, unless you copy large files to a NAS over Wi-Fi. || 關，除非成日用 Wi-Fi 抄大檔去 NAS。
b: Your brother's speed test hits a record. The internet line did not. || 你兄弟測速破紀錄，上網條線就冇。
on: The widest channel is allowed. || 容許最闊頻道。
off: 80 MHz is the widest. || 最闊 80 MHz。`);

  T("steering", /^wifi-pro\.smart-connect$/, "steer", {}, `
w: Smart Connect gives several bands one name and moves each device to the band it judges best. Off, each band has its own name and you choose. || Smart Connect 將幾個頻段用同一個名，幫每部裝置揀佢認為最好嘅頻段。關咗就各有各名，自己揀。
n: One name in the list instead of two. Some gadgets refuse to be moved, or cannot be set up while names are shared. || 清單得一個名；有啲裝置唔肯俾人搬，或者共用名嗰陣設定唔到。
x: The phone in the lounge is moved to 5 GHz and, out in the garden, to 2.4 GHz, under the one name "Maple-Home". || 客廳嘅電話去 5 GHz，行出花園就去 2.4 GHz，都係叫「Maple-Home」。
u: When people should never have to think about bands. || 想大家唔使諗頻段。
l: Off when a 2.4 GHz gadget cannot join, or you want games kept on 5 GHz. || 有 2.4 GHz 裝置入唔到，或者想遊戲留喺 5 GHz 就關。
m: Turning it on without noticing that one band's old name disappears. || 開咗冇留意其中一個頻段舊名會消失。
s: Off with many smart plugs, otherwise on. || 多智能插頭就關，否則開。
b: Your brother's phone is moved to the slow band exactly once, and he remembers it for ever. || 你兄弟電話俾人搬過一次去慢頻段，佢記一世。
o[0]: Each band keeps its own name. || 每個頻段自己嘅名。
o[1]: All bands share one name and the router steers. || 全部頻段一個名，路由器安排。
o[2]: Only the 5 GHz radios share a name; 2.4 GHz stays separate. || 淨係 5 GHz 共用名，2.4 GHz 分開。`);

  T("aggregation", /^wifi-band-extras\.wl\d\.a(mpdu|msdu)$/, "air", { kind: "pack" }, `
w: Each Wi-Fi transmission has a fixed cost: wait, announce, be confirmed. Aggregation puts many packets behind one such cost. A-MPDU joins whole frames, A-MSDU joins packets inside one frame. || 每次 Wi-Fi 發送都有固定成本：等、開場、確認。聚合將好多封包放喺一次成本後面。A-MPDU 合併訊框，A-MSDU 喺一個訊框合併封包。
n: Off cuts speed sharply. On a noisy link, less packing may be steadier. || 關咗速度大跌；雜訊多嘅連線少聚合可能穩啲。
x: Sending 32 packets: one start and 32 packets, instead of 32 starts and 32 packets. || 送 32 個封包：一次開場加 32 個，唔使 32 次開場。
u: Only to test a device that misbehaves. || 淨係測試有問題嘅裝置。
l: Automatic. || 自動。
m: Turning it off for lower game delay. On a busy network the queue gets longer, not shorter. || 為咗遊戲低延遲關佢，網絡忙嗰陣排隊反而長咗。
s: Automatic. || 自動。
b: Your brother turns it off for games, then complains about the speed. || 你兄弟為打機關咗，跟住投訴慢。
o[auto]: The router packs as much as each device can take. || 路由器按每部裝置能力打包。
o[on]: Packing is always used. || 一定打包。
o[off]: Every packet travels alone, which is slow. || 逐個封包單獨行，好慢。`, [[/amsdu$/, `
x: Four 350 byte game packets to one phone travel inside one frame of about 1400 bytes instead of four separate frames. || 四個 350 位元組嘅遊戲封包，放入一個大約 1400 位元組嘅訊框，唔使四個訊框。`]]);

  T("burst", /^wifi-band-extras\.wl\d\.frameburst$/, "air", { kind: "burst" }, `
w: Frame bursting lets a sender that has won its turn send several frames with only a tiny gap between them, instead of competing again for each. || 訊框突發令爭到機會嘅一方可以連續送幾個，中間隔好短，唔使逐個再爭。
n: Higher speed for one busy device; slightly longer waits for the others. || 忙嗰部快啲，其他等耐少少。
x: A backup sends ten frames in one go rather than in ten separate turns. || 備份一次過送十個訊框，唔使輪十次。
u: When one device moves big files. || 有裝置傳大檔。
l: Off when an old device loses its link. || 舊裝置斷線就關。
m: Expecting it to matter much on modern devices, which already pack frames. || 以為新裝置會好大分別，佢哋本身已經打包。
s: On. || 開。
b: Your brother's backup goes first. || 你兄弟嘅備份行先。
on: Several frames per turn. || 一次機會送幾個。
off: One frame per turn. || 一次機會送一個。`);

  T("preamble", /^wifi-band-extras\.wl\d\.preamble$/, "air", { kind: "pre" }, `
w: The preamble is the opening tone that lets a receiver tune in before the data. The short one saves about a ten-thousandth of a second per frame, and only the oldest 2.4 GHz devices need the long one. || 前導係資料之前嘅開場音，令接收方對準。短嗰種每個訊框慳大約萬分之一秒，得最舊嘅 2.4 GHz 裝置要長嗰種。
n: Nearly nothing. A very old device may vanish with short. || 差唔多冇分別；揀短嘅話好舊裝置可能消失。
x: A 1999 style card hears only long preambles; with short it hears noise. || 1999 年款網卡淨係識長前導，用短佢聽到嘅係噪音。
u: Short, if every device is newer than about 2005. || 全部裝置新過 2005 年可以用短。
l: Long does no harm. || 留長冇壞。
m: Expecting a visible speed gain. || 以為會明顯快咗。
s: Long. || 長。
b: Your brother measured no difference, and said so for twenty minutes. || 你兄弟量度冇分別，然後講咗二十分鐘。
o[long]: Every device understands it. || 所有裝置都識。
o[short]: Slightly less overhead; the oldest devices may not hear it. || 慳少少，最舊嘅可能聽唔到。`);

  T("wmm", /^wifi-band-extras\.wl\d\.wme$/, "qos", {}, `
w: WMM sorts packets into four queues: voice, video, normal and background. Voice waits least. Wi-Fi 4 and later need it for their high speeds. || WMM 將封包分四條隊：語音、影像、普通、背景，語音等得最少。Wi-Fi 4 之後要佢先有高速。
n: Off, many devices fall to 54 Mbit/s and calls stutter during downloads. || 關咗好多裝置跌到 54 Mbit/s，下載時通話會窒。
x: A game update runs while Mia is on a video call: her small packets jump the queue and the update loses nothing you would see. || 遊戲更新緊而 Mia 視像通話：佢啲細封包插隊，更新慢幾多都睇唔出。
u: Keep it on. || 一直開。
l: Do not touch it while testing other things. || 測其他嘢嗰陣唔好掂佢。
m: Turning it off because it sounds like marketing. || 當佢係宣傳字眼就關。
s: Automatic or on. || 自動或開。
b: Your brother's voice goes first. Nobody asked for that. || 你兄弟把聲行先，冇人要求過。
o[auto]: Used wherever a device supports it. || 裝置支援就用。
o[on]: Always used. || 一定用。
o[off]: No queues, and Wi-Fi 4 and newer lose their speed. || 冇分隊，Wi-Fi 4 或以上冇咗速度。`);

  T("apsd", /^wifi-band-extras\.wl\d\.apsd$/, "pulse", { sleep: true }, `
w: APSD lets a phone on a call doze between voice packets and collect them the moment it sends its own, instead of staying awake. || APSD 令通話中嘅電話喺語音封包之間打瞌睡，自己送嗰陣順手收，唔使成日醒住。
n: Phones use less charge on long Wi-Fi calls. On a few models calls drop. || 長時間 Wi-Fi 通話電話慳電；少數型號會斷線。
x: During a one hour Wi-Fi call the phone's radio rests between voice packets instead of listening for the whole hour. || 一小時 Wi-Fi 通話，電話無線電喺語音封包之間休息，唔使聽足一個鐘。
u: Keep it on for Wi-Fi calling. || 用 Wi-Fi 通話就開。
l: Off if calls cut out on one phone model. || 有型號通話會斷就關。
m: Turning it off for everyone because of one phone. || 因為一部電話就全屋關。
s: On. || 開。
b: Your brother's calls last an hour. So does his complaining. || 你兄弟傾一個鐘，投訴都一個鐘。
on: Phones may doze between voice packets. || 電話可以喺語音封包之間打瞌睡。
off: Phones stay awake during calls. || 通話期間電話一直醒住。`);

  T("wifi-multicast", /^wifi-band-extras\.wl\d\.(wmf|igs)$/, "stream", {}, `
w: Multicast is one stream meant for a group. Sent blindly over Wi-Fi it goes to everyone at a slow speed. Forwarding turns it into one quick copy for each device that asked. || 群播係一個串流俾一班裝置。盲目喺 Wi-Fi 送就人人都收、速度又慢。轉發會改成逐部要咗嘅裝置送一份快嘅。
n: IPTV or speaker groups stop slowing the whole band, or in rare homes speakers stop finding each other. || 電視或喇叭群組唔再拖慢成個頻段；少數屋企喇叭會搵唔到對方。
x: One TV watches channel 12. Without help all 18 devices receive it; with it only that TV does. || 一部電視睇 12 台，冇幫手十八部裝置都收到，有就得嗰部收。
u: With IPTV or multiroom audio on Wi-Fi. || Wi-Fi 電視或者多房音響。
l: Off if casting or printer discovery stops. || 投影或搵打印機失靈就關。
m: Turning both multicast settings on and losing the printer, then not knowing which. || 兩個群播設定一齊開，打印機唔見咗又唔知邊樣搞。
s: On with IPTV, otherwise leave as it is. || 有電視服務就開，否則照舊。
b: Your brother's match stops freezing everyone else's evening. || 你兄弟睇波唔再累街坊。
on: Streams reach only those who asked. || 串流淨係俾要嘅人。
off: Streams go to the whole band. || 串流送俾成個頻段。`, [[/igs$/, `
w: IGMP snooping listens to devices joining and leaving groups, and builds a list of who wants which stream on this band. || IGMP 監聽會聽裝置加入同離開群組，記低呢個頻段邊個要邊個串流。`]]);

  T("isolate", /wl\d(\.\d)?\.isolate$/, "wall", { between: true }, `
w: Isolation stops Wi-Fi devices on this network talking directly to each other. Each can still reach the router and the internet. || 隔離令呢個網絡嘅 Wi-Fi 裝置唔可以直接傾偈，但路由器同上網照用。
n: Casting, Wi-Fi printing and local games between two of these devices stop. || 呢啲裝置之間嘅投影、Wi-Fi 打印同本地對戰會停。
x: A visitor's infected laptop scans the network and finds only the router. || 客人部中毒手提電腦掃描網絡，淨係搵到路由器。
u: On a network for strangers: guests, tenants, a waiting room. || 陌生人用嘅網絡：客人、租客、等候室。
l: Off on the home network, where devices need each other. || 屋企網絡唔好開，裝置要互相搵到。
m: Turning it on at home and then buying a new printer. || 屋企開咗，跟住買部新打印機。
s: Off at home, on for guests. || 屋企關，訪客開。
b: Your brother can no longer cast to your TV. This may be a feature. || 你兄弟投影唔到上你部電視，可能係好事。
on: Devices see only the router and the internet. || 裝置淨係見到路由器同互聯網。
off: Devices can reach each other. || 裝置可以互相連到。`);

  T("maxassoc", /\.maxassoc$/, "seats", {}, `
w: The number of seats on this network. A device that arrives when all are taken is refused until one leaves. || 呢個網絡嘅座位數。坐滿咗再嚟嘅會被拒絕，有人走先入到。
n: Nothing until the limit is met; then new arrivals cannot join, with no clear reason on their screen. || 未滿冇分別；滿咗新嚟嘅連唔到，螢幕又冇講原因。
x: A limit of 12 at a party: the 13th phone keeps spinning. || 派對設 12，第 13 部電話不停轉圈。
u: To cap a guest network so it cannot fill the radio. || 限住訪客網絡，唔好塞滿無線電。
l: Leave it high at home: plugs, lamps and TVs all take a seat. || 屋企留高：插頭、燈、電視都佔位。
m: Counting people instead of devices. One person brings three. || 計人唔計裝置，一個人有三部。
s: 128 at home, 10 to 20 for guests. || 屋企 128，訪客 10 至 20。
b: Your brother's smart lamp took the last seat, and he blames you. || 你兄弟盞智能燈坐咗最後一個位，佢賴你。
e: 20`);

  T("coex", /^wifi-band-extras\.wl\d\.coex$/, "channel", { coex: true }, `
w: On 2.4 GHz a 40 MHz channel covers most of the band. Coexistence makes the router drop to 20 MHz when it hears neighbours there. || 2.4 GHz 用 40 MHz 會蓋住大半個頻段。共存令路由器聽到鄰居就退返 20 MHz。
n: Off may raise a speed test and make everyone around slower, you included when they answer back. || 關咗測速可能高啲，但附近人人都慢，佢哋回應嗰陣你都慢。
x: Two routers insist on 40 MHz: they collide, and both can fall below what 20 MHz would give. || 兩部路由器都硬用 40 MHz，互撞，兩邊都可能慢過 20 MHz。
u: Keep it on anywhere with neighbours. || 有鄰居就開。
l: Off only in a truly lone house. || 真係得一間屋先關。
m: Copying a forum tip that says turn it off. || 跟討論區話關就關。
s: On. || 開。
b: Your brother found the forum tip. || 討論區貼士就係你兄弟搵返嚟。
on: Narrows itself when neighbours need room. || 鄰居要位就收窄。
off: Keeps the wide channel whatever the neighbours do. || 鄰居點都唔收窄。`);

  T("mbo", /^wifi-band-extras\.wl\d\.mbo$/, "steer", {}, `
w: MBO lets phones and the router swap notes: the phone says which bands it can use, the router says which is better. Good phones then move by themselves instead of being pushed. || MBO 令電話同路由器交換資訊：電話講識用邊啲頻段，路由器講邊個好。電話就會自己轉，唔使推。
n: Smoother band changes on phones that support it. || 支援嘅電話轉頻段順啲。
x: At the front door the phone reports weak 5 GHz, hears that 2.4 GHz has room, and moves before the call breaks. || 去到大門電話話 5 GHz 弱，知道 2.4 GHz 有位，通話未斷就轉咗。
u: With several bands or access points. || 有幾個頻段或無線點。
l: Off if one old gadget cannot join since. || 開咗有舊裝置入唔到就關。
m: Expecting old devices to obey. || 以為舊裝置會聽話。
s: On. || 開。
b: Your brother's phone finally listens to somebody. || 你兄弟電話終於肯聽人講。
on: Devices and router share band advice. || 裝置同路由器互通頻段建議。
off: Devices decide alone. || 裝置自己決定。`);

  T("powersave", /^wifi-band-extras\.wl\d\.powersave$/, "pulse", { sleep: true }, `
w: The radio rests when nobody on it is sending and wakes on the next request. || 冇人用嗰陣無線電休息，有人用先醒。
n: A little power saved, and a small delay on the first action after a quiet spell. || 慳少少電，靜咗一陣之後第一下會遲少少。
x: At 03:00 the radio dozes; the first tap at 07:00 takes a blink longer. || 凌晨三點打瞌睡，朝早七點第一下慢一眨眼。
u: In a home that is quiet for long hours. || 長時間冇人用嘅屋企。
l: Off for gaming or smart locks. || 打機或智能鎖就關。
m: Looking for a much smaller electricity bill. || 以為電費會平好多。
s: Off. || 關。
b: Your brother blames the first lost shot on it. || 你兄弟射失第一槍就賴佢。
on: The radio rests when idle. || 冇人用就休息。
off: The radio stays ready. || 一直準備好。`);

  T("rts", /^wifi-band-extras\.wl\d\.rts$/, "gauge", { packets: true }, `
w: For frames longer than this, a device first asks "may I send?" and waits for a yes. That prevents collisions between devices that cannot hear each other, at the cost of extra chatter. || 長過呢個數嘅訊框，裝置會先問「可唔可以送」，等到可以先送。避免互相聽唔到嘅裝置撞車，代價係多咗對話。
n: Lower values can calm a crowded network and slow a quiet one. || 低啲可以令擠迫網絡穩，但靜嘅網絡就慢。
x: Two phones at opposite ends cannot hear each other. At 500 they ask first and stop colliding. || 兩部電話喺兩頭互相聽唔到，設 500 佢哋會先問，唔再撞。
u: Only with many devices that cannot hear each other. || 淨係好多互相聽唔到嘅裝置。
l: 2347, which means off. || 2347 即係關。
m: Lowering it for speed. || 為咗快而調低。
s: 2347. || 2347。
b: Your brother never asks before he talks. His phone might. || 你兄弟講嘢從來唔問先，佢部電話可能會。
e: 500`);

  T("frag", /^wifi-band-extras\.wl\d\.frag$/, "packet", {}, `
w: Frames longer than this are cut into pieces, each confirmed separately. On a noisy link a lost small piece costs less than a lost large frame. || 長過呢個數嘅訊框會切開，逐件確認。雜訊大嗰陣，蝕一件細嘅平過蝕一大件。
n: Low values slow a clean link, because each piece adds overhead. || 乾淨連線設低會慢，因為每件都有額外成本。
x: A 1500 byte packet at 800 becomes two pieces and two confirmations. || 1500 位元組封包，設 800 就變兩件、兩次確認。
u: Next to a machine that makes constant radio noise. || 隔籬有機器不停出雜訊。
l: 2346, which means off. || 2346 即係關。
m: Setting 256 and wondering where the speed went. || 設咗 256 然後問速度去咗邊。
s: 2346. || 2346。
b: Your brother would also like his homework in smaller pieces. || 你兄弟都想功課切細啲。
e: 800`);

  T("wps", /^wifi-wps-macfilter\.(enable|wl\d\.wps)$/, "lock", { wps: true }, `
w: WPS lets a device join by a button press instead of the password. The button is only open for about two minutes, but the older PIN method can be guessed, which is why many people keep WPS off. || WPS 令裝置撳掣就入到，唔使密碼。按鈕得大約兩分鐘，但舊嘅 PIN 方法估得到，所以好多人都關。
n: Off, the button does nothing and printers must be given the password. || 關咗個掣冇反應，打印機要打密碼。
x: Press the router's button, press the printer's button within two minutes, and it joins. || 撳路由器個掣，兩分鐘內撳打印機個掣，就連到。
u: For one minute, to add a printer with no screen. || 開一分鐘，加部冇螢幕嘅打印機。
l: Off the rest of the time. || 其他時間關。
m: Leaving it on for years after adding one printer. || 加咗一部打印機之後開足幾年。
s: Off. || 關。
b: Your brother presses buttons. All of them. || 你兄弟見掣就撳，個個都撳。
on: The push button can let a device in. || 撳掣可以俾裝置入。
off: Only the password lets a device in. || 淨係密碼先入到。`);

  T("wps-pin", /^wifi-wps-macfilter\.pin$/, "card", { to: "wps" }, `
w: An eight digit number stored in the router. Whoever has it can ask for the Wi-Fi password through WPS. It is checked in two halves, so it is far weaker than eight digits sound. || 路由器入面嘅八位數。有佢就可以經 WPS 攞 Wi-Fi 密碼。佢分兩半檢查，所以弱過八位數聽落咁。
n: Nothing. It can be shown, not changed, here. || 冇變，呢度淨係可以顯示，改唔到。
x: Because it is checked in halves, at most about 11,000 guesses are needed instead of 100 million. || 因為分兩半檢查，最多大約試 11,000 次，唔係一億次。
u: Only if a device insists on a PIN. || 有裝置一定要 PIN 先用。
l: Keep WPS off and nobody can use this number. || WPS 關咗呢個數就冇人用到。
m: Writing it on the router for visitors. || 寫喺路由器面俾客人睇。
s: Never shared. || 永遠唔好分享。
b: Your brother guessed 12345670. Do not ask how many routers that opens. || 你兄弟估 12345670，唔好問開到幾多部路由器。`);

  T("macfilter", /^wifi-wps-macfilter\.wl\d\.mac(mode|list)$/, "macdoor", {}, `
w: Every Wi-Fi device has a hardware address (MAC). The filter checks it at the door. Addresses can be copied and many phones invent a new one, so it keeps honest devices out rather than determined people. || 每部 Wi-Fi 裝置都有硬件地址（MAC），過濾喺門口檢查。地址可以抄，好多電話又會自己變，所以擋到老實裝置，擋唔到有心人。
n: Devices on the wrong side of the list drop and see "cannot join". || 名單錯邊嘅裝置會斷，見到「無法加入」。
x: Block 00:00:5E:00:53:0A and that tablet is refused. With "allow only" and an empty list, everyone is refused. || 封鎖 00:00:5E:00:53:0A，嗰部平板就入唔到。揀「只准清單」但清單空，人人都入唔到。
u: To keep one known device off one band. || 想某部裝置唔入某個頻段。
l: Off as a main defence: use a good password. || 唔好當主要保安，用好密碼。
m: Switching to allow only before adding your own phone. || 未加自己電話就轉「只准清單」。
s: Off. || 關。
b: Your brother's phone has a random address. The list is not impressed, nor is he. || 你兄弟電話用隨機地址，清單唔認得佢，佢亦唔高興。
o[disabled]: The list is ignored. || 唔理清單。
o[allow]: Only listed devices may join, your own included. || 淨係清單上嘅入到，包括你自己。
o[deny]: Listed devices are refused, everyone else may join. || 清單上嘅入唔到，其他入到。
e: 00:00:5E:00:53:0A`);

  T("wifi-view", /^wifi-diagnostics\./, "gauge", { dash: true }, `
w: This belongs to this app's live Wi-Fi view, not to the radio. It changes what you see and how often, and no device ever notices. || 呢項屬於本程式嘅 Wi-Fi 即時畫面，唔係無線電。改嘅係你見到乜同幾密，裝置完全冇感覺。
n: Only the screen changes. || 淨係畫面變。
x: With -75 dBm as the weak line, a phone at -78 is marked weak and one at -62 is not. || 弱線設 -75 dBm，-78 嘅電話會標弱，-62 就唔會。
u: To make the view match your home. || 令畫面啱你屋企。
l: The defaults suit most homes. || 預設啱大部分屋企。
m: Thinking it improves the signal. It only judges it. || 以為會改善訊號，佢淨係評分。
s: 5 seconds, -75 dBm, ten devices. || 5 秒、-75 dBm、十部裝置。
b: Your brother appears at the top of the list. Screenshots exist. || 你兄弟榜首，有圖有真相。
on: Guest devices are counted. || 計埋訪客裝置。
off: Only home devices are counted. || 淨係計屋企裝置。
o[total]: Download and upload added together. || 下載加上載。
o[down]: Who receives the most. || 邊個收得最多。
o[up]: Who sends the most. || 邊個送得最多。
e: 5`, [[/weak$/, `
e: -75`], [/count$/, `
x: With ten listed, the eleventh busiest device is simply not shown; nothing is blocked. || 列十部，第十一部只係唔顯示，冇嘢被封。
e: 10`], [/refresh$/, `
x: At 5 seconds the bars move twelve times a minute; at 30 the router is asked twice a minute. || 5 秒一次，一分鐘郁十二次；30 秒一次，一分鐘問路由器兩次。`], [/rank|guests/, `
x: Lily's laptop uploads a film while a TV downloads one: the order changes with the direction you rank by. || Lily 部手提電腦上載緊套戲，電視下載緊套戲：睇邊個方向，排名就唔同。`]]);

  T("guest-on", /wl\d\.\d\.enabled$/, "wall", { guestnet: true }, `
w: A guest network is a second name on the same radio, with its own password. Visitors get the internet while your home stays behind a wall. || 訪客網絡係同一個無線電嘅第二個名，有自己密碼。客人有網上，你屋企喺牆後面。
n: One more name appears in the list. Turning it off drops only visitors. || 清單多咗個名；關咗淨係客人斷線。
x: Mia's friend joins "Maple-Guest", watches videos, and cannot see the NAS called cellar-nas. || Mia 朋友連「Maple-Guest」睇片，見唔到叫 cellar-nas 嘅 NAS。
u: For visitors, and for gadgets you do not trust much. || 俾客人，或者唔太信嘅裝置。
l: Off when nobody needs it; each extra name uses a little air. || 冇人用就關，每多個名都食少少空氣。
m: Putting your own printer on it and then not finding it. || 將自己打印機放上去，跟住搵唔到。
s: On when you have visitors, with intranet access off. || 有客人就開，唔俾入內聯網。
b: Your brother is moved to Guest. He calls it exile. || 你兄弟俾人搬去訪客網絡，佢話係流放。
on: Visitors can join this network. || 客人可以連。
off: The guest name is not on the air. || 冇呢個訪客名。`);

  T("guest-lan", /wl\d\.\d\.lan$/, "wall", { openWhen: "on" }, `
w: The wall between visitors and your home has a door. This setting is that door. Open, visitors can reach printers, file shares and cameras just like family. || 客人同你屋企之間幅牆有道門，呢項就係嗰道門。開咗客人好似屋企人咁連到打印機、檔案同鏡頭。
n: Visitors start or stop seeing home devices. Their internet does not change. || 客人見到或者見唔到屋企裝置，上網冇變。
x: Open: a visitor prints on your printer, and can also open the camera page at 198.51.100.30. || 開：客人可以用你打印機，亦打開到 198.51.100.30 嘅鏡頭頁。
u: For a house guest you trust, for a short time. || 信得過嘅住客，短時間用。
l: Off always otherwise. || 其他時間一律關。
m: Opening it so one person can print once, and forgetting. || 為咗人打印一次就開，之後唔記得。
s: Off. || 關。
b: Your brother asks for the door to be open. He is not a guest, he lives here. || 你兄弟要求開門，佢唔係客，佢住喺度。
on: Visitors can reach home devices. || 客人連到屋企裝置。
off: Visitors get only the internet. || 客人淨係有網上。`);

  T("guest-time", /wl\d\.\d\.expire$/, "pulse", { countdown: true }, `
w: A countdown for the whole guest network. When it ends the network switches itself off. || 成個訪客網絡嘅倒數，到時自己關。
n: At zero every visitor drops at once. || 歸零嗰刻所有客人一齊斷。
x: A dinner at 19:00 with 4 hours: at 23:00 the guest name is gone and nobody had to remember. || 19:00 食飯設 4 小時，23:00 訪客名就消失，唔使人記。
u: For a party or a one-day visitor. || 派對或者得一日嘅客人。
l: No limit for a gadget that lives on the guest network. || 有裝置長住訪客網絡就無限制。
m: Putting a smart plug there with a 1 hour limit. || 將智能插頭放上去仲設 1 小時。
s: 4 hours for a visit, No limit for gadgets. || 探訪 4 小時，裝置無限制。
b: Your brother's farewell arrives on time. || 你兄弟準時俾人送客。`, [], (v, l) => v === "0" ? ["The guest network stays until you turn it off.", "一直開到你關為止。"] : [`The guest network switches itself off after ${l.en}.`, `${l.yue}之後自己關。`]);

  T("guest-speed", /wl\d\.\d\.bw-/, "cap", {}, `
w: A speed limit for this whole guest network. However many visitors join, together they cannot take more than this share of the line. || 呢個訪客網絡嘅總速度上限。幾多客人都好，加埋唔可以多過呢個份額。
n: Visitors see a ceiling in speed tests; the home stays smooth. || 客人測速見到天花板，屋企照順。
x: On a 100 Mbit/s line, 20480 kbps down leaves about 80 Mbit/s for the family. || 100 Mbit/s 線，設 20480 kbps 下載，屋企仲有大約 80 Mbit/s。
u: When visitors stream during your work calls. || 你開會嗰陣客人睇片。
l: Off on a fast line with rare visitors. || 線快、客人少就關。
m: Typing 20 and giving visitors 20 kilobits. The unit is kbps. || 打 20，結果得 20 kbps。單位係 kbps。
s: A fifth of the line. || 條線嘅五分一。
b: Your brother on Guest measures it every hour. || 你兄弟喺訪客網絡每小時測一次。
on: The download and upload limits apply. || 用下載同上載上限。
off: Visitors may use the whole line. || 客人可以用晒條線。
e: 20480`, [[/bw-up$/, `
e: 5120
x: On a 20 Mbit/s upload line, 5120 kbps keeps a visitor's photo backup from freezing your call. || 20 Mbit/s 上載線，設 5120 kbps，客人備份相片唔會窒住你通話。`]]);

  T("guest-bridge", /wl\d\.\d\.brif$/, "wall", { bridge: true }, `
w: Chooses which internal network this guest name is plugged into. The home network means no separation at all; the separate ones each have their own addresses and wall. || 揀呢個訪客名接去邊個內部網絡。屋企網絡即係完全冇隔離；分開嘅各有自己地址同牆。
n: Devices drop and get an address from the chosen network. || 裝置會斷，再攞所選網絡嘅地址。
x: On Separate guest network 1 a visitor gets an address such as 203.0.113.20 and cannot see 198.51.100.x. || 分開訪客網絡 1，客人攞到例如 203.0.113.20，見唔到 198.51.100.x。
u: To keep visitors, tenants and gadgets in different rooms. || 客人、租客、裝置分開住。
l: Leave the separate choice as it is. || 分開嘅就留住。
m: Choosing the home network because the TV was not found. || 因為搵唔到電視就揀屋企網絡。
s: A separate network. || 分開嘅網絡。
b: Your brother is in network 3. It is for his own good. || 你兄弟喺網絡 3，為佢好。
o[br0]: Same network as home: no wall. || 同屋企一齊：冇牆。
o[br1]: The first separate network, behind its own wall. || 第一個分開網絡，自己一幅牆。
o[br2]: The second separate network, apart from home and from the first. || 第二個，同屋企同第一個都分開。
o[br3]: The third separate network, apart from all others. || 第三個，同所有都分開。`);

  T("guest-vlan", /^guest-pro\.vlan\.rules$/, "vlan", {}, `
w: A VLAN number is a coloured sticker on every packet. With stickers, guest traffic stays separate even when it shares one cable to a managed switch or a second access point. || VLAN 編號係每個封包嘅有色貼紙。有貼紙，訪客流量同一條線去管理型交換機或者第二部無線點都分得開。
n: Equipment that does not know the number drops those packets. || 唔識呢個編號嘅設備會掉咗封包。
x: Guests get number 101, gadgets 102. The switch in the attic sends 101 only to the attic access point. || 訪客 101、智能裝置 102，閣樓交換機淨係將 101 送去閣樓無線點。
u: With a managed switch or another access point. || 有管理型交換機或另一部無線點。
l: Empty with only this router. || 得呢部路由器就留空。
m: Using a number on the router that the switch was never told about. || 路由器用咗個編號，交換機從來冇設。
s: One number per guest network, between 2 and 4094. || 每個訪客網絡一個，2 至 4094。
b: Your brother asks what colour his sticker is. || 你兄弟問佢張貼紙咩色。
e: 101`);

  T("guest-subnet", /^guest-pro\.subnets$/, "pool", {}, `
w: Gives each separate guest network its own router address and its own range of addresses to hand out. || 俾每個分開嘅訪客網絡自己嘅路由器地址同派地址範圍。
n: Visitors reconnect with new addresses. Home addresses do not change. || 客人重連攞新地址，屋企地址冇變。
x: Guest 1 is 203.0.113.1 and hands out .2 to .254, while home stays on 198.51.100.x. || 訪客 1 係 203.0.113.1，派 .2 至 .254，屋企照用 198.51.100.x。
u: When a guest range clashes with an office VPN. || 訪客範圍同公司 VPN 撞。
l: Leave the ranges the firmware chose. || 留韌體揀嘅範圍。
m: Reusing the home range, so packets cannot tell which side to go to. || 用返屋企範圍，封包唔知去邊邊。
s: A different third number for each network. || 每個網絡第三個數字唔同。
b: Your brother wants an address ending in 007. || 你兄弟想要 007 結尾嘅地址。
e: 203.0.113.1`);

  T("portal", /^captive-portal\./, "welcome", {}, `
w: A welcome page catches the first web visit of each visitor. They see your message, tap to continue, and from then on the internet works as usual. || 歡迎頁會截住客人第一次上網。佢哋見到你嘅訊息，撳繼續，之後照常上網。
n: Visitors see a page first. Gadgets without a browser cannot tap and stay offline. || 客人會先見到一頁；冇瀏覽器嘅裝置撳唔到，會離線。
x: At a guest house a visitor joins, taps "Continue", and is asked again after 4 hours. || 民宿客人連線撳「繼續」，4 小時後再問。
u: In a shop, a guest house or a waiting room. || 舖頭、民宿、等候室。
l: Off at home. || 屋企關。
m: Turning it on for a network with a smart TV or speaker. || 有智能電視或喇叭嘅網絡都開。
s: Off. || 關。
b: Your brother reads the welcome page aloud in a funny voice. || 你兄弟用搞笑聲讀歡迎頁。
on: Visitors see the page before the internet. || 客人要先過呢頁。
off: Visitors go straight online. || 客人直接上網。
e: 30`, [
    [/network$/, `
w: Only one guest network shows the welcome page. This picks which; the others let visitors straight online. || 淨係一個訪客網絡有歡迎頁，呢項揀邊個，其他直接上網。
s: The network you print on the sign. || 你印喺告示嗰個網絡。`],
    [/session$/, `
w: How long a tap on "Continue" counts. When it runs out the page appears again. || 撳一次「繼續」有效幾耐，完咗再見到嗰頁。
s: 4 hours for a cafe, 1 day for a guest house. || 咖啡店 4 小時，民宿 1 日。`],
    [/idle$/, `
w: Signs a visitor out after this many quiet minutes, which frees their place. A phone asleep in a pocket is quiet too. || 靜咗幾多分鐘就登出，騰返個位。袋入面瞓緊嘅電話都算靜。
s: 30 minutes, or 0 for never. || 30 分鐘，0 即係唔登出。`]], (v, l) => /^wl/.test(v) ? [`The welcome page appears on ${l.en}.`, `歡迎頁出現喺 ${l.yue}。`] : v === "0" ? ["One tap lasts until the device has been away for a while.", "撳一次有效到裝置離開一段時間。"] : [`One tap is good for ${l.en}.`, `撳一次有效 ${l.yue}。`]);
};
