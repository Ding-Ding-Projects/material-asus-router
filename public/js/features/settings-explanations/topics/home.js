// What each home network, DNS, firewall, routing, priority and family setting really does. The line format is explained in ../topics.js.
import { maskSays } from "./internet.js";

export default (T) => {
  T("lan-address", /^lan\.(ip|mask)$/, "street", {}, `
w: The router's own house number inside your home, and how long the street is. Every device sends what is not for a neighbour to this number. || 路由器喺屋企入面嘅門牌，同條街有幾長。裝置唔係搵隔籬嘅嘢，全部交俾呢個號碼。
n: Everything reconnects, and bookmarks to the old router page stop working. || 全部裝置重連，舊嘅路由器頁書籤唔再通。
x: Moving Maple House from 198.51.100.1 to 203.0.113.1 fixes an office VPN that also uses 198.51.100.x. || 楓葉屋由 198.51.100.1 搬去 203.0.113.1，公司 VPN 都用 198.51.100.x 嘅衝突就解決。
u: When the home range clashes with a VPN or another router. || 屋企範圍同 VPN 或另一部路由器撞。
l: Leave it otherwise: devices with a fixed address are stranded by a move. || 其他情況唔好郁，固定地址嘅裝置會俾人遺下。
m: Choosing the address your modem already uses. || 揀咗數據機用緊嘅地址。
s: 198.51.100.1 with 255.255.255.0. || 198.51.100.1 配 255.255.255.0。
b: Your brother's hand-typed address from 2019 stops working. He blames 2019. || 你兄弟 2019 年手打嘅地址失靈，佢賴 2019 年。
e: 203.0.113.1`, [[/mask$/, `
w: The mask sets how many addresses belong to your home street. A bigger street holds more devices, all in one shouting distance of each other. || 遮罩決定屋企條街有幾多地址。街越大裝置越多，大家都聽到對方嗌。
m: A huge street for 30 devices. It gains nothing. || 30 部裝置用條好大嘅街，冇好處。`]], (v) => maskSays(v));

  T("lan-domain", /^lan\.domain$/, "name", { domain: true }, `
w: The family name added to every device at home, so you can type nas.home.lan instead of an address. || 屋企裝置嘅「姓氏」，可以打 nas.home.lan，唔使記地址。
n: New leases use it; devices learn it when they reconnect. || 新租約會用，裝置重連先知。
x: With home.lan, the NAS called cellar-nas answers at cellar-nas.home.lan. || 設 home.lan，叫 cellar-nas 嘅 NAS 喺 cellar-nas.home.lan 應。
u: When you have more than one or two devices you visit by name. || 有幾部裝置要用名搵。
l: Leave it if nobody types names. || 冇人打名就唔使理。
m: Using a real internet name you do not own, so that site stops opening at home. || 用咗人哋真正嘅網名，屋企開唔到嗰個網站。
s: home.arpa or home.lan. || home.arpa 或 home.lan。
b: Your brother wants cool.lan. It resolves to disappointment. || 你兄弟想要 cool.lan，解析出嚟係失望。
e: home.arpa`);

  T("dhcp-on", /^dhcp\.enabled$/, "pool", {}, `
w: DHCP is the receptionist that gives each arriving device an address, the way out and name servers. Without one, a device that has not been set by hand cannot use the network. || DHCP 係接待員，每部新嚟嘅裝置都派地址、出口同 DNS。冇佢，未手動設定嘅裝置用唔到網絡。
n: Off, things keep working until their lease ends, then drop one by one. || 關咗，租約未完仲用到，之後逐部斷。
x: Lily's new laptop joins and is given 198.51.100.64 in a moment. With it off the laptop says "no internet". || Lily 部新電腦一連就攞到 198.51.100.64；關咗就話「冇互聯網」。
u: Leave on. || 一直開。
l: Off only if another server on this network does the job. || 網絡上有另一個伺服器做先關。
m: Two receptionists at once, handing out clashing addresses. || 同時兩個接待員，派到撞地址。
s: On. || 開。
b: Your brother's phone keeps its address for a day, so he blames you tomorrow. || 你兄弟電話留得住地址一日，所以佢聽日先賴你。
on: Devices get an address by themselves. || 裝置自動攞地址。
off: Every address must be typed by hand. || 地址要逐部手打。`);

  T("dhcp-range", /^dhcp\.(start|end)$/, "pool", { range: true }, `
w: The first and last address the receptionist may give out. What lies outside the range is free for devices you number yourself. || 接待員可以派嘅頭同尾地址。範圍之外留俾你自己編號嘅裝置。
n: Too small, and the latecomers get no address at all. || 太細，遲到嘅攞唔到地址。
x: .100 to .200 serves 101 devices and leaves .2 to .99 for the printer, the NAS and the camera. || .100 至 .200 夠 101 部用，.2 至 .99 留俾打印機、NAS 同鏡頭。
u: When you keep fixed addresses by hand. || 有手動固定地址。
l: Leave it if every device is automatic. || 全部自動就唔使理。
m: A range that includes the router's own address or a hand-set printer. || 範圍包埋路由器自己或者手設嘅打印機。
s: .2 to .254, or .100 to .254 with fixed devices. || .2 至 .254，有固定裝置用 .100 至 .254。
b: Your brother gets the last address and calls it unfair. || 你兄弟攞到最後一個地址，話唔公平。
e: 198.51.100.100`, [[/end$/, `
e: 198.51.100.200`]]);

  T("lease", /^dhcp\.lease$/, "pulse", { lease: true }, `
w: How long an address is promised to a device. Around halfway the device asks again, and normally keeps it. || 地址應承俾裝置幾耐。過咗一半左右裝置會再問，通常照用返。
n: Very short means more chatter; very long means departed visitors keep addresses. || 太短對話多，太長走咗嘅客人霸住地址。
x: 86,400 seconds is one day: a visitor's address is free again a day after they leave. || 86,400 秒即一日：客人走咗一日地址就騰返。
u: Shorten where many visitors come and go. || 人來人往就縮短。
l: One day suits a home. || 屋企一日啱晒。
m: 120 seconds, and a chatty network for nothing. || 設 120 秒，白白多咗對話。
s: 86400. || 86400。
b: Your brother renews his lease on the sofa without asking. || 你兄弟張梳化自動續租，冇問過人。
e: 3600`);

  T("dhcp-extras", /^lan-pro\.(gateway|dns\d|dns-router|wins)$/, "dns", { hand: true }, `
w: Extra notes the receptionist hands out with each address: where the exit is and who answers names. || 接待員派地址時附帶嘅字條：出口喺邊、邊個答名。
n: Devices learn it when they reconnect. || 裝置重連先知。
x: An ad-filter box at 198.51.100.5 as first DNS: devices ask it instead of the router, and ads thin out. || 擋廣告小盒 198.51.100.5 做第一個 DNS：裝置問佢唔問路由器，廣告少咗。
u: With your own filter box or a second router. || 有自己過濾盒或第二部路由器。
l: Empty for nearly every home. || 大部分屋企留空。
m: Naming a box that is switched off at night. || 填咗夜晚會熄嘅機。
s: Empty. || 留空。
b: Your brother finds out the filter exists in one evening. || 你兄弟一晚就發現有過濾。
on: The router is listed as a name server as well. || 路由器都列做 DNS。
off: Only the servers above are given. || 淨係派上面嗰啲。
e: 198.51.100.5`, [[/gateway$/, `
w: The exit devices are told to use. It is normally the router itself; another address sends all their traffic there. || 話俾裝置知嘅出口，通常係路由器自己；填其他就全部流量去嗰度。
x: A lab where a second router at 198.51.100.2 does the filtering. || 實驗環境由 198.51.100.2 嘅第二部路由器過濾。
m: Typing an address nobody answers on: the whole home loses the internet. || 填咗冇人應嘅地址，全屋冇網。
e: 198.51.100.2`], [/dns2$/, `
w: The second name server devices may ask. Many devices use both at once, so it should filter the same way as the first. || 第二個 DNS。好多裝置兩個一齊用，所以過濾要同第一個一樣。
x: 198.51.100.5 filters and 1.1.1.1 does not, so half of the ads come back. || 198.51.100.5 有過濾、1.1.1.1 冇，廣告返咗一半。
e: 198.51.100.6`], [/wins$/, `
w: WINS is the 1990s way for Windows computers to find each other's names. Nothing modern asks for it. || WINS 係九十年代 Windows 電腦搵名嘅方法，現代裝置唔會問。
x: A museum PC with Windows 98 and an old file server. || 博物館級 Windows 98 同舊檔案伺服器。
e: 198.51.100.9`], [/dns-router$/, `
w: Adds the router itself to the list of name servers, so local names still work when you name your own servers. || 將路由器加入 DNS 清單，自己揀伺服器都仲識本地名。
m: Leaving it on with a filter box: devices may ask the router and dodge the filter. || 有過濾盒仲開，裝置會問路由器避過過濾。`]]);

  T("reserve", /^lan-pro\.(use-reserved|reservations)$/, "pool", { reserve: true }, `
w: A reservation is a name plate on one seat: whenever that device arrives, it gets the same address. The device itself stays on automatic. || 保留即係個位貼咗名牌：嗰部裝置每次嚟都攞同一個地址，裝置自己照用自動。
n: The device moves to its seat next time it reconnects. || 裝置下次重連先搬去個位。
x: The printer 00:00:5E:00:53:11 always gets 198.51.100.20, so the shortcut on Mia's desktop never breaks. || 打印機 00:00:5E:00:53:11 永遠係 198.51.100.20，Mia 桌面捷徑唔會斷。
u: For printers, NAS boxes and anything with a forwarded port. || 打印機、NAS 同有端口轉發嘅裝置。
l: Phones do not need it. || 電話唔使。
m: Reserving an address and also typing it into the device. || 保留咗又喺裝置手打多次。
s: On, with a handful of entries. || 開，幾項就夠。
b: Your brother reserves the best seat. It is only a number. || 你兄弟搶最好嗰個位，其實只係個數字。
on: The listed devices get their own address. || 清單裝置攞返自己地址。
off: The list is ignored. || 唔理清單。
e: 198.51.100.20`);

  T("jumbo", /^(lan-pro\.jumbo|ports\.jumbo-size)$/, "packet", { jumbo: true }, `
w: Wired packets are normally up to 1500 bytes. Jumbo frames allow about 9000, so big copies need fewer parcels, but every switch and device on the path must accept them. || 有線封包通常最大 1500 位元組，巨型訊框可以去到大約 9000，抄大檔包數少啲，但沿途每部交換機同裝置都要識。
n: Large copies use a bit less processor. A device that does not know them may stop answering on big transfers. || 抄大檔慳少少運算；唔識嘅裝置傳大檔會冇反應。
x: PC and cellar-nas both set to 9000 through one jumbo switch copy a film a little faster. || 電腦同 cellar-nas 都設 9000、經同一部識嘅交換機，抄套戲快少少。
u: Between a PC and a NAS that both support it. || 電腦同 NAS 兩邊都識。
l: Off with TVs, consoles and old switches. || 有電視、遊戲機、舊交換機就關。
m: Turning it on only at one end. || 淨係一邊開。
s: Off. || 關。
b: Your brother's console does not do jumbo, whatever he says about himself. || 你兄弟部機唔識巨型，無論佢自稱幾勁。
on: Large wired packets are allowed. || 容許大嘅有線封包。
off: Ordinary 1500 byte packets. || 普通 1500 位元組。
e: 9000`);

  T("lacp", /^lan-pro\.lacp$/, "lanes", { bond: true }, `
w: Two LAN ports act as one wider link to equipment that supports LACP. Each single connection still uses one cable; several at once share both. || 兩個 LAN 埠合成一條闊啲嘅連線，對方要支援 LACP。單一連線都係用一條線，幾個一齊先分得開。
n: Several people copying at once get more; one copy does not. || 幾個人一齊抄快啲，一個人抄冇分別。
x: cellar-nas on two ports serves two laptops at about 110 MB/s each instead of sharing one cable. || cellar-nas 用兩個埠，兩部電腦各有大約 110 MB/s，唔使爭一條線。
u: With a NAS or switch that has LACP set as well. || NAS 或交換機都設咗 LACP。
l: Off with ordinary devices in those ports. || 嗰兩個埠插普通裝置就關。
m: Turning it on while two ordinary PCs are plugged into those ports. || 兩個埠插緊普通電腦仲開。
s: Off without such equipment. || 冇呢類設備就關。
b: Your brother plugs two cables into one console, to be safe. || 你兄弟部遊戲機都想插兩條線。
on: Two ports work as one link. || 兩個埠當一條。
off: Every port is on its own. || 每個埠各自。`);

  T("dot", /^dns-pro\.dot-(enable|profile|servers)$/, "dns", { kind: "encrypt" }, `
w: An ordinary name lookup is a postcard anyone on the line can read. DNS over TLS puts it in a sealed envelope to the server you chose. || 普通查名好似明信片，沿途人人睇到。DNS over TLS 就入咗封好嘅信封，寄去你揀嘅伺服器。
n: Usually nothing. With Strict and a dead server, no name resolves. || 通常冇感覺；嚴格模式而伺服器死咗就乜名都查唔到。
x: The router asks cloudflare-dns.com on port 853 for example.com. The provider sees that a question was asked, not which. || 路由器喺 853 端口問 cloudflare-dns.com 關於 example.com，供應商知你有問，唔知問乜。
u: When you would rather the line could not read or change lookups. || 唔想條線睇到或者改到查詢。
l: Off if the provider's own pages need its DNS. || 供應商頁面要佢嘅 DNS 就關。
m: Strict with a misspelt server name: nothing opens. || 嚴格模式而伺服器名打錯，乜都開唔到。
s: On, Strict, two servers. || 開、嚴格、兩個伺服器。
b: Your brother believes this hides him from you. It does not: you own the router. || 你兄弟以為咁就瞞到你，唔會，路由器係你嘅。
on: Lookups leave the router sealed. || 查詢封好先出門。
off: Lookups leave as plain text. || 查詢明文出門。
o[0]: Tries sealed first and falls back to plain, so the internet keeps working. || 先試加密，唔得就明文，保持有網。
o[1]: Refuses to look anything up unsealed. || 冇加密就唔查。
e: 1.1.1.1:853`);

  T("dnssec", /^dns-pro\.dnssec/, "dns", { kind: "signed" }, `
w: DNSSEC puts a signature on name answers. The router checks it and throws away answers that were changed on the way. || DNSSEC 喺查名答案加簽名，路由器驗過，俾人改過嘅就掉。
n: Nothing on good days. A site with a broken signature stops opening. || 平日冇感覺；簽名壞咗嘅網站會開唔到。
x: A forged answer sends example.com to 203.0.113.66. The signature does not match, so the answer is dropped. || 假答案將 example.com 指去 203.0.113.66，簽名唔夾就掉咗。
u: With a name server that supports it. || 伺服器支援就開。
l: Off if your provider's servers break it and you use them. || 用供應商 DNS 而佢搞壞就關。
m: Blaming the website, when its signature expired. || 怪個網站，其實佢簽名過期。
s: On with a good public server. || 用好嘅公共伺服器就開。
b: Your brother's signature is also invalid. || 你兄弟嘅簽名一樣無效。
on: Answers are checked before use. || 答案驗過先用。
off: Answers are believed as they come. || 收到就信。`, [[/unsigned$/, `
w: Even a name that claims to be unsigned must show proof from above that it really is. This closes a trick where an attacker strips signatures. || 就算話自己冇簽名，都要上層證明真係冇，堵住有人拆走簽名嘅招數。
x: An attacker removes the signature from example.com. Without proof that it was never signed, the answer is refused. || 有人拆走 example.com 簽名，冇證明佢本身冇簽就唔收。
m: On with a name server that does not pass the proofs along. || 伺服器唔轉交證明仲開。`]]);

  T("rebind", /^dns-pro\.(rebind|forward-local)$/, "dns", { kind: "local" }, `
w: A trick web page can make an outside name point at 198.51.100.1, so your own browser attacks your router from inside. The router can refuse answers like that. || 惡意網頁可以令出面嘅名指去 198.51.100.1，令你瀏覽器由內攻擊路由器。路由器可以拒絕呢類答案。
n: Nothing, except for the rare service that does this on purpose, such as some media servers. || 冇感覺，除非有少數服務特登咁做，例如部分媒體伺服器。
x: evil.example.com answers 198.51.100.1. With the block on the answer is thrown away. || evil.example.com 答 198.51.100.1，開咗封鎖就掉。
u: Keep it on. || 一直開。
l: Off if a service you use needs outside names for home devices. || 有服務要用出面名連屋企裝置先關。
m: Turning it off for everything because of one app. || 因為一個程式就全關。
s: On. || 開。
b: Your brother clicks the page. This is why it is on. || 你兄弟會撳嗰頁，所以先要開。
on: Outside names may not point inside. || 出面嘅名唔准指入屋企。
off: Such answers are accepted. || 照收呢類答案。`, [[/forward-local$/, `
w: Names inside your own local domain belong at home. With this on, questions about them may also be sent out to the provider's name server. || 自己本地網域嘅名屬於屋企，開咗就連呢啲問題都會送去供應商。
x: Asking for cellar-nas.home.lan leaves the house and comes back as "never heard of it". || 問 cellar-nas.home.lan 會出街，返嚟話「冇聽過」。
u: When another server upstream knows your local names. || 上游有伺服器識你啲本地名。
l: Off in an ordinary home. || 普通屋企就關。
m: Turning it on by habit and telling the provider what your devices are called. || 慣性開咗，等於話供應商知你裝置叫乜。
s: Off. || 關。
on: Local questions may go upstream. || 本地問題可以去上游。
off: Local names stay at home. || 本地名留喺屋企。`]]);

  T("dns-director", /^dns-pro\.(director-|custom)/, "dns", { kind: "filter" }, `
w: DNS Director decides which name server answers a device, even if the device tries to use another. Filtering servers refuse names in their categories, so those sites never load. || DNS Director 決定邊個伺服器答某部裝置，就算裝置想用第二個。有過濾嘅伺服器拒絕某類名，嗰啲網站就載唔到。
n: A blocked site looks like a site that does not exist. || 被擋嘅網站好似唔存在。
x: The children's tablet uses CleanBrowsing Family; Mia's laptop has no filter. Both ask the same router. || 小朋友平板用 CleanBrowsing Family，Mia 電腦冇過濾，問嘅都係同一部路由器。
u: For a child's device, or an ad filter for everyone. || 小朋友裝置，或者全屋擋廣告。
l: Off if you trust every device to choose. || 信得過就關。
m: Filtering a work laptop that needs its own DNS. || 過濾埋要自己 DNS 嘅工作電腦。
s: No filter by default, a family filter per child. || 預設唔過濾，小朋友逐部用家庭過濾。
b: Your brother discovers 1.1.1.1. The router answers instead. || 你兄弟發現 1.1.1.1，但答佢嘅係路由器。
on: The chosen servers answer, whatever the device asks for. || 由揀好嘅伺服器答，裝置想問邊個都冇用。
off: Devices use any name server they like. || 裝置用咩都得。
e: 9.9.9.9
o[0]: The router answers in the usual way, with no filter. || 路由器照常答，冇過濾。
o[1]: OpenDNS Home, filtering that follows an OpenDNS account. || OpenDNS Home，跟 OpenDNS 戶口設定過濾。
o[2]: OpenDNS Family Shield, a ready-made adult content filter. || OpenDNS Family Shield，現成成人內容過濾。
o[3]: Yandex Safe, against dangerous sites. || Yandex Safe，擋危險網站。
o[4]: Yandex Family, against dangerous and adult sites. || Yandex Family，擋危險同成人網站。
o[5]: AdGuard Default, against ads and trackers. || AdGuard Default，擋廣告同追蹤。
o[6]: AdGuard Family, against ads, trackers and adult sites. || AdGuard Family，擋廣告、追蹤同成人。
o[7]: CleanBrowsing Family, the strictest of its filters. || CleanBrowsing Family，佢最嚴嗰個。
o[8]: CleanBrowsing Adult, against adult sites. || CleanBrowsing Adult，擋成人網站。
o[9]: CleanBrowsing Security, against dangerous sites. || CleanBrowsing Security，擋危險網站。
o[11]: The first server address you typed. || 你打嘅第一個地址。
o[12]: The second server address you typed. || 你打嘅第二個地址。
o[13]: The third server address you typed. || 你打嘅第三個地址。`, [[/devices$/, `
w: Exceptions to the default filter, one per device. A device in this list ignores the default and uses its own choice. || 預設過濾嘅例外，逐部裝置。清單裝置唔跟預設，用自己嗰個。
e: 00:00:5E:00:53:31`], [/custom/, `
w: A name server address of your own, for example an ad-filter box. It does nothing until a mode called Custom uses it. || 你自己嘅 DNS 地址，例如擋廣告盒。要有「自訂」模式用佢先生效。`]]);

  T("firewall", /^fw\.(enabled|ipv6)$/, "fire", {}, `
w: The firewall lets out what you ask for, lets answers back in, and drops everything nobody asked for. || 防火牆俾你要求嘅嘢出去，答案返嚟，冇人要求嘅就掉。
n: On, nothing you notice. Off, strangers can knock on your router directly. || 開咗冇感覺；關咗陌生人可以直接敲路由器。
x: 198.51.100.77 tries port 22 at Maple House. On: dropped. Off: the router has to face it. || 198.51.100.77 試楓葉屋 22 端口，開就掉，關就要路由器自己頂。
u: Keep it on. || 一直開。
l: Never off as a speed trick. || 唔好為快而關。
m: Turning it off to fix a game, instead of forwarding one port. || 為咗遊戲關防火牆，其實轉發一個端口就得。
s: On. || 開。
b: Your brother suggests turning it off. Your brother also leaves the front door open. || 你兄弟建議關，佢平時大門都唔鎖。
on: Unrequested traffic from outside is dropped. || 出面冇人要求嘅流量掉晒。
off: The wall is gone. || 冇咗幅牆。`, [[/ipv6$/, `
w: With IPv6 every device has an address of its own that the whole internet can aim at. This wall stands in front of all of them. || IPv6 每部裝置有自己地址，全世界都瞄得到，呢幅牆擋喺佢哋前面。
x: 2001:db8:bad::1 tries the camera at 2001:db8:50::30. On: dropped, unless you listed it. || 2001:db8:bad::1 試 2001:db8:50::30 嘅鏡頭，開就掉，除非你列咗。`]]);

  T("ping", /^fw\.ping$/, "fire", { ping: true }, `
w: Ping is a "hello?" that expects a "hello!". Answering shows that something lives at your address; staying silent does not make you invisible, only quieter. || Ping 係「喂？」等人答「喂！」。答咗就知呢個地址有嘢；唔答唔係隱形，只係靜啲。
n: Nothing at home. From outside, a ping test to you answers or not. || 屋企冇感覺；喺出面 ping 你有或者冇回應。
x: A monitoring service pings 203.0.113.25 to see whether the line is up. || 監察服務 ping 203.0.113.25 睇條線好唔好。
u: When you use a monitor from outside, or a tunnel provider insists. || 有出面監察，或者隧道供應商要求。
l: Off otherwise. || 其他情況關。
m: Believing silence is protection. || 以為靜就係保護。
s: Off. || 關。
b: Your brother does not answer either. He is also still there. || 你兄弟都唔應人，但佢一樣喺度。
on: The router answers hellos from outside. || 路由器會答出面。
off: Hellos from outside are ignored. || 唔理出面。`);

  T("dos", /^fw\.dos$/, "fire", { flood: true }, `
w: Drops bursts of connection attempts that look like a flood, so the router keeps time for real visitors. || 好似洪水嘅連線嘗試會掉，路由器留時間俾正常訪客。
n: Nothing usually. Some games and file sharing open so many connections that they look like a flood too. || 通常冇感覺；有啲遊戲同檔案分享開太多連線會俾人當洪水。
x: 400 knocks in one second from 198.51.100.77 are cut; a page that opens 12 connections passes. || 198.51.100.77 一秒敲 400 次會截；開 12 條連線嘅網頁過到。
u: On for most homes. || 大部分屋企開。
l: Off while testing a game that stutters. || 測試窒嘅遊戲時關。
m: Expecting it to stop an attack that already fills the line before the router. || 以為擋到已經塞滿條線嘅攻擊。
s: On. || 開。
b: Your brother's questions arrive at flood rate. There is no switch for that. || 你兄弟啲問題好似洪水，呢樣冇得關。
on: Floods of attempts are thinned out. || 洪水式嘗試會截走。
off: Every attempt is handled. || 每次都處理。`);

  T("forward", /^fw\.forwarding$/, "door", {}, `
w: Port forwarding cuts a numbered door in the wall that leads to one device. Whoever on the internet knocks on that number reaches that device. || 端口轉發喺牆開一道有編號嘅門通去某部裝置，互聯網任何人敲呢個號碼都去到嗰部。
n: Off, every forwarded service stops being reachable from outside. || 關咗，所有轉發嘅服務出面都去唔到。
x: Door 25565 leads to the game server at 198.51.100.40. A friend connects to 203.0.113.25:25565. || 25565 號門通去 198.51.100.40 嘅遊戲伺服器，朋友連 203.0.113.25:25565。
u: For one service that friends must reach. || 朋友要連到嘅單一服務。
l: Off when a VPN would do. || VPN 搞得掂就關。
m: Forwarding the camera or the router page. Use a VPN for those. || 轉發鏡頭或路由器頁，呢啲應該用 VPN。
s: Off, or a few doors you can name. || 關，或者幾道你講得出用途嘅門。
b: Your brother wants door 80, for "reasons". || 你兄弟想要 80 號門，話「有原因」。
on: The listed doors are open. || 清單上嘅門開住。
off: All of these doors are shut. || 所有呢啲門都關。`);

  T("dmz", /^routing\.dmz$/, "door", { all: true }, `
w: DMZ sends every unrequested knock, on every number, to one device. That device stands outside the wall and must protect itself. || DMZ 將所有冇人要求嘅敲門、任何號碼，都送去一部裝置。嗰部等於企喺牆外，要自己保護自己。
n: That one device can be reached from the whole internet. || 嗰部裝置全世界都去到。
x: Set to 198.51.100.40, a knock on port 22, 80 or 3389 all land on it. || 設 198.51.100.40，敲 22、80、3389 都落佢度。
u: For a second firewall that you trust. || 俾你信得過嘅第二部防火牆。
l: Empty in almost every home. || 差唔多所有屋企留空。
m: Pointing it at a games console because a forum said so. || 討論區話就指去遊戲機。
s: Empty. || 留空。
b: Your brother volunteers his PC. It has 340 unread update reminders. || 你兄弟自薦部電腦，有 340 個未裝更新。
e: 198.51.100.40`);

  T("upnp", /^routing\.(upnp|natpmp)$/, "ask", {}, `
w: Programs at home may ask the router to open a door for them, and the router does so without asking you. || 屋企程式可以叫路由器幫佢開門，路由器照做，唔使問你。
n: Consoles stop reporting a strict NAT, and any program at home has the same power. || 遊戲機唔再話嚴格 NAT，但屋企任何程式都有同樣權力。
x: A console asks for 3074; the door opens and closes when the console is done. || 遊戲機要 3074，開門，用完關返。
u: With consoles and peer-to-peer calls. || 有遊戲機同點對點通話。
l: Off if you open doors by hand. || 自己開門就關。
m: On with cheap cameras that open themselves to the world. || 開住，平價鏡頭自己向全世界開門。
s: On for consoles, with "only for itself" on. || 有遊戲機就開，連「淨係為自己」一齊開。
b: Your brother's console has better manners: it asks. || 你兄弟部遊戲機仲有禮貌，識得問。
on: Programs may open doors. || 程式可以開門。
off: Only you open doors. || 淨係你可以開。`, [[/natpmp$/, `
w: NAT-PMP is a small, simple cousin of UPnP that some Apple software and torrent programs use to ask for a door. || NAT-PMP 係 UPnP 簡單版，部分 Apple 軟件同下載程式用嚟要求開門。`]]);

  T("upnp-rules", /^routing\.upnp-/, "ask", { rules: true }, `
w: House rules for the doors that programs open by themselves. || 程式自己開門嘅家規。
n: Old doors are tidied away, or one device is stopped from opening doors for another. || 舊門會執走，或者裝置唔可以幫第二部開門。
x: With clean-up at 600 seconds above 20 doors, the 21 doors left by old games shrink within ten minutes. || 每 600 秒、多過 20 道就清，舊遊戲留低嘅 21 道門十分鐘內會少返。
u: With UPnP on. || 開咗 UPnP。
l: They do nothing while UPnP is off. || UPnP 關咗冇作用。
m: Clearing so often that a long game loses its door. || 清得太密，長局遊戲冇咗道門。
s: Only for itself on, clean-up on, 600 seconds, 20 doors. || 淨係為自己開、清理開、600 秒、20 道。
b: Your brother has never closed a door in his life. Finally, a setting for that. || 你兄弟一世未關過門，終於有設定幫佢。
on: This rule is kept. || 執行呢條規矩。
off: This rule is not kept. || 唔執行。
e: 600`, [[/secure$/, `
w: A program may open a door only to the device it runs on, so one infected gadget cannot open a door to your NAS. || 程式淨係可以開門去自己嗰部裝置，中毒裝置開唔到門去你 NAS。
x: A camera at .30 asks for a door to cellar-nas at .10: refused. || .30 嘅鏡頭要求開門去 .10 嘅 cellar-nas，拒絕。
on: A device opens doors only to itself. || 裝置淨係開門去自己。
off: A device may open doors to others. || 裝置可以開門去其他裝置。`], [/threshold$/, `
x: With 20, nothing is cleared while 20 or fewer doors exist. || 設 20，20 道或以下都唔清。
e: 20`]]);

  T("trigger", /^routing\.trigger/, "ask", { trigger: true }, `
w: A trigger is a door with a doorbell: it opens inwards only after a device at home has gone out through a certain number, and shuts again later. || 觸發係有門鈴嘅門：屋企裝置先由某個號碼出去，門先向內開，之後關返。
n: An old service starts working without a door left open all day. || 舊服務用到，又唔使成日開住門。
x: A device sends to port 6667; the router opens 113 to it for a while. || 裝置送去 6667，路由器暫時開 113 俾佢。
u: For old programs that answer on a different port. || 舊程式用另一個端口回應。
l: Off for modern games and calls. || 新遊戲、通話就關。
m: Two devices using the same trigger: only one gets the door. || 兩部裝置用同一個觸發，得一部攞到門。
s: Off. || 關。
b: Your brother is easily triggered. The router needs a rule. || 你兄弟一觸即發，路由器要有規則先會。
on: Triggers open doors while in use. || 用緊先開門。
off: No triggered doors. || 冇觸發門。
e: 6667`);

  T("alg", /^(routing\.(pptp|l2tp|ipsec|rtsp|h323|sip)|firewall-internals\.(sip|ftp|pptp|rtsp|h323))$/, "ask", { helper: true }, `
w: Some old protocols write addresses inside their messages, which NAT does not normally read. A helper reads along and fixes them so the conversation gets through. || 有啲舊協定將地址寫喺訊息入面，NAT 平時唔睇。助手會跟住睇同改，令對話過到。
n: One kind of call, VPN or camera starts or stops working; everything else is unaffected. || 某種通話、VPN 或鏡頭通咗或斷咗，其他冇影響。
x: An internet phone at 198.51.100.60 writes its private address in the invitation; the helper replaces it with 203.0.113.25. || 198.51.100.60 嘅網絡電話喺邀請寫私人地址，助手換成 203.0.113.25。
u: When that one protocol fails through the router. || 嗰個協定過唔到路由器。
l: Off when the service says it handles NAT by itself, as most modern ones do. || 服務自己識處理 NAT 就關，新嘅多數識。
m: Leaving the SIP helper on when calls have one-way sound. || 通話單邊有聲仲開 SIP 助手。
s: Leave as delivered; switch off one when that service misbehaves. || 照出廠，邊個出事關邊個。
b: Your brother has one-way sound by nature. || 你兄弟天生單邊有聲。
on: The router helps this protocol through. || 路由器幫呢個協定過。
off: The protocol must manage by itself. || 協定自己搞掂。`, [
    [/sip$/, `
w: SIP sets up internet phone calls and writes addresses in its messages. The helper rewrites them so sound finds its way back. || SIP 建立網絡電話，訊息寫住地址，助手改寫令聲音搵到路返。`],
    [/ftp$/, `
w: Active FTP asks the server to call the client back on a new port. The helper reads that request and lets the call in. || 主動 FTP 叫伺服器打返嚟新端口，助手睇到就俾入。
x: A client says "call me on 5001"; the helper opens 5001 for that transfer only. || 用戶端話「打 5001」，助手淨係為呢次開 5001。`],
    [/pptp$/, `
w: PPTP is an old VPN with a second, unusual stream beside its connection. Without help NAT cannot tell whose stream it is. || PPTP 係舊 VPN，連線旁邊有條特別嘅流，冇幫手 NAT 分唔到係邊個。
x: Two laptops calling the same old office VPN are told apart. || 兩部電腦連同一個舊公司 VPN 都分得開。`],
    [/l2tp$/, `
w: L2TP is a tunnel many office VPNs use, usually inside IPsec. Passthrough lets a device at home open one. || L2TP 係好多公司 VPN 用嘅隧道，通常喺 IPsec 入面，穿透令屋企裝置開到。
x: Lily's work laptop opens its L2TP tunnel from the kitchen. || Lily 工作電腦喺廚房開到 L2TP。`],
    [/ipsec$/, `
w: IPsec protects whole packets, which can confuse NAT. Passthrough lets such a tunnel from a device at home get out and back. || IPsec 保護成個封包，會搞亂 NAT，穿透令屋企裝置嘅隧道出入到。
x: A work laptop brings up its IPsec tunnel to 198.51.100.9. || 工作電腦連到 198.51.100.9 嘅 IPsec。`],
    [/rtsp$/, `
w: RTSP is the remote control of many cameras and streams; the pictures come on other ports that were agreed inside it. The helper lets those in. || RTSP 係好多鏡頭嘅遙控，畫面行入面傾好嘅另一個端口，助手俾佢入。
x: A phone outside views the garden camera's stream. || 出面電話睇花園鏡頭。`],
    [/h323$/, `
w: H.323 is the video-conference language of the 1990s, with addresses buried in its messages. The helper digs them out. || H.323 係九十年代視像會議語言，地址埋喺訊息，助手挖出嚟改。
x: An old meeting-room unit calls another old meeting-room unit. || 舊會議室機打俾另一部舊會議室機。`]]);

  T("pppoe-relay", /^routing\.pppoe-relay$/, "card", { to: "isp" }, `
w: Passes a PPPoE sign-in from a device at home straight to the provider, so that device gets a line of its own. || 將屋企裝置嘅 PPPoE 登入直接交俾供應商，等嗰部有自己條線。
n: Nothing, unless a device tries to sign in itself. || 冇感覺，除非有裝置自己登入。
x: A second router at home signs in with its own account from the same provider. || 屋企第二部路由器用同一供應商另一個戶口登入。
u: When the provider sold you two sign-ins. || 供應商賣咗兩個登入俾你。
l: Off otherwise. || 其他情況關。
m: Turning it on with one account and losing the main line. || 得一個戶口仲開，主線斷咗。
s: Off. || 關。
b: Your brother asks for his own internet. The bill would be his, too. || 你兄弟想要自己條線，張單都係佢嘅。
on: Sign-ins from home devices are passed on. || 轉交裝置嘅登入。
off: Only the router signs in. || 淨係路由器登入。`);

  T("static-route", /^routing\.static/, "route", {}, `
w: A signpost: "for that network, go through that machine". The router normally knows only home and the exit. || 路牌：「去嗰個網絡，經嗰部機」。路由器平時淨係識屋企同出口。
n: A network behind another machine becomes reachable; a wrong sign leads into a wall. || 另一部機後面嘅網絡去到；路牌錯就撞牆。
x: 192.0.2.0/24 sits behind the workshop router at 198.51.100.2. The sign says: go via 198.51.100.2. || 192.0.2.0/24 喺工場路由器 198.51.100.2 後面，路牌寫經 198.51.100.2。
u: With a second router or a VPN box at home. || 有第二部路由器或 VPN 盒。
l: Off with one router. || 得一部就關。
m: A gateway that is not on your own home network. || 閘道唔喺自己屋企網絡。
s: Off. || 關。
b: Your brother follows signs the way he follows advice. || 你兄弟跟路牌好似聽勸咁。
on: The signs in the list are used. || 用清單路牌。
off: The list is ignored. || 唔理清單。
e: 192.0.2.0/24`);

  T("fw-log", /^firewall-pro\.log$/, "logs", {}, `
w: Writes the firewall's decisions into the system log, one line for each packet. Useful for a few minutes, noisy for ever. || 防火牆每個決定寫一行入系統記錄，用幾分鐘好有用，長開就好嘈。
n: The log fills quickly and older lines fall out. || 記錄好快滿，舊嘅唔見。
x: With Dropped: "DROP from 198.51.100.77 to port 22" appears each time somebody knocks. || 揀丟棄：有人敲門就出現「DROP 198.51.100.77 → 22」。
u: While hunting one fault. || 追查問題嗰陣。
l: None the rest of the time. || 其他時間無。
m: Both, for a month, and then no room for real errors. || 兩樣都記一個月，真正錯誤冇位寫。
s: None. || 無。
b: Your brother appears in "accepted". Barely. || 你兄弟喺「接受」嗰邊，僅僅過到。
o[none]: Nothing is written. || 唔寫。
o[accept]: Packets that were let through are written. || 寫放行嘅。
o[drop]: Packets that were stopped are written. || 寫截停嘅。
o[both]: Every decision is written. || 全部都寫。`);

  T("web-filter", /^firewall-pro\.(url|keyword)\.(enable|list)$/, "dns", { kind: "words" }, `
w: Stops pages whose address contains one of your words. It can only read what is visible, so on encrypted sites it depends on the name, not the page. || 地址有你寫嘅字就擋。佢淨係睇到見得到嘅嘢，加密網站靠個名，唔係靠內容。
n: A blocked page does not load, and no reason is shown. || 被擋嘅頁載唔到，冇講原因。
x: "ads.example.com" also stops "new-ads.example.com", because the word is inside it. || 「ads.example.com」連「new-ads.example.com」都擋，因為包含。
u: For a few exact sites. || 擋幾個指定網站。
l: Off as a family filter; DNS Director does that better. || 想做家庭過濾，用 DNS Director 好啲。
m: A short word such as "ad", which also hits "download" and "loading". || 用好短嘅字「ad」，連 download、loading 都中。
s: Off, or a short list of full names. || 關，或者短短一張全名清單。
b: Your brother tests every synonym. || 你兄弟會試晒所有同義詞。
on: The words in the list are blocked. || 擋清單嘅字。
off: The list is ignored. || 唔理清單。
e: ads.example.com`, [[/keyword/, `
w: Like the website filter, but for any word in the address. It is the blunter of the two. || 同網站過濾相似，但地址任何字都算，鈍啲。
x: The word "casino" stops example.com/casino as well as casino.example.com, where the address can be read. || 「casino」擋 example.com/casino 同 casino.example.com（地址睇得到先得）。
e: casino`]]);

  T("filter-time", /^firewall-pro\.(url|keyword|services)\.(days|time2?)$/, "week", { filter: true }, `
w: When this filter is awake. Outside the chosen days and hours it does nothing at all. || 呢個過濾幾時醒，揀咗嘅日子時間之外完全唔做嘢。
n: At the edge of the window blocked things open or close. || 去到時間邊界，被擋嘅嘢會開或關。
x: Monday to Friday, 16:00 to 18:00: homework hours only. || 星期一至五 16:00 至 18:00，淨係功課時間。
u: When a filter should only work part of the time. || 淨係部分時間要過濾。
l: All days and the whole day, if it should always work. || 想成日有效就全日全週。
m: An end before the start, or a wrong router clock. || 完早過開始，或者路由器時鐘錯。
s: Every day, 00:00 to 23:59. || 每日 00:00 至 23:59。
b: Your brother is suddenly productive at 18:01. || 你兄弟 18:01 突然好勤力。
e: 16001800`, [[/days$/, `
x: With Monday to Friday on, the weekend is free from Saturday 00:00. || 開星期一至五，星期六 00:00 起自由。
e: 0111110`], [/time2$/, `
w: A second window on the same days, for a filter that should sleep over lunch. || 同一日第二段時間，想中午停一停用。
x: 08:00 to 12:00 and again 13:00 to 17:00. || 08:00 至 12:00，再 13:00 至 17:00。
e: 13001700`]]);

  T("services", /^firewall-pro\.services\.(enable|default|rules|icmp)$/, "fire", { out: true }, `
w: This wall faces outwards: it decides what devices at home may open to the internet. || 呢幅牆向外：決定屋企裝置可以開咩去互聯網。
n: Some apps stop, and it is rarely obvious why. || 有啲程式停咗，好難估點解。
x: Default Accept with one rule "camera 198.51.100.30, any port, drop": the camera can no longer phone home. || 預設接受，加一條「198.51.100.30 鏡頭任何端口丟棄」，鏡頭打唔返廠。
u: To keep one gadget off the internet. || 想某件裝置唔上網。
l: Off unless you enjoy testing. || 唔鍾意測試就關。
m: Default Drop with no rules, which takes the whole home offline. || 預設丟棄又冇規則，全屋冇網。
s: Off, or default Accept with a few rules. || 關，或者預設接受加幾條。
b: Your brother becomes rule number one. || 你兄弟榮升第一條規則。
on: The outgoing rules are applied. || 執行外出規則。
off: Devices may open what they like. || 裝置任開。
o[DROP]: Anything without a rule is stopped. || 冇規則就截。
o[ACCEPT]: Anything without a rule passes. || 冇規則就過。
e: 198.51.100.30`, [[/icmp$/, `
w: ICMP carries pings and error notes. The chosen kinds are filtered on their way out. || ICMP 載 ping 同錯誤通知，揀咗嘅會喺外出時過濾。
x: With echo-request chosen, devices at home cannot ping the outside. || 揀 echo-request，屋企裝置 ping 唔到出面。
m: Filtering "destination-unreachable", which breaks large packets and is hard to find. || 過濾 destination-unreachable，大封包會壞，好難查。
s: Nothing chosen. || 乜都唔揀。
e: echo-request
o[echo-request]: The "hello?" of a ping. || ping 嘅「喂？」。
o[echo-reply]: The answer to a ping. || ping 嘅回應。
o[destination-unreachable]: The note that something cannot be delivered, or is too large. || 送唔到或者太大嘅通知。
o[time-exceeded]: The note traceroute is built on. || traceroute 靠嘅通知。
o[redirect]: The advice to use another route. || 叫你行第二條路。`]]);

  T("ipv6-allow", /^firewall-pro\.ipv6\.rules$/, "door", { v6: true }, `
w: The list of IPv6 doors that may be opened from outside. With IPv6 no forwarding is needed: the outside aims at the device, and this list lets the knock through. || 可以由出面開嘅 IPv6 門清單。IPv6 唔使轉發，出面直接瞄裝置，呢張清單放行。
n: A listed service becomes reachable over IPv6. || 清單服務用 IPv6 去到。
x: Allow TCP 443 to 2001:db8:50::10 and the web page on cellar-nas opens from outside. || 准 TCP 443 去 2001:db8:50::10，cellar-nas 網頁出面開到。
u: For one service on one device. || 一部裝置一個服務。
l: Empty in most homes. || 大部分留空。
m: Leaving the device empty, which means every device. || 裝置留空，即係全部。
s: Empty. || 留空。
b: Your brother has 18 quintillion addresses and wants a door on each. || 你兄弟有千億億個地址，個個都想開門。
e: 2001:db8:50::10`);

  T("conntrack", /^firewall-internals\.ct-/, "seats", { table: true }, `
w: The router keeps a table of every conversation in progress, so answers find their way home. This sets how many rows it has, or how long a silent row is kept. || 路由器有張表記住所有進行中嘅對話，答案先搵到路返。呢項係幾多行，或者靜咗嘅行留幾耐。
n: When the table is full, new pages and apps fail to open while old ones work. || 表滿嗰陣新頁新程式開唔到，舊嘅照用。
x: A torrent program with 3,000 peers fills 3,000 rows. With room for 300,000 nobody else notices. || 下載程式連 3,000 人就佔 3,000 行，有 300,000 行冇人覺。
u: When the table viewer shows it close to full. || 表快滿先改。
l: The defaults suit nearly every home. || 預設啱差唔多所有屋企。
m: Very short timeouts, which cut quiet connections such as remote desktops. || 超時太短，遙距桌面之類嘅靜連線會斷。
s: The firmware's own value. || 韌體預設。
b: Your brother's downloads take up rows like coats on chairs. || 你兄弟啲下載好似外套咁霸位。
e: 300000`, [[/tcp$/, `
w: TCP conversations pass through stages. Each number here is how many seconds a silent one is remembered in that stage. || TCP 對話有階段，每個數係嗰個階段靜咗留幾多秒。
x: Established 1200: a silent open connection is forgotten after 20 minutes. || 已建立 1200：靜咗 20 分鐘就忘記。
e: 0 1200 120 60 120 120 10 60 30 0`], [/udp$/, `
w: UDP has no goodbye, so the router just waits. The first number is used until an answer arrives, the second once both sides have spoken. || UDP 冇講再見，路由器淨係等。第一個數未有回應用，第二個兩邊都講過話用。
x: 30 and 180: a game that speaks every second is never forgotten. || 30 同 180：每秒講嘢嘅遊戲唔會被忘記。
e: 30 180`]]);

  T("loopback", /^firewall-internals\.loopback$/, "door", { loop: true }, `
w: Lets a device at home use your public name or address and still arrive at your own server, as if it had gone outside and come back. || 令屋企裝置用公開名或地址都去到自己伺服器，好似出去再返入嚟。
n: A bookmark that works outside also works on the sofa. || 出面用到嘅書籤喺梳化都用到。
x: maple.example.com opens cellar-nas from the cafe and from the sofa. || maple.example.com 喺咖啡店同梳化都開到 cellar-nas。
u: With a forwarded service and a public name. || 有轉發服務同公開名。
l: It does nothing without forwarding. || 冇轉發冇作用。
m: Testing a forward from home with it off and concluding that the forward is broken. || 關咗喺屋企測試轉發，就話壞咗。
s: On. || 開。
b: Your brother leaves and comes back through the same door without noticing. || 你兄弟出門即刻返入嚟，自己都唔知。
on: Home devices may use the public address. || 屋企可以用公開地址。
off: Public addresses only work from outside. || 公開地址淨係出面用到。`);

  T("traffic-history", /^firewall-internals\.(rstats|cstats)/, "logs", { chart: true }, `
w: The router counts bytes and keeps totals, so you can see what a month used. || 路由器數位元組同記總數，睇到一個月用幾多。
n: Graphs fill over days; after a power cut, some may be missing. || 圖會慢慢有；停電可能缺少少。
x: Counter day 15 matches a plan that renews on the 15th, so the total equals the bill. || 計數日設 15，同 15 號續期嘅計劃夾，總數等於張單。
u: With a data cap, or curiosity. || 有流量上限或者好奇。
l: Off to save a little memory. || 想慳少少記憶體就關。
m: Saving every hour to router flash, which wears it for nothing. || 每小時存入快閃記憶體，白白磨損。
s: On, saved once a day. || 開，一日存一次。
b: Your brother's column is the tall one. || 最高嗰條就係你兄弟。
on: Traffic is counted. || 有計數。
off: Traffic is not counted. || 冇計數。
e: 15
o[]: Kept in memory only, lost at a restart. || 淨係記憶體，重開就冇。
o[*nvram]: Kept in the small settings memory, which is precious. || 放設定記憶體，位好珍貴。
o[/jffs/]: Kept on the internal storage, across restarts. || 放內部儲存，重開仲喺度。`, [[/cstats/, `
w: Counts each device separately, which is what the per-device history is drawn from. || 逐部裝置分開數，裝置歷史圖就靠佢。
x: The TV used 41 GB this week and the thermostat 12 MB. || 電視今個星期 41 GB，恆溫器 12 MB。`], [/path/, `
w: Where the totals live. Memory forgets at a restart; the JFFS area remembers. || 總數放喺邊：記憶體重開就忘記，JFFS 記得。`], [/day/, `
w: The day of the month when the monthly total starts again from zero. || 每月幾號由零計起。`]], (v, l) => [`The totals are written down ${l.en.toLowerCase().replace("1 hours", "1 hour")}; a power cut loses at most that much.`, `${l.yue}寫低一次總數，停電最多蝕咁多。`]);

  T("aiprotection", /^aiprotection\./, "fire", { guard: true }, `
w: A guard from Trend Micro inside the router that compares traffic with lists of known dangers. It needs the Trend Micro terms to be accepted on the router, and shares some traffic information with that company. || 路由器入面 Trend Micro 嘅守衛，將流量同已知危險名單比較。要喺路由器接受 Trend Micro 條款，而且會同佢分享部分流量資料。
n: A blocked page shows a warning or does not load; routers without much power may slow a little. || 被擋嘅頁會警告或載唔到；弱機會慢少少。
x: Lily taps a fake parcel link to bad.example.com; the page is stopped before it loads. || Lily 撳咗假包裹連結 bad.example.com，未載入就截停。
u: When less careful people share the network. || 屋企有人唔小心。
l: Off if you do not want traffic information shared, or need every bit of speed. || 唔想分享流量資料或者要盡快就關。
m: Thinking it replaces updates on the devices. || 以為唔使更新裝置。
s: On for families. || 有屋企人就開。
b: Your brother wins a prize every day. The guard has seen the prize. || 你兄弟日日中獎，守衛見過嗰個獎。
on: This protection is working. || 保護運作中。
off: This protection is not working. || 冇運作。`, [
    [/sites$/, `
w: Compares each site's address with a list of sites known for malware or fake sign-in pages, and stops the visit. || 網站地址同已知惡意或假登入頁名單比較，中咗就截。`],
    [/ips$/, `
w: Intrusion prevention looks at the shape of the traffic in both directions, and drops patterns that match known attacks on devices. || 入侵防禦睇兩個方向流量嘅形狀，似已知攻擊就掉。
x: A crafted request aimed at an old camera's known weakness is dropped on the way in. || 針對舊鏡頭已知弱點嘅請求入嚟時掉咗。`],
    [/infected$/, `
w: Watches for devices at home that call known control servers of attackers, blocks the call and tells you which device it was. || 留意屋企裝置有冇打去攻擊者嘅控制伺服器，截停並話你知係邊部。
x: A cheap TV box calls 198.51.100.66, a known control server; the call is stopped and the box is named. || 平價電視盒打去已知控制伺服器 198.51.100.66，截停兼報名。`]]);

  T("qos-on", /^qos\.(enabled|type)$/, "qos", {}, `
w: When the line is full somebody has to wait. QoS decides who: calls and games in front, big downloads behind. || 條線滿咗總有人要等，QoS 決定邊個等：通話遊戲行先，大下載排後。
n: Calls stay clear while someone downloads. A very fast line may top out lower, because the processor sees every packet. || 有人下載通話都清；好快嘅線可能測低咗，因為處理器要睇每個封包。
x: On a 50 Mbit/s line a game update wants all 50. Mia's call needs 3 and gets them first. || 50 Mbit/s 線，遊戲更新想要晒；Mia 通話要 3，先俾佢。
u: When calls break up during downloads. || 下載時通話會斷斷續續。
l: Off on a line that is never full. || 條線從來唔滿就關。
m: Typing the plan's speed instead of a little below the real one. || 填計劃速度，唔係低過真實少少。
s: Off on gigabit, Adaptive on slower lines. || 千兆就關，慢線用自適應。
b: Your brother's update goes to the back. He asks who wrote this. || 你兄弟嘅更新排最後，佢問邊個設。
on: Urgent traffic goes first when the line is full. || 線滿時緊急先行。
off: First come, first served. || 先到先得。
o[1]: Recognises the kind of app and sorts by that. || 認出程式種類再排。
o[0]: Sorts by the rules you write. || 跟你寫嘅規則排。
o[2]: Gives chosen devices a fixed speed limit. || 俾指定裝置固定上限。`);

  T("qos-speed", /^qos\.(up|down)$/, "cap", { line: true }, `
w: QoS can only sort a queue that forms inside the router. Telling it a speed slightly below the real line makes the queue form here, where it can be sorted. || QoS 淨係排到路由器入面嘅隊。話佢知低過真實少少嘅速度，條隊就喺度形成，先排得到。
n: Too high, QoS does nothing. Too low, the line is slower than it should be. || 太高冇作用，太低就慢過應有。
x: A measured 94,000 kbit/s down: type about 88,000. || 量到下載 94,000 kbit/s，填大約 88,000。
u: With Traditional QoS or the limiter. || 用傳統 QoS 或限速器。
l: Leave it for Adaptive on automatic. || 自適應自動就唔使理。
m: Typing 100 for 100 Mbit/s. The unit is kbit/s: 100,000. || 100 Mbit/s 打 100，單位係 kbit/s，要打 100,000。
s: 90 to 95% of a measured speed. || 量到速度嘅 90 至 95%。
b: Your brother reports the number on the advert. || 你兄弟報廣告上嗰個數。
e: 88000`, [[/up$/, `
x: A measured 20,000 kbit/s up: type about 18,500, because the upload is usually the part that chokes calls. || 量到上載 20,000，填大約 18,500，通常上載先會窒通話。
e: 18500`]]);

  T("qos-rules", /^qos-pro\.(adaptive\.order|rules)$/, "qos", { order: true }, `
w: The order of the queue. When the line is full the top group is served first, and the rest share what is left. || 條隊嘅次序。線滿嗰陣最上先，其餘分剩低嘅。
n: Only at busy moments; a half-empty line serves everyone at once. || 淨係繁忙先有分別，線得閒人人都即時。
x: Calls on top, streaming second, transfers last: the film keeps playing, the backup takes ten minutes longer. || 通話最上、影片第二、傳檔最尾：套戲照播，備份遲十分鐘。
u: When the wrong thing waits. || 等錯嘢嗰陣。
l: The default order suits most homes. || 預設啱大部分。
m: Putting everything on top. || 樣樣放最上。
s: Work and calls first, transfers last. || 工作通話先，傳檔尾。
b: Your brother drags games to the top at night. The history shows his hour. || 你兄弟半夜將遊戲拉上頂，記錄有寫幾點。
e: 4
o[9,20]: Meetings and work calls. || 會議同工作通話。
o[4]: Films and music. || 影片同音樂。
o[0,5,6,15,17]: Pages and messages. || 網頁同訊息。
o[8]: Games. || 遊戲。
o[13,24]: School and courses. || 學習。
o[1,3,14]: Downloads and backups. || 下載同備份。
o[7,10,11,21,23]: Whatever is left. || 其他。`, [[/rules$/, `
w: Your own rules, read from the top: this device or port gets that priority. The first rule that fits wins. || 你自己嘅規則，由上而下，第一條啱就用。
x: "198.51.100.60, any port, highest" keeps the desk phone clear. || 「198.51.100.60 任何端口 最高」，枱頭電話就清。
e: 198.51.100.60`]]);

  T("limiter", /^qos-pro\.limiter\.rules$/, "cap", { device: true }, `
w: A personal speed ceiling for one device: it may use up to this much and no more, even at 04:00 on an empty line. || 某部裝置嘅速度天花板，就算凌晨四點冇人用都唔可以多過。
n: Speed tests on that device stop at the ceiling. || 嗰部測速去到天花板就停。
x: The children's TV at 8 Mbit/s still plays HD, and the other 42 of 50 stay free. || 小朋友電視 8 Mbit/s 夠睇高清，50 入面剩 42。
u: For one hungry device. || 某部特別食網。
l: Empty when QoS alone is enough. || QoS 夠就留空。
m: 1 instead of 1000 in the wrong unit. || 單位搞錯，1 當 1000。
s: A quarter of the line for one device. || 一部裝置四分一。
b: Your brother measures. Your brother knows. Your brother is coming upstairs. || 你兄弟量度。你兄弟知道。你兄弟上緊嚟。
e: 8192`);

  T("cake", /^qos-pro\.cake\./, "packet", { over: true }, `
w: Every packet on the line carries invisible wrapping. Telling the shaper how much keeps its sums honest on small packets. || 線上每個封包都有睇唔到嘅包裝，話俾整形器知有幾多，細封包先計得準。
n: Calls stay steadier when the line is full of small packets. || 線上好多細封包，通話都穩。
x: VDSL with PPPoE often adds about 34 bytes to every packet. || VDSL 加 PPPoE 通常每包多大約 34 位元組。
u: With the CAKE shaper on DSL. || DSL 用 CAKE。
l: 0 and off on most fibre and cable. || 大部分光纖、有線填 0、關。
m: ATM on for VDSL or fibre, which wastes about a tenth of the line. || VDSL 或光纖開 ATM，嘥大約一成。
s: 0, or what your line type needs. || 0，或者線種需要嘅數。
b: Your brother thinks cake is cake. || 你兄弟聽到 CAKE 就去攞叉。
on: The line is counted in ATM cells. || 用 ATM 格計。
off: The line is counted in ordinary packets. || 用普通封包計。
e: 34`, [[/atm$/, `
w: Old ADSL cuts everything into 53 byte cells that carry 48 bytes each. On such a line the shaper must count in cells. || 舊 ADSL 將嘢切成 53 位元組一格，載 48。呢種線整形器要用格計。
x: A 100 byte packet needs 3 cells, which is 159 bytes on the line. || 100 位元組要 3 格，線上係 159。`]]);

  T("parental-on", /^parental\.enabled$/, "week", { parental: true }, `
w: The master switch for every block and timetable. Off, no rule is applied, but the rules are kept. || 所有封鎖同時間表嘅總掣。關咗唔執行，但規則留住。
n: On, blocked devices lose the internet at once; off, they get it back at once. || 開就即刻斷，關就即刻返。
x: Holiday week: off from Saturday, on again Sunday night, and not one rule has to be retyped. || 假期：星期六關，星期日夜晚開返，一條規則都唔使重打。
u: With at least one rule. || 有至少一條規則。
l: Off with no rules. || 冇規則就關。
m: Off "for five minutes", three weeks ago. || 三個星期前「關五分鐘」。
s: On, with gentle hours. || 開，時間寬鬆啲。
b: Your brother asks whether he counts as a child. The router does not answer. || 你兄弟問佢算唔算小朋友，路由器冇答。
on: Every rule is applied. || 執行所有規則。
off: No rule is applied. || 唔執行。`);

  T("parental-lists", /^parental-pro\.(macs|modes|names|daytime)$/, "week", { parental: true }, `
w: The router keeps its family rules in four lists that march in step: who, which rule, which name, which hours. Position three in one belongs to position three in all. || 路由器用四張同步清單記家庭規則：邊個、咩規則、咩名、咩時間。第三位就四張都係第三位。
n: The device is blocked or allowed at the next edge of its hours. || 到下個時間邊界就擋或者放。
x: Third everywhere: 00:00:5E:00:53:33, rule 1, "Noah tablet", school nights 21:00 to 07:00. || 四張第三位：00:00:5E:00:53:33、規則 1、「Noah tablet」、上學晚 21:00 至 07:00。
u: Through the family screen, which keeps the lists together. || 用家庭畫面改，佢會保持同步。
l: Do not edit one list alone. || 唔好淨係改一張。
m: Removing a device from one list and shifting everybody else's bedtime. || 喺一張刪咗，其他人瞓覺時間全部錯位。
s: One entry for each child's device. || 每部小朋友裝置一項。
b: Your brother moved up one place and goes to bed at 19:30. || 你兄弟俾人移上一位，19:30 要瞓。
e: 00:00:5E:00:53:33`, [[/modes$/, `
w: One digit for each device: 0 no rule, 1 blocked on the timetable, 2 blocked all the time. || 每部一個數字：0 冇、1 跟時間表、2 成日擋。
x: 1 in third place: Noah's tablet follows its timetable. || 第三位係 1：Noah 平板跟時間表。
e: 1`], [/names$/, `
w: The friendly name of each device in the family rules, in the same order as the addresses. || 家庭規則入面每部裝置嘅名，次序同地址一樣。
e: Noah tablet`], [/daytime$/, `
w: The hours when each device has no internet. An end before the start runs past midnight. || 每部裝置冇網嘅時間，完早過開始即係跨半夜。
x: School nights 21:00 to 07:00 covers the night in one window. || 上學晚 21:00 至 07:00 一段過夜。
e: 21:00-07:00`]]);

  T("parental-filter", /^parental-pro\.web\./, "dns", { kind: "filter" }, `
w: Blocks kinds of websites or apps for the devices that have a family rule. The router sorts sites into categories using Trend Micro's lists. || 對有家庭規則嘅裝置擋某類網站或程式，分類用 Trend Micro 名單。
n: A blocked site or app fails to load on those devices only. || 淨係嗰啲裝置載唔到。
x: With Games chosen, Noah's tablet cannot open a game site, while Mia's laptop can. || 揀遊戲，Noah 平板開唔到遊戲網，Mia 電腦開到。
u: For children's devices. || 小朋友裝置。
l: Off for adults. || 大人就關。
m: Choosing Streaming and breaking the school's video lessons. || 揀咗串流，學校影片課都斷。
s: Adult content for children, the rest as needed. || 小朋友擋成人內容，其他按需要。
b: Your brother calls games a category of culture. || 你兄弟話遊戲係文化類。
on: The chosen kinds are blocked. || 擋揀咗嘅種類。
off: Nothing is blocked by kind. || 唔按種類擋。
e: 6
o[1]: Adult pages. || 成人網頁。
o[2]: Chat and messages. || 聊天同訊息。
o[3]: File sharing between people. || 點對點分享檔案。
o[4]: Films and music. || 影片音樂。
o[5]: Social networks. || 社交網絡。
o[6]: Online games. || 網上遊戲。
o[7]: Gambling. || 賭博。
o[8]: Shops. || 購物。`, [[/apps$/, `
w: Recognises apps by their traffic and blocks the chosen kinds, even when they use no website. || 靠流量認出程式，揀咗嘅種類就擋，就算冇用網站。
x: A chat app on Noah's tablet stops although its website was never opened. || Noah 平板個聊天程式停咗，雖然冇開過佢網站。`], [/categories$/, `
w: The list of kinds that the web and apps filters use. Each kind covers many sites, so choose few. || 網站同程式過濾用嘅種類清單，每類好多網站，揀少啲。`]]);

  T("mesh", /^aimesh-pro\.priority$/, "mesh", {}, `
w: Mesh nodes reach the main router over a cable or over the air. This says whether the node should strongly prefer its cable. || 網狀節點經線或者空氣連主路由器，呢項決定係咪優先用線。
n: A node may drop for about a minute while it changes over. || 節點轉換會斷大約一分鐘。
x: The loft node has a cable. With Cable first it keeps using it, and the Wi-Fi is left to phones. || 閣樓節點有線，揀線優先就一直用，Wi-Fi 留俾電話。
u: Cable first when nodes are cabled. || 節點有線就揀線優先。
l: Automatic when they are not. || 冇線就自動。
m: Cable first with a loose or slow cable. || 條線鬆或者慢仲揀線優先。
s: Automatic, or Cable first with good cables. || 自動，線好就線優先。
b: Your brother unplugs "that blue one" for his charger. || 你兄弟拔咗「嗰條藍色」嚟叉電。
o[0]: The node chooses what works best. || 節點自己揀最好。
o[1]: The cable is preferred whenever it is there. || 有線就用線。`);

  T("offload", /^ports\.(ctf|flow-cache|runner)$/, "fast", {}, `
w: Fast routers do not let the processor touch every packet; a shortcut in hardware or software carries known conversations. This switch turns one such shortcut off. || 快嘅路由器唔會俾處理器逐個封包掂，有條捷徑載認識咗嘅對話。呢個掣係關其中一條捷徑。
n: Off the shortcut, a gigabit line may drop to a few hundred Mbit/s, and features that need to see every packet work. || 冇捷徑，千兆線可能跌到幾百 Mbit/s，但要睇每個封包嘅功能先用到。
x: With the shortcut, 940 Mbit/s and a calm processor; without, perhaps 350 and a busy one. || 有捷徑 940 Mbit/s、處理器得閒；冇可能 350、處理器好忙。
u: Only when a feature or a support person asks for it. || 有功能或支援人員要求先改。
l: Leave this switch off. || 呢個掣留關。
m: Reading the switch backwards: on here means the shortcut is OFF. || 睇反：呢度開即係關咗捷徑。
s: Off, so the shortcut stays on. || 關，即捷徑照用。
b: Your brother sees 350 on the speed test and asks for a manager. || 你兄弟測到 350，要求見經理。
on: The shortcut is turned off; the processor handles every packet. || 捷徑關咗，處理器逐個處理。
off: The shortcut is used. || 用捷徑。`, [[/flow-cache/, `
w: Flow Cache remembers conversations it has seen and moves their next packets along a short path in software. This switch turns that memory off. || Flow Cache 記住見過嘅對話，之後嘅封包行軟件短路。呢個掣關咗佢。`], [/runner/, `
w: Runner is a small engine beside the processor that forwards packets by itself on newer models. This switch stops it from doing so. || Runner 係新型號處理器旁邊嘅小引擎，自己轉發封包。呢個掣叫停佢。`]]);

  T("multicast", /^ports\.(igmp-proxy|snooping|udpxy)$/, "stream", {}, `
w: TV over a multicast line arrives once and is copied to whoever asked. These settings say who may ask and how far the copies travel. || 群播電視嚟一份，邊個要就抄俾邊個。呢啲設定決定邊個可以要、抄幾遠。
n: Only multicast TV and some speaker groups notice. || 淨係群播電視同部分喇叭群組有感覺。
x: The box asks for channel 12; only its port receives those 8 Mbit/s. || 電視盒要 12 台，淨係佢個埠收 8 Mbit/s。
u: With a provider's multicast TV. || 供應商有群播電視。
l: Off without it. || 冇就關。
m: Turning on routing without snooping, so every port gets the stream. || 開咗路由冇開監聽，個個埠都收到。
s: As the provider says. || 跟供應商。
b: Your brother's match arrives in every room's cable. Not just his. || 你兄弟睇波，全屋每條線都收到。
on: This is used for multicast streams. || 群播會用。
off: This is not used. || 唔用。
e: 4022`, [[/igmp/, `
w: Multicast routing carries "I would like channel 12" from your box to the provider, and the stream back. || 群播路由將「我想睇 12 台」由盒送去供應商，串流送返。`], [/snoop/, `
w: The switch inside the router listens to who asked, and sends a stream only to those ports. || 路由器入面嘅交換機聽住邊個要，淨係送去嗰啲埠。`], [/udpxy/, `
w: udpxy turns a multicast stream into an ordinary web address, so a phone or VLC can open it over Wi-Fi. || udpxy 將群播變普通網址，電話或 VLC 用 Wi-Fi 都開到。
x: With 4022, the player opens an address on the router at port 4022, and the router fetches the channel. || 設 4022，播放器開路由器 4022 端口嘅地址，由路由器攞台。`]]);
};
