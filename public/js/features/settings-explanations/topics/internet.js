// What each internet line, DSL, dual WAN and IPv6 setting really does. The line format is explained in ../topics.js.
export default (T) => {
  T("wan-type", /^(wan\.proto|internet-pro\.proto|dual-wan\.wan1-proto)$/, "card", { to: "isp" }, `
w: How the router introduces itself to your provider. Automatic asks for an address and gets one; Static uses numbers you type; PPPoE, PPTP and L2TP sign in with a user name first. The provider decides which one works. || 路由器點樣同供應商打招呼。自動就問一聲攞地址；固定就用你打嘅數字；PPPoE、PPTP、L2TP 要先用用戶名登入。用邊種由供應商決定。
n: The line drops and comes back within a minute if the choice is right, and stays down if it is wrong. || 揀啱就斷一陣再返，揀錯就一直斷。
x: A fibre provider hands Maple House the address 203.0.113.25 automatically. A DSL provider next door wants PPPoE with the login maple@example.com. || 光纖供應商自動俾楓葉屋 203.0.113.25；隔籬 DSL 供應商就要 PPPoE，登入係 maple@example.com。
u: When you change provider, or the letter says PPPoE. || 轉供應商，或者信上寫 PPPoE。
l: Leave a line that works. || 條線正常就唔好郁。
m: Trying all of them one by one during an outage that is the provider's fault. || 供應商壞線嗰陣逐個試，其實唔關事。
s: Automatic, unless the provider says otherwise. || 自動，除非供應商另有講。
b: Your brother is offline for a minute and writes a speech about it. || 你兄弟斷一分鐘，寫咗篇演講詞。
o[dhcp]: The provider hands out the address; nothing to type. || 供應商派地址，唔使打。
o[static]: You type the address, size, gateway and name servers the provider gave you. || 自己打供應商俾嘅地址、大細、閘道同 DNS。
o[pppoe]: Signs in with a user name and password, common on DSL and some fibre. || 用戶名同密碼登入，DSL 同部分光纖常見。
o[pptp]: An old tunnel login that a few providers still use. || 舊式隧道登入，少數供應商仲用。
o[l2tp]: A tunnel login like PPTP, with a server name. || 類似 PPTP 嘅隧道登入，要伺服器名。`);

  T("wan-on", /^(internet-pro\.enable|dual-wan\.wan1-enable)$/, "wans", { single: true }, `
w: The switch for this internet connection. Off, the router hangs up and stops using it, but everything inside the house keeps working. || 呢條上網線嘅開關。關咗路由器就收線唔用，屋入面照常。
n: The line goes away within seconds; on, it signs in again and may get a new address. || 幾秒內冇網；開返會再登入，可能攞到新地址。
x: Off at Maple House: the TV still plays films from cellar-nas, but no web page opens. || 楓葉屋關咗：電視仲可以播 cellar-nas 嘅戲，但網頁打唔開。
u: To hang up and sign in again without touching the box. || 想收線再登入，唔使掂部機。
l: On all the time otherwise. || 其他時間一直開。
m: Switching it off from outside the home and then having no way back in. || 喺出面關咗，之後冇路返入去。
s: On. || 開。
b: Your brother arrives in your doorway before you let go of the mouse. || 你未放開滑鼠，你兄弟已經企喺門口。
on: The router signs in and uses this line. || 路由器登入並使用呢條線。
off: The router does not use this line at all. || 路由器完全唔用呢條線。`, [[/wan1/, `
x: With the second line off, Maple House has one line again and a fault on it means no internet. || 第二條線關咗，楓葉屋又得返一條，壞咗就冇網。`]]);

  T("wan-address", /^(internet-pro|dual-wan)\.(wan1-)?(auto-ip|ip|mask|gateway)$/, "street", {}, `
w: These are the line's own house number: an address, how big its street is, and the gateway at the end of it that carries everything further. With an automatic line the provider fills them in. || 呢啲係條線自己嘅門牌：地址、條街幾大、同街尾轉送出去嘅閘道。自動嘅線由供應商填。
n: Right numbers change nothing you can see. One wrong digit and no page opens. || 填啱冇感覺，錯一個字就乜網頁都開唔到。
x: The provider's letter says 203.0.113.25, mask 255.255.255.0, gateway 203.0.113.1. All three go in exactly as written. || 供應商封信寫 203.0.113.25、遮罩 255.255.255.0、閘道 203.0.113.1，三樣照抄。
u: When the provider gave you a fixed address. || 供應商俾固定地址。
l: Leave them on an automatic line. || 自動嘅線唔好郁。
m: Typing a home address such as 198.51.100.1 here. || 喺度打屋企地址，例如 198.51.100.1。
s: What the provider's letter says, digit by digit. || 跟供應商封信，逐個字。
b: Your brother asks for a lucky number in the address. The provider does not do lucky. || 你兄弟想地址有個 8，供應商冇得揀。
on: The provider fills in the address at sign-in. || 登入時由供應商填地址。
off: The address you typed is used. || 用你打嘅地址。
e: 203.0.113.25`, [[/gateway$/, `
w: The gateway is the provider's router: the first stop for everything that leaves your home on this line. || 閘道係供應商嘅路由器，由呢條線出街嘅嘢第一站就係佢。
e: 203.0.113.1`], [/mask$/, `
w: The mask says how many addresses are on the same street as yours. Anything beyond goes to the gateway. || 遮罩講明同一條街有幾多個地址，之外嘅就交俾閘道。`]], (v, l) => maskSays(v));

  T("wan-dns", /^(wan\.dns(auto|\d))$/, "dns", {}, `
w: Name servers turn a name like example.com into an address. The provider usually supplies them; you can choose your own instead. || DNS 伺服器將 example.com 呢類名轉做地址。通常由供應商提供，你亦可以自己揀。
n: The first visit to a site may feel quicker or slower. A dead server makes everything look offline. || 第一次開網站可能快咗或慢咗；伺服器死咗就好似成個冇網。
x: With 1.1.1.1 first and 9.9.9.9 second, a fault at the first server costs a short wait instead of the evening. || 第一個 1.1.1.1、第二個 9.9.9.9，第一個壞咗都只係等一陣，唔會成晚冇網。
u: When the provider's servers are slow or censor answers. || 供應商嘅慢或者改答案。
l: Leave the provider's on when its own pages need them, as some IPTV boxes do. || 有啲電視盒要供應商 DNS，就留返。
m: Filling in only one server. || 淨係填一個。
s: The provider's, or two well known public ones. || 用供應商嘅，或者兩個出名嘅公共伺服器。
b: Your brother says the internet "thinks before it opens". He is describing DNS, by accident. || 你兄弟話個網「諗一諗先開」，佢撞中咗形容 DNS。
on: The provider's name servers are used. || 用供應商嘅。
off: The servers you typed are used. || 用你打嘅。
e: 1.1.1.1`, [[/dns2$/, `
w: The second name server is asked when the first does not answer, so it should belong to a different company. || 第一個冇回應先問第二個，所以應該揀另一間公司。
e: 9.9.9.9`]]);

  T("ddns", /^(ddns\.(enabled|host|server)|dns-pro\.ddns-(wildcard|refresh|period|check))$/, "cloud", { kind: "name" }, `
w: Most home lines change their public address now and then. Dynamic DNS keeps one memorable name pointing at whatever the address is today, by telling the provider of the name each time it changes. || 屋企線嘅公開地址間中會變。動態 DNS 令一個易記嘅名永遠指住今日嘅地址，變咗就通知名嘅供應商。
n: Nothing at home. From outside, the name keeps finding you after an address change. || 屋企冇感覺；喺出面，地址變咗個名仲搵到你。
x: maple.example.com points at 203.0.113.25 today and at 203.0.113.80 after tonight's reconnect, without you touching anything. || maple.example.com 今日指 203.0.113.25，今晚重連後指 203.0.113.80，你乜都唔使做。
u: For a VPN server or anything you reach from outside. || 有 VPN 伺服器或者要喺出面連返。
l: Off if you never connect home from outside. || 從來唔喺出面連返屋企就關。
m: Expecting the name to open a port. It only finds the house; the doors stay shut. || 以為有個名就開咗端口，佢淨係搵到間屋，門仲係鎖住。
s: On with a VPN server, off otherwise. || 有 VPN 伺服器就開，否則關。
b: Your brother wants the name to be his. The house is not his. || 你兄弟想個名用佢嘅，間屋又唔係佢嘅。
on: The name is kept up to date. || 個名會一直更新。
off: Nobody updates the name. || 冇人更新個名。
e: maple.example.com
o[WWW.ASUS.COM]: ASUS's own free name, ending in asuscomm.com. || ASUS 自己免費嘅名，以 asuscomm.com 結尾。
o[WWW.DYNDNS.ORG]: Dyn, one of the oldest name services, with an account. || Dyn，最老牌之一，要戶口。
o[WWW.NO-IP.COM]: No-IP, with an account; free names need confirming now and then. || No-IP，要戶口，免費名間中要確認。
o[DOMAINS.GOOGLE.COM]: Google Domains, for names that were registered there. Check that your account still offers it. || Google Domains，俾喺嗰度登記嘅名，要睇吓戶口仲有冇。
o[0]: The router uses the address on its own internet port. || 路由器用自己上網端口嘅地址。
o[1]: The router asks an outside service what address it is seen from, which helps behind another router. || 路由器問出面見到佢係咩地址，前面仲有路由器嗰陣有用。`, [
    [/wildcard/, `
w: Makes every sub-name point home as well, so nas.maple.example.com and www.maple.example.com both work. || 令所有子名都指返屋企，nas.maple.example.com 同 www.maple.example.com 都得。
on: Sub-names point home too. || 子名都指返屋企。
off: Only the exact name points home. || 淨係個名本身指返屋企。`],
    [/refresh|period/, `
w: Some name services drop a name that is never updated. A regular refresh tells them you are still there even when your address has not changed. || 有啲服務會刪冇更新嘅名。定期更新等佢知你仲喺度，就算地址冇變。
x: With 21 days, an unchanged address is still confirmed about every three weeks. || 設 21 日，地址冇變都大約三星期確認一次。
on: The name is refreshed regularly. || 定期更新。
off: The name is sent only when the address changes. || 地址變咗先更新。
e: 21`],
    [/check/, `
w: The router must know its public address before it can publish it. Behind a second router or a shared provider address, its own port shows the wrong one. || 路由器要知道公開地址先發佈到。前面有另一部路由器或者共用地址，自己端口見到嘅唔啱。`]]);

  T("ddns-account", /^dns-pro\.ddns-(user|password)$/, "card", { to: "ddns" }, `
w: The login at the company that hosts your dynamic name. The router presents it each time it reports a new address. || 你個動態名供應商嘅登入，路由器每次報新地址都要出示。
n: Nothing while it is right. Wrong, the name quietly keeps pointing at an old address. || 啱就冇感覺；錯就個名靜靜雞指住舊地址。
x: Account maple-updates with its own update key, so your main password at the company stays out of the router. || 用 maple-updates 戶口同佢自己嘅更新密鑰，主密碼唔使放入路由器。
u: When the provider of the name requires an account. || 名嘅供應商要戶口。
l: Leave empty for the ASUS name. || 用 ASUS 名就留空。
m: Using your everyday password when the company offers an update-only key. || 有更新專用密鑰仲用日常密碼。
s: An update-only key made for this router. || 為呢部路由器整嘅更新專用密鑰。
b: Your brother has no login here, which is why it still works. || 你兄弟冇呢個登入，所以仲用到。
e: maple-updates`);

  T("pppoe-login", /^internet-pro\.(user|password|service|ac)$/, "card", { to: "isp" }, `
w: The sign-in your provider issued for this line. The router sends it every time the line comes up; without it the provider hangs up. || 供應商俾呢條線嘅登入，每次上線路由器都要送，冇就俾人收線。
n: Wrong, the line never comes up. Right, you never think of it again. || 錯就上唔到線，啱就以後都唔使諗。
x: User name maple@example.com with the password from the letter. Service name and access concentrator stay empty. || 用戶名 maple@example.com 加信上密碼，服務名同接入集線器留空。
u: When your line type is PPPoE, PPTP or L2TP. || 線路係 PPPoE、PPTP、L2TP。
l: Leave it on an automatic line; it is not used. || 自動嘅線用唔到，唔使理。
m: Typing the website login of your provider instead of the line login. || 打咗供應商網站登入，唔係線路登入。
s: Exactly what the provider's letter says. || 跟足封信。
b: Your brother threw the letter away. Of course he did. || 封信俾你兄弟掉咗，梗係啦。
e: maple@example.com`, [[/service$/, `
w: Some providers run several services on one line and ask for a service name. Most do not, and a name here then stops the sign-in. || 有啲供應商一條線有幾個服務，要服務名。大部分冇，填咗反而登入唔到。
e: internet`], [/ac$/, `
w: The access concentrator is the provider's sign-in machine. Naming one makes the router ignore all the others. || 接入集線器係供應商嘅登入機，填咗個名路由器就唔理其他。
e: ac-01`]]);

  T("line-idle", /^internet-pro\.idle$/, "pulse", { countdown: true }, `
w: Hangs up a PPPoE style line after this many quiet seconds, and dials again when somebody needs it. It was made for lines billed by the minute. || PPPoE 呢類線靜咗幾多秒就收線，有人用再撥。以前計分鐘收費先需要。
n: The first page after a pause waits for a new sign-in, and the public address may change. || 靜完之後第一頁要等登入，公開地址可能變。
x: At 600, ten quiet minutes end the line; the first tap waits a few seconds. || 設 600，靜十分鐘就收線，下一下要等幾秒。
u: Only on a line billed by time. || 淨係計時收費嘅線。
l: 0 for every flat-rate line. || 包月就 0。
m: Any other number with a VPN server at home, which then goes missing. || 屋企有 VPN 伺服器仲設其他數，結果搵唔到。
s: 0, always on. || 0，一直開。
b: Your brother sits still for ten minutes exactly once a year. || 你兄弟一年先坐定一次十分鐘。
e: 600`);

  T("ppp-server", /^internet-pro\.(server|pptp-crypto)$/, "tunnel", { isp: true }, `
w: Only for PPTP and L2TP lines: the provider's server the router calls, and how that call is encrypted. || 淨係 PPTP 同 L2TP 線用：路由器撥去邊個供應商伺服器，同點加密。
n: Wrong, the line does not come up. || 錯就上唔到線。
x: The provider's letter says vpn.example.com and nothing about encryption: type the name and leave encryption on Automatic. || 封信寫 vpn.example.com，冇講加密：打個名，加密留自動。
u: When the provider uses PPTP or L2TP. || 供應商用 PPTP 或 L2TP。
l: Leave both on other lines. || 其他線唔使理。
m: Putting a privacy VPN's address here. This is for your line, not for a service you buy. || 喺度填私隱 VPN 地址，呢度係條線用，唔係你買嘅服務。
s: What the letter says, with Automatic encryption. || 跟封信，加密自動。
b: Your brother thought this was the free VPN. || 你兄弟以為呢度係免費 VPN。
e: vpn.example.com
o[]: Both ends agree on the encryption. || 兩邊自己傾。
o[-mppc]: No encryption on the call. || 唔加密。
o[+mppe-40]: A very old, weak key length. || 好舊好弱嘅密鑰長度。
o[+mppe-56]: Old and weak, slightly longer. || 舊而弱，長少少。
o[+mppe-128]: The strongest PPTP offers, still old. || PPTP 最強，但都係舊。`);

  T("mtu", /^(internet-pro\.(mtu|pppoe-mtu|pppoe-mru)|dual-wan\.wan1-mtu)$/, "packet", {}, `
w: The biggest parcel the line will carry in one piece. Ordinary lines take 1500 bytes. PPPoE wraps each one in 8 extra bytes, so 1492 is left. || 條線一件過送到幾大嘅包。普通線 1500 位元組；PPPoE 每件多 8 位元組包裝，剩 1492。
n: Too big, and some sites hang half loaded while others are fine. Too small, and everything is a touch slower. || 太大，有啲網站載到一半就停；太細，樣樣慢少少。
x: On PPPoE with 1500, a 1500 byte parcel does not fit in one piece and some sites stop loading. At 1492 it leaves in one go. || PPPoE 設 1500，1500 位元組嘅包塞唔落，有啲網站載唔到；1492 就一次過走。
u: When some sites load and others stop halfway. || 有啲網站得、有啲停喺一半。
l: Leave 1500, or 1492 on PPPoE. || 留 1500，PPPoE 留 1492。
m: Copying a value from a game forum. || 抄遊戲討論區嘅數。
s: 1500 on ordinary lines, 1492 on PPPoE. || 普通線 1500，PPPoE 1492。
b: Your brother read that 1472 wins games. It wins nothing. || 你兄弟睇到話 1472 會贏，其實冇分別。
e: 1492`, [[/mru$/, `
w: The largest parcel the router agrees to receive on PPPoE. It mirrors the MTU for the other direction, and the two are normally equal. || PPPoE 上面路由器肯收幾大嘅包，即係另一方向嘅 MTU，通常兩個一樣。`], [/wan1/, `
x: A USB or mobile second line often carries a little less than 1500, so large parcels may need 1428 here. || USB 或流動網第二條線通常細過 1500，大包可能要設 1428。
e: 1428`]]);

  T("wan-identity", /^internet-pro\.(hostname|client-id|vendor-id)$/, "name", { tag: true }, `
w: An extra word the router says when it asks the provider for an address. A few providers only answer equipment that says the right one. || 路由器向供應商攞地址時多講嘅一句。少數供應商要聽到啱嗰句先應。
n: Nothing with most providers. With a picky one, no address at all until it is right. || 大部分冇分別；揀擇嘅就要啱先有地址。
x: A provider that expects the host name maple-router answers that name and ignores others. || 供應商要 host name 係 maple-router 先應，其他唔理。
u: When the provider's letter names this option. || 信上有寫先用。
l: Empty in almost every home. || 差唔多所有屋企都留空。
m: Filling it in because the box was empty. || 見到空就填。
s: Empty. || 留空。
b: Your brother would put his nickname here, for the provider to read. || 你兄弟會填花名俾供應商睇。
e: maple-router`, [[/vendor-id$/, `
w: Option 60 names the kind of equipment. Providers with TV boxes sometimes use it to tell a box from a router. || 選項 60 講明係咩設備，有電視盒嘅供應商會用嚟分辨。
e: maple-box`], [/client-id$/, `
w: Option 61 identifies this one customer, a little like a membership number, when the MAC address is not used for that. || 選項 61 用嚟認呢個客，好似會員號碼，唔用 MAC 認嗰陣先要。
e: maple-001`]]);

  T("mac-clone", /^(internet-pro\.clone|dual-wan\.wan1-clone)$/, "name", { mac: true }, `
w: Every network port has a hardware address. Some providers remember the first one they saw and ignore any other. Cloning makes the router show the remembered one. || 每個網絡埠都有硬件地址。有啲供應商記住第一個見到嘅，其他唔理。複製即係路由器出示記住嗰個。
n: The line drops and, with such a provider, works again. || 條線會斷一斷，遇着呢類供應商就會通返。
x: The laptop 00:00:5E:00:53:21 was plugged in first. Showing that address lets the new router on without a phone call. || 手提電腦 00:00:5E:00:53:21 最先插過，出示佢新路由器就入到，唔使打電話。
u: After replacing the router when the line stays dead. || 換咗路由器之後條線冇反應。
l: Empty when it works. || 正常就留空。
m: Cloning a device that is still on your own network. || 複製仲用緊自己網絡嘅裝置。
s: Empty, the router's own. || 留空，用路由器自己嘅。
b: Your brother's laptop has a twin now. He feels special. || 你兄弟部電腦多咗個孖生，佢覺得自己好特別。
e: 00:00:5E:00:53:21`);

  T("dhcp-query", /^internet-pro\.query$/, "pulse", { opt: true }, `
w: How insistently the router asks the provider for its address. Too often, and some providers block a nagging customer for a while. || 路由器問供應商攞地址問得幾密。問得太密有啲供應商會封你一陣。
n: On a line that drops its lease, recovery is quicker when the router asks more often. || 會丟租約嘅線，問得密啲恢復快啲。
x: After a storm, Aggressive asks again and again until the line answers; Normal pauses longer between tries. || 打風之後，積極會不停問到有回應；普通每次等耐啲。
u: When the line takes very long to come back. || 條線好耐先返。
l: Normal. || 普通。
m: Aggressive with a provider that limits requests. || 供應商限制次數仲用積極。
s: Normal. || 普通。
b: Your brother asks "is it back yet" at the Aggressive rate. || 你兄弟問「返咗未」就係積極模式。
o[0]: Asks quickly and repeatedly. || 快同密咁問。
o[1]: Asks at an ordinary, polite rate. || 普通禮貌咁問。
o[2]: Keeps asking without giving up. || 一直問，唔放棄。`);

  T("ttl", /^internet-pro\.ttl-/, "route", { hops: true }, `
w: Every packet carries a counter that drops by one at each router, so lost packets die out. Some providers read it to see whether another router is behind yours. || 每個封包有個計數，每過一部路由器減一，迷路嘅會消失。有供應商靠佢睇你後面仲有冇路由器。
n: Nothing on most lines. || 大部分冇感覺。
x: A laptop sends 64; after your router the provider sees 63. Extending adds it back. || 手提電腦送 64，過你路由器供應商見 63；延長就加返。
u: Only when a provider blocks sharing and allows you to change this. || 供應商限制共用、而你獲准改先用。
l: Off otherwise. || 其他情況關。
m: Turning both on "for speed". They have nothing to do with speed. || 為咗快兩樣都開，完全同速度無關。
s: Off. || 關。
b: Your brother calls it a hacker setting. It is arithmetic. || 你兄弟話係黑客設定，其實係加減數。
on: The counter is changed before packets leave. || 封包出門前改計數。
off: The counter is left as it is. || 計數照舊。`, [[/spoof$/, `
w: Rewrites the counter so every packet looks as if it came from one single device. || 改計數，令所有封包好似由同一部裝置送出。
x: A laptop with 64 and a TV with 128 both leave with the same number. || 電腦 64、電視 128，出門都係同一個數。`]]);

  T("nat", /^internet-pro\.nat$/, "wall", { nat: true }, `
w: NAT lets a whole house share one public address. The router rewrites each parcel's return address and remembers who asked, so answers come back to the right device. || NAT 令全屋共用一個公開地址。路由器改寫回郵地址，記住邊個問，答案就送返啱嘅裝置。
n: Off, home devices with private addresses cannot use the internet at all. || 關咗，用私人地址嘅裝置完全上唔到網。
x: The phone 198.51.100.20 and the TV 198.51.100.31 both appear outside as 203.0.113.25. || 電話 198.51.100.20 同電視 198.51.100.31 喺出面都係 203.0.113.25。
u: Keep it on at home. || 屋企一直開。
l: Off only when the provider routes a block of addresses to you. || 供應商派成段地址俾你先關。
m: Turning it off for "open NAT" in a game. || 為咗遊戲「開放 NAT」而關。
s: On. || 開。
b: Your brother's game says strict. Turning NAT off makes it say nothing at all. || 你兄弟隻遊戲話嚴格，關咗 NAT 就連話都冇。
on: The whole home shares one public address. || 全屋共用一個公開地址。
off: Devices need public addresses of their own. || 裝置要自己有公開地址。`);

  T("iptv", /^internet-pro\.(profile|stb)$/, "vlan", {}, `
w: Providers often put internet, TV and phone on one cable as separate numbered lanes (VLANs). The profile fills in the numbers; the box port says which LAN port is the TV lane. || 供應商成日將上網、電視、電話放喺同一條線，用編號（VLAN）分開。設定檔填編號；盒埠講邊個 LAN 埠係電視。
n: Wrong, the line or the TV goes dead. The chosen port stops being an ordinary home port. || 錯就冇網或者冇電視；揀咗嘅埠唔再係普通埠。
x: With the box in LAN 4, TV packets go straight there while phones and laptops stay on the internet lane. || 電視盒插 LAN 4，電視封包直去嗰度，電話電腦行上網嗰條。
u: When the provider gave you a TV box. || 供應商俾咗電視盒。
l: None on a plain internet line. || 純上網就無。
m: Plugging a laptop into the box port and reporting that the router is broken. || 將電腦插電視盒埠，話路由器壞。
s: Your provider's profile, or None. || 你供應商嘅設定檔，或者無。
b: Your brother plugs his console into the TV port, and it meets the weather channel. || 你兄弟將遊戲機插電視埠，搵到天氣台。
e: 4
o[0]: No port is set aside for a TV box. || 冇埠留俾電視盒。
o[none]: No numbered lanes: a plain internet line. || 冇編號，純上網。
o[manual]: You type the lane numbers yourself. || 自己打編號。`, [], (v, l, e) => e.id.endsWith("stb") ? [`${l.en} is set aside for the TV box and leaves the ordinary home network.`, `${l.yue} 留俾電視盒，唔再屬普通屋企網絡。`] : [`Fills in the lane numbers used by ${l.en}. Pick it only if that is your provider.`, `填入 ${l.yue} 用嘅編號，係你供應商先揀。`]);

  T("vlan-id", /^internet-pro\.(vlan|prio)-/, "vlan", {}, `
w: The number on the sticker that keeps this service in its own lane, and how urgent its packets are. Both ends must use the same number. || 貼紙上嘅編號令呢個服務行自己嗰條線，另外仲有幾緊急。兩邊要一樣。
n: With a wrong number that service is simply gone. || 編號錯，嗰個服務就冇咗。
x: A provider might say internet 10, TV 20, phone 30. Type 10 under Internet, and 0 where it says untagged. || 供應商可能話上網 10、電視 20、電話 30，上網填 10，冇標籤就填 0。
u: With the Manual profile and numbers from the provider. || 用手動設定檔，供應商有俾編號。
l: 0 otherwise. || 其他填 0。
m: Guessing. There are 4,093 ways to be wrong. || 靠估，有 4,093 種錯法。
s: What the provider's letter says. || 跟封信。
b: Your brother guesses 69. Nothing happens, and he is proud anyway. || 你兄弟估咗個數，冇反應，但佢照樣自豪。
e: 10`, [[/prio-/, `
w: 802.1p priority is a note on the sticker from 0 to 7. Equipment on the way may let higher numbers go first. || 802.1p 優先係貼紙上 0 至 7 嘅備註，沿途設備可能俾大數先行。
x: Phone packets marked 5 may pass a download marked 0 at the provider's switch. || 電話封包標 5，喺供應商交換機可能先過標 0 嘅下載。
m: Marking everything 7, which is the same as marking nothing. || 樣樣標 7，等於冇標。
e: 5`]]);

  T("dual-mode", /^dual-wan\.mode$/, "wans", {}, `
w: Dual WAN gives the router a second way out: another cable in a LAN port, or a USB modem. This says which two, and which is first. || 雙線令路由器有第二條出路：LAN 埠另一條線，或者 USB 數據機。呢項揀邊兩條、邊條先。
n: Choosing a LAN port takes that port away from the home network. || 揀 LAN 埠，嗰個埠就唔再屬屋企網絡。
x: Maple House keeps fibre in the internet port and a USB modem as backup for storms. || 楓葉屋光纖插上網埠，USB 數據機做打風後備。
u: When an outage costs you work. || 斷網會阻到返工。
l: Off with one line. || 得一條線就關。
m: Turning it on with nothing plugged in, then wondering about the warnings. || 乜都冇插就開，跟住奇怪點解有警告。
s: Off, or internet port with USB backup. || 關，或者上網埠加 USB 後備。
b: Your brother finds the backup line unlimited. It is not. || 你兄弟以為後備線任用，唔係。
o[wan none]: One connection only. || 得一條線。
o[wan lan]: Main line first, a cable in a LAN port as the second. || 主線先，LAN 埠嗰條第二。
o[lan wan]: The LAN port line is first. || LAN 埠嗰條先。
o[wan usb]: Main line first, a USB modem as the second. || 主線先，USB 數據機第二。
o[usb wan]: The USB modem is first. || USB 數據機先。`);

  T("dual-policy", /^dual-wan\.policy$/, "wans", {}, `
w: Failover keeps the second line asleep until the first fails. Fail back also returns when the first recovers. Load balance uses both at once, sharing out connections. || 故障轉移平時唔用第二條，第一條壞先用；故障恢復會喺第一條好返就轉返；負載平衡兩條一齊用，分開連線。
n: During a fault, a gap of some seconds instead of an evening. With balance, one download still uses one line. || 壞線嗰陣斷幾秒，唔係斷成晚。平衡模式一個下載都係用一條線。
x: The fibre dies at 20:10. Failover moves Maple House to USB at about 20:11; Fail back moves it home again when the fibre answers. || 光纖 20:10 壞，大約 20:11 轉去 USB；光纖好返，故障恢復就轉返。
u: Balance for two good lines, Fail back for a costly backup. || 兩條好線用平衡，後備收費貴用故障恢復。
l: It does nothing while dual WAN is off. || 雙線關咗冇作用。
m: Balance with a bank that dislikes two addresses at once. || 用平衡，銀行見到兩個地址會唔鍾意。
s: Fail back. || 故障恢復。
b: Your brother expects double speed. He gets double excuses. || 你兄弟以為快一倍，其實得多一倍藉口。
o[fo]: Switches to the second line on a fault, and stays there. || 壞咗轉去第二條，之後留喺度。
o[fb]: Switches on a fault and returns when the main line recovers. || 壞咗轉，主線好返就轉返。
o[lb]: Both lines carry traffic at the same time. || 兩條線同時用。`);

  T("dual-port", /^dual-wan\.lan-port$/, "vlan", { port: true }, `
w: Which LAN port becomes the second internet port. It leaves the home network and faces the provider instead. || 邊個 LAN 埠變第二個上網埠。佢會離開屋企網絡，對住供應商。
n: Whatever was plugged in there loses the home network. || 本來插喺度嘅裝置冇咗屋企網絡。
x: LAN 4 faces the second provider; the printer that was in LAN 4 moves to LAN 2. || LAN 4 對第二個供應商，本來嘅打印機搬去 LAN 2。
u: With a second cable line. || 有第二條有線。
l: Leave it when dual WAN does not use a LAN port. || 雙線冇用 LAN 埠就唔使理。
m: Picking the port your own computer is in. || 揀咗自己電腦插緊嗰個。
s: The last port, easy to remember. || 最尾嗰個，易記。
b: Your brother's console was in that port. He will let you know. || 嗰個埠插住你兄弟部遊戲機，佢會話你知。`, [], (v, l) => [`${l.en} becomes the second internet port and leaves the home network.`, `${l.yue} 變成第二個上網埠，離開屋企網絡。`]);

  T("dual-balance", /^dual-wan\.(ratio|routing-rules)$/, "wans", { balance: true }, `
w: With load balance on, new connections are dealt out to the two lines in this proportion, like dealing cards. Rules can pin a device or a site to one line. || 開咗負載平衡，新連線按比例分俾兩條線，好似派牌。規則可以將裝置或網站固定一條線。
n: A faster line gets more connections. Any one connection still uses one line. || 快嗰條分多啲，一個連線都係用一條。
x: Lines of 300 and 100 Mbit/s suit 3 : 1. Four web pages open: three on the first, one on the second. || 300 同 100 Mbit/s 啱 3 : 1。開四頁：三頁行第一條，一頁行第二條。
u: When both lines are in use and differ in speed. || 兩條都用而速度唔同。
l: It does nothing in failover. || 故障轉移冇作用。
m: 1 : 1 with a slow second line. || 第二條慢仲用 1 : 1。
s: The ratio of the two real speeds. || 兩條真實速度嘅比例。
b: Your brother's game is always dealt the slow card. || 你兄弟隻遊戲成日派到慢嗰張。
on: Pinned devices or sites keep to their line. || 固定咗嘅裝置或網站行自己嗰條。
off: Everything is dealt by the ratio. || 全部按比例派。`, [], (v, l) => [`Of every ${v.split(":").reduce((a, b) => a + Number(b), 0)} new connections, ${v.split(":")[0]} use the first line and ${v.split(":")[1]} the second.`, `每 ${v.split(":").reduce((a, b) => a + Number(b), 0)} 個新連線，${v.split(":")[0]} 個行第一條，${v.split(":")[1]} 個行第二條。`]);

  T("dual-watch", /^dual-wan\.(check|target|interval|max-fail|switch-delay|fb-count|fb-delay)$/, "pulse", { probe: true }, `
w: A watchdog asks a test target "are you there?" on each line. Enough misses in a row means the line is down; enough answers means it is back. || 睇門狗喺每條線問測試目標「喺唔喺度」。連續夠多次冇回應就當壞，夠多次有回應就當好返。
n: Small numbers switch fast and sometimes by mistake. Large ones are calm and slow. || 數細轉得快但有時會錯，數大就穩但慢。
x: Every 5 seconds with 12 misses: a dead line is noticed after about a minute. || 每 5 秒問，12 次冇回應，大約一分鐘後發現。
u: With a second line. || 有第二條線。
l: The defaults suit most homes. || 預設啱大部分屋企。
m: One miss only. A single lost packet then moves the whole house. || 一次就轉，掉一個封包全屋都搬。
s: 5 seconds, 12 misses. || 5 秒、12 次。
b: Your brother announces the outage before the watchdog does. || 你兄弟公佈斷網快過睇門狗。
on: The line is tested regularly. || 定期測試條線。
off: Only a pulled cable or lost sign-in counts as down. || 淨係甩線或登入失敗先當壞。
e: 5`, [[/target$/, `
w: Who the watchdog asks. It must be something that practically always answers; if it goes down, the router thinks your line did. || 睇門狗問邊個。要差唔多永遠有回應，佢壞咗路由器會以為你條線壞。
x: 1.1.1.1 answers from everywhere. A small website would cause false alarms. || 1.1.1.1 喺邊度都應；細網站會誤報。
e: 1.1.1.1`], [/max-fail$/, `
e: 12`], [/switch-delay$/, `
w: An extra pause after the last missed answer, in case the line comes straight back. || 最後一次冇回應之後再等一陣，或者條線即刻返。
x: With 10, a short hiccup ends before anybody is moved. || 設 10，短暫窒一窒就唔使搬。
e: 10`], [/fb-count$/, `
w: How many answers in a row count as "the main line is really back". || 連續幾多次回應先當主線真係好返。
x: With 4, a flapping line must behave for four tests before the house moves back. || 設 4，時好時壞嘅線要連過四次先搬返。
e: 4`], [/fb-delay$/, `
w: A calm wait after the main line looks fine, before everyone is moved back to it. || 主線睇落好返之後再等一等，先搬返人。
x: With 60, a line that dies again within a minute never drags the house along. || 設 60，一分鐘內再壞就唔會累全屋。
e: 60`], [/check$/, `
m: Leaving it off, so a line that is plugged in but dead is never noticed. || 冇開，條線插住但死咗都冇人知。`]]);

  T("dsl-standard", /^dsl\.modulation$/, "dsl", {}, `
w: Which DSL language the modem speaks on the phone line. Newer ones carry more; the far end decides what is possible. || 數據機喺電話線講邊種 DSL 語言。新嘅載多啲，另一端決定得唔得。
n: The line drops and retrains for a minute or two. || 條線斷，重新同步一兩分鐘。
x: On Automatic the modem and exchange agree on the best common language. || 自動嘅話數據機同機樓自己揀最好嘅共通語言。
u: When the provider tells you to fix one for a bad line. || 線差、供應商叫你固定先改。
l: Automatic. || 自動。
m: Forcing a fast standard on a long line. || 線長硬揀快嗰種。
s: Automatic. || 自動。
b: Your brother hears "retraining" and offers to coach it. || 你兄弟聽到「重新訓練」就話要做教練。
o[3]: Both ends pick the best they share. || 兩邊揀最好嘅共通。
o[5]: ADSL2+, up to about 24 Mbit/s on a short line. || ADSL2+，短線最高大約 24 Mbit/s。
o[4]: ADSL2, up to about 12 Mbit/s. || ADSL2，最高大約 12 Mbit/s。
o[2]: Plain ADSL, up to about 8 Mbit/s. || 普通 ADSL，最高大約 8 Mbit/s。
o[1]: A slow, simple variant for poor lines, about 1.5 Mbit/s. || 慢而簡單，差線用，大約 1.5 Mbit/s。
o[0]: The oldest American standard. || 最舊嘅美國標準。`);

  T("dsl-annex", /^dsl\.(annex|vdsl-profile)$/, "dsl", {}, `
w: Which slices of the copper's frequencies are used. The line type must match the exchange; the profile sets how far up the frequencies go. || 用銅線邊啲頻率。線路類型要同機樓一樣；設定檔決定頻率去到幾高。
n: Wrong, the line does not come up at all. Right, it retrains once. || 錯就完全上唔到，啱就重新同步一次。
x: A provider's letter that says Annex B means every other choice gives a dead line. || 封信寫 Annex B，揀其他就冇線。
u: Only on the provider's word. || 供應商講先改。
l: Leave it on a working line. || 正常就唔好郁。
m: Trying them all in the evening when everyone is online. || 夜晚人人上網嗰陣逐個試。
s: What the provider says; Automatic profile. || 跟供應商，設定檔自動。
b: Your brother calls it "the annex" and asks to move in. || 你兄弟聽到 Annex 以為有附樓，問可唔可以搬入去。
o[ANNEX A]: DSL above an ordinary analogue phone line. || 普通模擬電話線上嘅 DSL。
o[ANNEX A/L]: Annex A with a reach extension for long lines. || Annex A 加長距離版。
o[ANNEX A/M]: Annex A, with more room for uploads when both ends allow it. || Annex A，兩邊支援就多啲上載。
o[ANNEX B]: DSL above an ISDN line, used in parts of Europe. || ISDN 線上嘅 DSL，歐洲部分地區用。
o[ANNEX J]: All frequencies for data, without ISDN underneath. || 全部頻率做數據，下面冇 ISDN。
o[ANNEX M]: More upload in exchange for some download. || 上載多啲、下載少啲。
o[0]: Modem and exchange agree on the profile. || 兩邊自己傾。
o[1]: 17a, the common profile, up to about 17 MHz. || 17a，最常見，去到大約 17 MHz。
o[2]: 30a, up to about 30 MHz, for very short lines. || 30a，去到大約 30 MHz，好短嘅線。
o[3]: 35b, up to about 35 MHz, with vectoring. || 35b，去到大約 35 MHz，配 vectoring。`);

  T("dsl-noise", /^dsl\.snr-offset$/, "dsl", { noise: true }, `
w: The modem keeps a safety margin between signal and noise. Raising the target trades speed for steadiness; lowering it does the opposite. The unit is a tenth of a decibel. || 數據機喺訊號同雜訊之間留安全位。調高就慢而穩，調低就快而易斷。單位係十分一分貝。
n: The line retrains at a different speed. || 條線用另一個速度重新同步。
x: +30 means 3 dB more margin: perhaps 40 Mbit/s instead of 46, and no more evening drop-outs. || +30 即多 3 dB：可能由 46 變 40 Mbit/s，但夜晚唔再斷。
u: When the line drops every evening. || 夜夜斷線。
l: 0 on a steady line. || 穩定就 0。
m: Chasing speed with -100 and getting a drop every hour. || 為快設 -100，結果每個鐘斷一次。
s: 0, or +20 to +30 on a noisy line. || 0，雜訊大用 +20 至 +30。
b: Your brother would rather be fast for nine minutes than steady for an hour. || 你兄弟寧願快九分鐘，都唔要穩一個鐘。
e: 30`);

  T("dsl-repair", /^dsl\.(sra|bitswap|ginp)$/, "dsl", {}, `
w: A way for the line to cope with noise without dropping. || 令條線遇到雜訊都唔使斷嘅方法。
n: Fewer drop-outs, occasionally a slightly different speed. || 少啲斷線，間中速度變少少。
x: A neighbour's old lamp buzzes at 19:00. With help the line adapts; without, it drops and retrains. || 鄰居盞舊燈 19:00 開始嗡，有幫手條線會適應，冇就斷線重新同步。
u: Keep it on. || 一直開。
l: Off only when the provider asks. || 供應商叫先關。
m: Turning it off to test and forgetting. || 測試關咗，唔記得開返。
s: On. || 開。
b: Your brother never notices it working, only the day it is off. || 開住佢唔會發現，關嗰日先知。
on: The line adapts to noise. || 條線會適應雜訊。
off: Noise is more likely to drop the line. || 雜訊易令條線斷。`, [[/sra$/, `
w: Seamless rate adaptation changes the line's speed a little at a time as noise rises and falls, instead of dropping and starting again. || 無縫速率調整跟雜訊慢慢改速度，唔使斷咗再嚟。`], [/bitswap$/, `
w: The line is split into hundreds of narrow tones. Bit swapping moves data from a tone that became noisy to one that is still clear. || 條線分成幾百個窄頻音。位元交換將資料由變嘈嘅搬去仲乾淨嘅。`], [/ginp$/, `
w: G.INP resends damaged pieces on the line itself, before your devices notice anything is missing. Both ends must support it. || G.INP 喺線上面補送爛咗嘅部分，你啲裝置未發現已經補返。兩邊要支援。`]]);

  T("ppp-echo", /^wan-ipv6-extras\.ppp-/, "pulse", { probe: true }, `
w: On PPPoE style lines the router can ask the provider "still there?". After several missed answers it hangs up and signs in again by itself. || PPPoE 呢類線，路由器可以問供應商「仲喺度？」連續幾次冇回應就收線再登入。
n: A line that died silently recovers by itself. Too strict, and it reconnects for no reason. || 靜靜雞死咗嘅線會自己返；太嚴就無故重連。
x: Every 20 seconds with 5 misses: a dead line is noticed after about 100 seconds. || 每 20 秒問，5 次冇回應，大約 100 秒後發現。
u: When the line freezes until you restart the router. || 條線會卡住要重開機。
l: Leave it on other line types. || 其他線種唔使理。
m: 1 second and 1 miss. || 設 1 秒、1 次。
s: On, 20 seconds, 5 to 10 misses. || 開、20 秒、5 至 10 次。
b: Your brother asks "still there?" at the bathroom door. Same principle. || 你兄弟喺廁所門口問「仲喺度？」，同一原理。
on: The router checks and reconnects by itself. || 路由器自己檢查同重連。
off: The router waits for the provider to hang up. || 等供應商收線。
e: 20`, [[/failure$/, `
e: 5
x: With 5, one lost question on a busy evening does not cut the house off. || 設 5，繁忙夜晚掉一次問題唔會斷全屋。`]]);

  T("wan-upnp", /^wan-ipv6-extras\.upnp$/, "ask", {}, `
w: Lets apps at home open doors on this particular internet line by asking the router. The general UPnP switch must be on as well. || 令屋企程式可以問路由器喺呢條線開門，總 UPnP 開關都要開。
n: Games stop saying "strict", and any program at home may ask. || 遊戲唔再話嚴格，但屋企任何程式都可以問。
x: A console asks for port 3074 on the fibre; the router opens it and closes it later. || 遊戲機要求光纖線開 3074，路由器開，之後關。
u: With consoles and video-call apps. || 有遊戲機同視像程式。
l: Off if you would rather open ports by hand. || 想自己開端口就關。
m: Turning it on here and leaving the main switch off. || 呢度開咗，總開關仲係關。
s: Same as the main UPnP switch. || 同總 UPnP 開關一樣。
b: Your brother's console opens a door. He takes credit for the engineering. || 你兄弟部遊戲機開咗道門，佢當自己工程師。
on: Apps may ask for doors on this line. || 程式可以要求喺呢條線開門。
off: No doors are opened by request on this line. || 呢條線唔接受要求開門。`);

  T("vpn-dhcp", /^wan-ipv6-extras\.vpn-dhcp$/, "wans", { single: true }, `
w: Some PPTP and L2TP providers give two addresses: an ordinary one on the cable, and one inside the login. This asks for the ordinary one too. || 有啲 PPTP、L2TP 供應商俾兩個地址：線上普通嗰個，同登入入面嗰個。呢項連普通嗰個都要。
n: Needed, or the login server cannot be found at all. || 需要嘅話冇佢就搵唔到登入伺服器。
x: The cable hands out 198.51.100.40, and with it the router reaches vpn.example.com to log in. || 條線派 198.51.100.40，路由器先去到 vpn.example.com 登入。
u: When the provider says so. || 供應商講先開。
l: Leave it on other line types. || 其他線種唔使理。
m: Off, and then blaming the password. || 關咗就賴密碼。
s: On for PPTP and L2TP, unless told otherwise. || PPTP、L2TP 就開，除非另有講。
b: Your brother also wants two addresses. He can barely keep one room tidy. || 你兄弟都想要兩個地址，佢一間房都執唔掂。
on: Two addresses are requested. || 要兩個地址。
off: Only the login address is used. || 淨係用登入地址。`);

  T("ipv6-type", /^ipv6\.service$/, "prefix", {}, `
w: IPv6 is the newer address system with room for every device to have its own. This says how your home gets it: from the provider, through a tunnel, or not at all. || IPv6 係新地址系統，夠位每部裝置自己一個。呢項決定屋企點攞：供應商、隧道，或者唔用。
n: Devices gain a second, longer address. Most sites work the same. || 裝置多一個長地址，大部分網站冇分別。
x: With Native, the provider lends Maple House the block 2001:db8:50::/56 and every device picks an address inside it. || 原生模式供應商借 2001:db8:50::/56 俾楓葉屋，每部裝置喺入面揀。
u: Native when the provider offers it. || 供應商有就用原生。
l: Off when it does not, or a site breaks. || 冇或者網站出事就關。
m: A tunnel on a line that already has native IPv6. || 已經有原生仲用隧道。
s: Native if offered, otherwise off. || 有就原生，冇就關。
b: Your brother has an address with eight parts and cannot remember one. || 你兄弟地址有八段，一段都記唔到。
o[disabled]: Only the older IPv4 is used. || 淨係用舊 IPv4。
o[dhcp6]: The provider hands out a block of addresses. || 供應商派一段地址。
o[static6]: You type the fixed numbers from the provider. || 自己打供應商俾嘅固定數字。
o[ipv6pt]: IPv6 passes straight through; the router does not manage it. || IPv6 直接穿過，路由器唔管。
o[6in4]: IPv6 carried inside IPv4 to a tunnel provider. || IPv6 放入 IPv4 送去隧道供應商。
o[6rd]: The provider's own way to carry IPv6 over IPv4. || 供應商自己喺 IPv4 上載 IPv6 嘅方法。
o[6to4]: An old automatic tunnel, often unreliable today. || 舊式自動隧道，而家多數唔穩。
o[flets]: For the FLET'S service in Japan. || 日本 FLET'S 服務用。`);

  T("ipv6-prefix", /^ipv6\.(pd|pd-length|lan-prefix|lan-prefix-length|router-address)$/, "prefix", {}, `
w: A prefix is the front part of your addresses that belongs to your home; devices make up the rest. A smaller number after the slash means a bigger block. || 前綴係地址前面屬於你屋企嗰部分，後面裝置自己定。斜線後面數字越細，段地址越大。
n: Right, devices get IPv6 by themselves. Wrong, they have none or cannot reach out. || 啱就裝置自己有 IPv6，錯就冇或者出唔到去。
x: The provider lends 2001:db8:50::/56, which holds 256 networks of size /64. Home uses the first. || 供應商借 2001:db8:50::/56，入面有 256 個 /64，屋企用第一個。
u: When you have native IPv6 or a tunnel. || 有原生 IPv6 或隧道。
l: Leave it when the provider sends it automatically. || 供應商自動俾就唔好郁。
m: A home network other than /64, where automatic addresses stop working. || 屋企網絡唔係 /64，自動地址會失靈。
s: /64 for the home network. || 屋企用 /64。
b: Your brother learns there are more addresses than grains of sand. He still wants yours. || 你兄弟知道地址多過沙，佢照樣想要你嗰個。
on: A block for the home is requested. || 要求一段俾屋企。
off: Only the router itself gets IPv6. || 淨係路由器自己有 IPv6。
e: 2001:db8:50::
o[0]: The provider picks the size. || 供應商決定大細。`, [[/router-address$/, `
w: The router's own IPv6 address on the home side. Devices send everything for the outside to it. || 路由器喺屋企側嘅 IPv6 地址，裝置出街嘅嘢都交俾佢。
e: 2001:db8:50::1`]], (v) => [`A /${v} holds ${Number(v) === 64 ? "exactly one home network" : `${(2 ** (64 - Number(v))).toLocaleString("en")} home networks of size /64`}.`, `/${v} 有${Number(v) === 64 ? "一個屋企網絡" : ` ${(2 ** (64 - Number(v))).toLocaleString("en")} 個 /64 網絡`}。`]);

  T("ipv6-wan", /^ipv6\.(address|wan-prefix|gateway)$/, "street", { v6: true }, `
w: The fixed IPv6 numbers for the outside of the router: its address, how long the network part is, and the provider's router. || 路由器對外固定 IPv6 數字：地址、網絡部分長度、供應商路由器。
n: One wrong character and IPv6 stops; IPv4 sites keep working. || 錯一個字 IPv6 就停，IPv4 網站照行。
x: Address 2001:db8:1::2, length 64, gateway 2001:db8:1::1, copied from the letter. || 地址 2001:db8:1::2、長度 64、閘道 2001:db8:1::1，照抄封信。
u: With a fixed IPv6 address from the provider. || 供應商俾固定 IPv6。
l: Leave them for any automatic type. || 自動類型唔使理。
m: Mixing up the outside address and the home prefix. || 將對外地址同屋企前綴調轉。
s: What the letter says. || 跟封信。
b: Your brother types the colons as dots. || 你兄弟將冒號打成點。
e: 2001:db8:1::2`, [[/gateway$/, `
e: 2001:db8:1::1`], [/wan-prefix$/, `
e: 64
x: 64 means the first half of the address names the network and the rest names the device. || 64 即係前半係網絡，後半係裝置。`]]);

  T("ipv6-tunnel", /^ipv6\.(tun-|6rd-)/, "tunnel", { v6: true }, `
w: A tunnel wraps IPv6 packets inside ordinary IPv4 ones, so IPv6 works on a line that only knows IPv4. This is one end, or one measurement, of that tunnel. || 隧道將 IPv6 封包放入 IPv4，令淨係識 IPv4 嘅線都用到 IPv6。呢項係隧道其中一端或者其中一個數。
n: Right, IPv6 works through the tunnel. Wrong, IPv6 sites hang while the rest works. || 啱就有 IPv6，錯就 IPv6 網站卡住，其他照行。
x: The tunnel server is 198.51.100.7, your end is 2001:db8:9::2/64, and packets up to 1480 bytes fit. || 隧道伺服器 198.51.100.7，你呢端 2001:db8:9::2/64，1480 位元組內塞得落。
u: With a tunnel account or a 6rd provider. || 有隧道戶口或者 6rd 供應商。
l: Leave it for native IPv6. || 原生就唔使理。
m: A tunnel MTU of 1500. The wrapping needs 20 bytes. || 隧道 MTU 設 1500，包裝要 20 位元組。
s: What the tunnel provider's page shows. || 跟隧道供應商嗰頁。
b: Your brother asks what is at the other end of the tunnel. More internet. || 你兄弟問隧道另一端有乜，係更多互聯網。
on: The provider sends the 6rd numbers by itself. || 供應商自動俾 6rd 數字。
off: The numbers you typed are used. || 用你打嘅數字。
e: 198.51.100.7`, [
    [/tun-end$/, `
w: The IPv4 address of the tunnel provider's machine, where your wrapped packets are sent to be unwrapped. || 隧道供應商部機嘅 IPv4 地址，包好嘅封包送去嗰度拆。`],
    [/tun-address$/, `
w: The IPv6 address your router uses at its own end of the tunnel. || 路由器喺隧道自己呢端用嘅 IPv6 地址。
e: 2001:db8:9::2`],
    [/(tun-length|6rd-length)$/, `
e: 64`], [/6rd-length$/, `
w: How many bits of the provider's 6rd prefix come before your own IPv4 bits. || 供應商 6rd 前綴有幾多位元，之後先係你 IPv4 嘅位元。
x: A prefix 2001:db8::/32 and all 32 IPv4 bits make a /64 for your home. || 前綴 2001:db8::/32 加 32 個 IPv4 位元，啱啱係屋企嘅 /64。
e: 32`],
    [/tun-mtu$/, `
w: The biggest IPv6 parcel that fits after the IPv4 wrapping of 20 bytes is added. || 加咗 20 位元組 IPv4 包裝之後，仲塞得落幾大嘅 IPv6 包。
e: 1480`],
    [/tun-ttl$/, `
w: How many routers the wrapped packet may cross before it is thrown away. || 包好嘅封包最多過幾多部路由器。
x: With 1 the parcel dies at the first router; with 255 it can cross the world. || 設 1 第一部就掉，255 可以去到天腳底。
e: 255`],
    [/6rd-auto$/, `
w: Lets the provider send the 6rd numbers together with the ordinary address, so nothing is typed by hand. || 令供應商連普通地址一齊送 6rd 數字，唔使自己打。`],
    [/6rd-prefix$/, `
w: The front of every 6rd address your provider builds. Your own IPv4 address is added behind it. || 供應商 6rd 地址嘅前面部分，後面加你嘅 IPv4。
e: 2001:db8::`],
    [/6rd-relay$/, `
w: The provider's border relay: the machine that unwraps your packets and sends them on as IPv6. || 供應商嘅邊界中繼，拆開你嘅封包再當 IPv6 送出去。
e: 198.51.100.1`],
    [/6rd-ip4$/, `
w: How many bits of your IPv4 address are shared by every customer and therefore left out. 0 uses all of it. || 你 IPv4 地址有幾多位元係所有客一樣、可以略去。0 即係全用。
x: If every customer has 10.x.x.x, 8 leading bits are the same and can be left out. || 如果個個客都係 10.x.x.x，頭 8 位元一樣就可以略去。
e: 0`]]);

  T("ipv6-dns", /^ipv6\.dns/, "dns", { v6: true }, `
w: Name servers reached over IPv6. They answer the same questions as ordinary ones; they just live at longer addresses. || 用 IPv6 去嘅 DNS 伺服器，答嘅問題一樣，只係地址長啲。
n: Usually nothing. A dead one makes first visits slow. || 通常冇感覺，死咗就第一次開網站慢。
x: 2606:4700:4700::1111 and 2620:fe::fe are two public ones run by different organisations. || 2606:4700:4700::1111 同 2620:fe::fe 係兩個唔同機構嘅公共伺服器。
u: When you chose your own for IPv4 and want the same here. || IPv4 自己揀咗，呢度想一樣。
l: Automatic otherwise. || 其他用自動。
m: Setting filtered DNS for IPv4 and forgetting IPv6, so the filter has a hole. || IPv4 設咗過濾，唔記得 IPv6，留咗個窿。
s: Automatic, or the IPv6 twins of your IPv4 choice. || 自動，或者同 IPv4 一對嘅。
b: Your brother found that hole first. || 個窿就係你兄弟最先搵到。
on: The provider's name servers are used. || 用供應商嘅。
off: The servers you typed are used. || 用你打嘅。
e: 2606:4700:4700::1111`, [[/dns2$/, `
w: The second IPv6 name server is asked when the first stays silent. Choose another organisation. || 第一個冇回應就問第二個，揀另一個機構。
e: 2620:fe::fe`], [/dns3$/, `
w: A third IPv6 name server, only needed if both others are often slow. || 第三個，頭兩個都成日慢先需要。
e: 2606:4700:4700::1001`]]);

  T("ipv6-hand", /^(ipv6\.(autoconf|pool-start|pool-end|lease)|wan-ipv6-extras\.(radvd|dhcp6s))$/, "pool", { v6: true }, `
w: How devices at home get their IPv6 address. With SLAAC the router announces the front part and each device invents the rest. With DHCPv6 the router hands out addresses from a pool. || 屋企裝置點攞 IPv6。SLAAC 由路由器公佈前面，裝置自己作後面；DHCPv6 由路由器喺一段入面派。
n: Devices reconnect and may show different IPv6 addresses. || 裝置重連，IPv6 地址可能唔同。
x: SLAAC: the phone hears 2001:db8:50::/64 and picks an ending. Pool: it is given one between ::1000 and ::2000. || SLAAC：電話聽到 2001:db8:50::/64 自己揀尾；地址池：派 ::1000 至 ::2000 其中一個。
u: A pool when you need to know who has which address. || 要知邊個用邊個地址就用地址池。
l: SLAAC for most homes; some phones never ask for DHCPv6. || 大部分用 SLAAC，有啲電話唔識 DHCPv6。
m: A pool with the start above the end. || 起點大過終點。
s: SLAAC with announcements on. || SLAAC，開公告。
b: Your brother's phone picks its own address. It has boundary issues too. || 你兄弟電話自己揀地址，同佢一樣冇界線。
on: The router offers this to devices at home. || 路由器向裝置提供。
off: Devices do not get it from this router. || 裝置唔會由呢部路由器攞到。
e: 1000
o[0]: Each device makes its own address from the announcement. || 裝置聽公告自己作地址。
o[1]: The router hands out addresses from the pool. || 路由器喺地址池派。`, [[/pool-end$/, `
e: 2000`], [/lease$/, `
w: How long a handed-out IPv6 address stays valid before the device asks again. || 派出嘅 IPv6 地址有效幾耐，之後再問。
x: 86400 seconds is one day: a phone that comes home every evening keeps its address. || 86400 秒即一日，電話夜夜返屋企就保持地址。
e: 86400`], [/radvd$/, `
w: Router advertisements are the announcements that tell home devices an IPv6 network exists and where its exit is. Without them, devices have no IPv6 route. || 路由器公告話俾裝置知有 IPv6 網絡同出口喺邊。冇公告裝置就冇 IPv6 路線。`], [/dhcp6s$/, `
w: The DHCPv6 server hands IPv6 addresses and name servers to devices that ask for them. || DHCPv6 伺服器向有問嘅裝置派 IPv6 地址同 DNS。`]]);

  T("ipv6-manners", /^wan-ipv6-extras\.(defrtr|release)$/, "route", { v6: true }, `
w: How the router behaves towards the provider on IPv6. || 路由器喺 IPv6 點對供應商。
n: Usually nothing at all until the day the line is restarted. || 通常冇感覺，重開條線嗰日先知。
x: After a restart the router announces itself, accepts the way out, and the whole home has IPv6 again. || 重開後路由器報到、接受出口，全屋又有 IPv6。
u: Leave it on for an ordinary provider. || 普通供應商就開。
l: Change it only on the provider's advice. || 供應商講先改。
m: Turning it off while hunting another fault and losing IPv6 as well. || 搵其他問題順手關咗，連 IPv6 都冇埋。
s: On. || 開。
b: Your brother does not notice. This is as good as it gets. || 你兄弟冇發現，已經係最好結果。`, [[/defrtr$/, `
w: The provider's router announces "send everything to me". Accepting that gives the home its IPv6 way out. || 供應商路由器公佈「全部交俾我」，接受咗屋企就有 IPv6 出口。
on: The provider's announced exit is used. || 用供應商公佈嘅出口。
off: IPv6 needs a route you set yourself. || 要自己設 IPv6 路線。`], [/release$/, `
w: When the connection stops, the router can hand its address back politely instead of just going silent. Some providers will not lend a new one until the old is returned. || 停線嗰陣路由器可以有禮貌還返地址，唔係突然收聲。有啲供應商未收返舊嘅唔借新嘅。
on: The address is returned when stopping. || 停嗰陣還地址。
off: The address is simply left to expire. || 等佢自己過期。`]]);
};

// How many addresses a network mask leaves for devices.
export function maskSays(v) {
  const bits = v.split(".").reduce((n, o) => n + [...Number(o).toString(2)].filter((b) => b === "1").length, 0);
  const hosts = Math.max(0, 2 ** (32 - bits) - 2);
  return [`A /${bits} street: room for ${hosts.toLocaleString("en")} ${hosts === 1 ? "device" : "devices"} beside the first and last number.`, `/${bits} 嘅街：除頭尾兩個，有位俾 ${hosts.toLocaleString("en")} 部裝置。`];
}
