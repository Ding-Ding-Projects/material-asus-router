// What each VPN, USB, cloud, hardware and router management setting really does. The line format is explained in ../topics.js.
import { maskSays } from "./internet.js";

export default (T) => {
  T("ovpn-server", /^vpn\.openvpn(\.(port|proto))?$/, "tunnel", {}, `
w: An OpenVPN server at home is a private door: a phone with the right file and account gets an encrypted tunnel into your house from anywhere. || 屋企 OpenVPN 伺服器係道私人門：有啱嘅檔案同戶口嘅電話，喺邊都有條加密隧道返屋企。
n: Nothing at home. Away, connected devices behave as if they were on your sofa. || 屋企冇感覺；出面連咗就好似坐喺梳化。
x: Mia at a cafe opens the tunnel to maple.example.com and reads a file on cellar-nas. || Mia 喺咖啡店開隧道去 maple.example.com，睇 cellar-nas 嘅檔案。
u: To reach home without opening other doors. || 想返屋企又唔開其他門。
l: Off when nobody connects. || 冇人連就關。
m: Forgetting a stable name, so the file points at an old address. || 冇固定嘅名，檔案指住舊地址。
s: On with UDP and Dynamic DNS, if you use it. || 有用就開，UDP 加動態 DNS。
b: Your brother wants an account "for homework". In another country. || 你兄弟想要戶口「做功課」，喺外國做。
on: Devices with a file and account may connect. || 有檔案同戶口嘅可以連。
off: Nobody can connect this way. || 冇人可以咁連。
e: 1194
o[udp]: Quick, and the usual choice. || 快，平時用。
o[tcp]: Slower, but passes strict networks that block UDP. || 慢，但過到封 UDP 嘅網絡。`, [[/port$/, `
w: The number of the VPN door on your public address. The files on phones carry the same number. || 公開地址上 VPN 門嘅號碼，電話嘅檔案都係同一個。
x: On 443 with TCP a hotel network lets it through, because it looks like the port of an ordinary web page. || TCP 443 酒店網絡會放行，因為同普通網頁用同一端口。
m: Changing it without making new files for the phones. || 改咗冇幫電話整新檔。
s: 1194. || 1194。`]]);

  T("wg-server", /^vpn\.wireguard(\.port)?$/, "tunnel", { wg: true }, `
w: WireGuard is a newer, smaller VPN. Each device has its own key; the tunnel starts almost at once and survives changing networks. || WireGuard 係新啲細啲嘅 VPN，每部裝置有自己密鑰，差唔多即時通，轉網絡都唔斷。
n: Nothing at home. Phones connect quicker than with OpenVPN and use less charge. || 屋企冇感覺，電話連得快過 OpenVPN，慳電啲。
x: Mia walks out of the house: the tunnel moves from Wi-Fi to mobile data without dropping the call. || Mia 行出門，隧道由 Wi-Fi 轉流動數據，通話冇斷。
u: For phones and laptops away from home. || 出門嘅電話、電腦。
l: Off when nobody connects. || 冇人連就關。
m: Sharing one device file between two phones: they keep knocking each other off. || 兩部電話用同一個檔，會互相踢走。
s: On with one file for each device. || 開，每部裝置一個檔。
b: Your brother copies your file. Now neither of you has a tunnel. || 你兄弟抄咗你個檔，而家兩個都冇隧道。
on: Devices with a key may connect. || 有密鑰嘅可以連。
off: Nobody can connect this way. || 冇人可以咁連。
e: 51820`, [[/port$/, `
w: The UDP number WireGuard listens on. It stays silent to strangers: without a valid key there is no answer at all. || WireGuard 聽嘅 UDP 號碼，陌生人冇有效密鑰完全冇回應。
x: A scanner tries 51820 and hears nothing, exactly as if it were closed. || 掃描器試 51820 乜都聽唔到，好似關咗。
s: 51820. || 51820。`]]);

  T("vpn-network", /^vpn-pro\.(ovpn\.(subnet|size)|wg\.address)$/, "pool", { vpn: true }, `
w: Connected devices live on a small network of their own, with addresses from this range. It must differ from your home range, and ideally from the cafe's. || 連入嚟嘅裝置住喺自己細網絡，地址由呢個範圍出。唔可以同屋企一樣，最好同咖啡店都唔同。
n: Connected devices reconnect with new addresses. || 連住嘅裝置重連攞新地址。
x: With 10.8.0.0/24, Mia's phone becomes 10.8.0.2 while home stays on 198.51.100.x. || 用 10.8.0.0/24，Mia 電話係 10.8.0.2，屋企照用 198.51.100.x。
u: When the range clashes with a network you visit. || 同你去嘅網絡撞。
l: Leave it otherwise. || 其他唔好郁。
m: Using the home range, so nobody can tell inside from outside. || 用屋企範圍，入面出面分唔開。
s: 10.8.0.0/24 or 10.6.0.1/24. || 10.8.0.0/24 或 10.6.0.1/24。
b: Your brother asks if a /8 would be faster. No. || 你兄弟問 /8 會唔會快啲，唔會。
e: 10.8.0.0`, [[/wg\.address$/, `
e: 10.6.0.1/24`]], (v) => maskSays(v));

  T("vpn-reach", /^vpn-pro\.(ovpn\.(lan|c2c|dns)|wg\.(lan|dns))$/, "tunnel", { reach: true }, `
w: What a connected device can reach once it is inside the tunnel. || 裝置入咗隧道之後去到邊。
n: Files, printers or names at home appear or vanish for connected devices. || 連住嘅裝置見到或者見唔到屋企檔案、打印機同名。
x: With the home network allowed, Mia opens cellar-nas from the cafe; without it she reaches only the router. || 准去屋企網絡，Mia 喺咖啡店開到 cellar-nas；唔准就淨係到路由器。
u: When you need your home devices from outside. || 喺出面要用屋企裝置。
l: Off for people you only lend a tunnel to. || 淨係借隧道俾人就關。
m: Wondering why files are missing with this off. || 關咗仲問啲檔案去咗邊。
s: On for family. || 屋企人就開。
b: Your brother reaches your printer from a beach and prints one page. || 你兄弟喺沙灘連到你打印機，印咗一頁。
on: Connected devices may. || 連住嘅裝置可以。
off: Connected devices may not. || 唔可以。`, [[/c2c$/, `
w: Lets devices inside the tunnel talk to each other, not only to home. || 令隧道入面嘅裝置可以互相傾。
x: Mia's phone and Lily's laptop, both away, share a file directly through home. || Mia 電話同 Lily 電腦都喺出面，經屋企直接傳檔。
m: On for people who do not know each other. || 互不相識嘅人都開。
s: Off. || 關。`], [/ovpn\.dns$/, `
w: Connected devices ask your router for names, so home names work and your DNS filters travel along. || 連住嘅裝置問你路由器查名，屋企名用到，過濾都跟住。
x: cellar-nas.home.lan opens in a hotel, and ads stay filtered. || 酒店開到 cellar-nas.home.lan，廣告照擋。`], [/wg\.dns$/, `
w: The name server written into each device file. The router's own address keeps home names and filters working while away. || 寫入每部裝置檔嘅 DNS，用路由器地址就出門都有屋企名同過濾。
x: With 198.51.100.1, cellar-nas.home.lan opens in a hotel. || 設 198.51.100.1，酒店開到 cellar-nas.home.lan。
e: 198.51.100.1`]]);

  T("ovpn-crypto", /^vpn-pro\.ovpn\.(cipher|comp)$/, "lock", { vpn: true }, `
w: How the tunnel's contents are scrambled, or squeezed. Both ends must agree; GCM ciphers encrypt and check in one step. || 隧道內容點加密或者壓縮，兩邊要一樣。GCM 一步加密兼驗證。
n: Devices with the old setting cannot connect until they get a new file. || 用舊設定嘅裝置要新檔先連到。
x: AES-256-GCM on the router and in the phone's file: connected. Only one changed: refused. || 路由器同電話檔都係 AES-256-GCM 就通；淨係改一邊就拒絕。
u: When setting up the server. || 設定伺服器嗰陣。
l: Leave it when devices already connect. || 已經連到就唔好郁。
m: Changing it from outside, through the very tunnel it cuts. || 喺出面經呢條隧道改，自己斬斷自己。
s: AES-256-GCM, compression off. || AES-256-GCM、壓縮關。
b: Your brother picks the longest name. This time he is right. || 你兄弟揀最長嗰個名，今次啱。
o[AES-128-CBC]: Older style, accepted by very old clients. || 舊式，好舊嘅都收。
o[AES-256-CBC]: Older style with a longer key. || 舊式，密鑰長啲。
o[AES-128-GCM]: Modern and fast. || 現代又快。
o[AES-256-GCM]: Modern, with the longest key. || 現代，密鑰最長。
o[-1]: Nothing is squeezed, which leaks nothing. || 唔壓縮，唔會洩漏。
o[adaptive]: Squeezes when it seems to help; an old option with known risks. || 有用先壓，舊選項，有已知風險。
o[lz4-v2]: Always offers LZ4 squeezing; the same risks apply. || 用 LZ4 壓縮，風險一樣。`, [[/comp$/, `
w: Compression squeezes packets before they are encrypted. The size that remains can hint at what is inside, so modern advice is off. || 加密之前壓縮，剩低嘅大細會透露內容，現代建議關。
x: A page that mixes your data with an attacker's guess gets shorter when the guess is right. That is the leak. || 頁面混入攻擊者估嘅字，估啱就短啲，咁就洩漏。
s: Off. || 關。`]]);

  T("vpn-accounts", /^vpn-pro\.(ovpn\.(userpass|users)|wg\.(peers|public|private))$/, "card", { to: "vpn" }, `
w: Who may come through the private door. OpenVPN can ask for a user name and password as well as the file; WireGuard knows each device by its key. || 邊個可以過私人門。OpenVPN 除咗檔案仲可以要戶口密碼；WireGuard 用密鑰認裝置。
n: A removed account or device can no longer connect. || 刪咗嘅戶口或裝置連唔到。
x: When Noah loses his phone, only that phone's entry is removed; the others keep working. || Noah 唔見電話，淨係刪嗰部，其他照用。
u: One entry for each person or device. || 每人或每部裝置一項。
l: Do not share one entry between people. || 唔好幾個人用同一個。
m: One account called family for everybody. || 全部人用一個叫 family 嘅戶口。
s: One each. || 一人一個。
b: Your brother's password is your name. Change it. || 你兄弟密碼係你個名，改咗佢。
on: A name and password are asked for as well. || 仲要名同密碼。
off: The file alone is enough. || 有檔就得。
e: mia-phone`, [[/wg\.public$/, `
w: The router's public key is like an open padlock you hand out: anyone may have it, and it only lets them lock messages to you. || 路由器公鑰好似派出去嘅開鎖頭，人人可以有，淨係用嚟鎖訊息俾你。
x: It goes into the Peer section of every phone's file. || 放入每部電話檔嘅 Peer 部分。
m: Mixing it up with the private key. || 同私鑰搞亂。`], [/wg\.private$/, `
w: The router's private key is the only key that opens the padlocks it handed out. It stays on the router, hidden. || 私鑰係唯一開到派出嗰啲鎖嘅匙，留喺路由器，收埋。
x: If it were replaced, every phone would need a new file. || 換咗嘅話每部電話都要新檔。
m: Copying it into a message "for safety". || 為咗「安全」抄入訊息。`]]);

  T("vpnc-start", /^vpn-pro\.ovpnc\.start$/, "tunnel", { out: true }, `
w: Which outgoing VPN clients connect by themselves after the router restarts. || 路由器重開之後，邊啲對外 VPN 自己連返。
n: After a power cut the chosen tunnels come back without you. || 停電之後揀咗嘅自己返。
x: Client 1 chosen: at 03:00 the power blinks, at 03:04 the TV is abroad again. || 揀咗客戶端 1：03:00 閃電，03:04 電視又去返外國。
u: For a tunnel that should always be up. || 想成日開住嘅隧道。
l: None for a tunnel you use now and then. || 間中用嘅唔揀。
m: Choosing two that both carry all traffic. || 揀兩個都載全部流量嘅。
s: Only the one you rely on. || 淨係你靠嗰個。
b: Your brother's streaming country changes after every storm. || 每次打風之後你兄弟睇片就換個國家。
e: 1`, [], (v, l) => [`${l.en} reconnects by itself after a restart.`, `${l.yue} 重開之後自己連返。`]);

  T("vpnc-login", /^vpn-pro\.(ovpnc\d\.(desc|user|password)|wgc\d\.(private|public))$/, "card", { to: "vpn" }, `
w: Your account at a VPN provider, as far as this one client needs it. || 你喺 VPN 供應商嘅戶口，呢個客戶端用到嘅部分。
n: Wrong, the tunnel never comes up. Right, you forget it exists. || 錯就通唔到，啱就唔記得有佢。
x: A provider hands out user maple-01 and a password made only for routers. || 供應商俾用戶 maple-01 同路由器專用密碼。
u: When this client is in use. || 用緊呢個客戶端。
l: Leave unused clients empty. || 冇用嘅留空。
m: Typing the website password where the provider has a separate one for devices. || 打網站密碼，其實供應商另有裝置密碼。
s: Exactly as on the provider's page. || 跟足供應商頁。
b: Your brother shares the account with six friends. The seventh was you. || 你兄弟同六個朋友共用，第七個係你。
e: maple-01`, [[/desc$/, `
w: A label for you. It never leaves the router and changes nothing about the tunnel. || 俾你睇嘅標籤，唔會出街，唔影響隧道。
x: "Film country" says more than "Client 3". || 「睇戲國」好過「客戶端 3」。
e: Film country`], [/public$/, `
w: The provider's public key: your router uses it to be sure it is talking to the real server. || 供應商公鑰，路由器用佢確認係真伺服器。
x: One character short, and the tunnel stays silent without any error. || 少一個字，隧道冇聲氣又冇錯誤。
e: the PublicKey line`], [/wgc\d\.private$/, `
w: The private key the provider made for this router. It proves that you are you, so it stays hidden. || 供應商俾呢部路由器嘅私鑰，證明你係你，所以收埋。
x: Two routers with the same key knock each other off. || 兩部路由器用同一條會互相踢走。`]]);

  T("vpnc-server", /^vpn-pro\.(ovpnc\d\.(addr|port|proto)|wgc\d\.(host|port|address|dns|enable))$/, "tunnel", { out: true }, `
w: Where this router's own tunnel goes: the provider's server, its door number and the way of speaking. Traffic sent through it leaves the internet from over there. || 路由器自己隧道去邊：供應商伺服器、門號、講嘢方式。行佢嘅流量會喺嗰邊出互聯網。
n: Sites see the provider's address instead of yours, and everything through it is a little slower. || 網站見到供應商地址唔係你嘅，行佢會慢少少。
x: vpn.example.com on port 1194 with UDP: the TV appears to be at 198.51.100.80. || vpn.example.com 端口 1194 UDP：電視好似喺 198.51.100.80。
u: For a VPN service or the office. || 用 VPN 服務或公司。
l: Leave unused clients alone. || 冇用嘅唔好理。
m: A server name with https:// in front. || 伺服器名前面加 https://。
s: As on the provider's page, UDP. || 跟供應商，UDP。
b: Your brother is in Norway tonight, and it is slow there. || 你兄弟今晚「喺挪威」，嗰邊好慢。
on: The router connects to the provider. || 路由器連去供應商。
off: This tunnel stays down. || 呢條隧道唔開。
e: vpn.example.com
o[udp]: Quicker; used unless a network blocks it. || 快，除非俾人封。
o[tcp-client]: Slower, but gets through strict networks. || 慢，但過到嚴格網絡。`, [[/wgc\d\.port$/, `
e: 51820
x: The line Endpoint = vpn.example.com:51820 gives both the server and this number. || Endpoint = vpn.example.com:51820 一行有齊伺服器同呢個數。`], [/ovpnc\d\.port$/, `
e: 1194
x: Some providers also listen on 443, which hotels seldom block. || 有供應商都聽 443，酒店少封。`], [/address$/, `
w: The address this router wears inside the provider's tunnel. The provider chose it. || 路由器喺供應商隧道入面嘅地址，由供應商定。
x: Address = 10.64.0.5/32 in the file: the router is exactly that one address over there. || 檔案寫 10.64.0.5/32，路由器喺嗰邊就係呢一個。
m: Inventing one. || 自己作。
e: 10.64.0.5/32`], [/dns$/, `
w: The name server to use through this tunnel. The provider's own keeps lookups inside the tunnel too. || 行呢條隧道用嘅 DNS，用供應商嘅連查詢都留喺隧道。
x: With 10.64.0.1 the lookups leave through the tunnel as well. || 設 10.64.0.1，查詢都經隧道。
e: 10.64.0.1`]]);

  T("vpnc-split", /^(vpn-pro\.(ovpnc\d\.rgw|wgc\d\.allowed|director)|vpn-director-canvas\.rules)$/, "fork", {}, `
w: A fork in the road. This decides which traffic takes the VPN and which goes straight to the internet. || 路口分叉：邊啲流量行 VPN，邊啲直出互聯網。
n: Chosen devices appear at the VPN's address; others at yours. || 揀咗嘅裝置用 VPN 地址，其他用你嘅。
x: The TV 198.51.100.31 goes through the VPN, Mia's work laptop goes straight out. || 電視 198.51.100.31 行 VPN，Mia 工作電腦直出。
u: When only some devices need the VPN. || 淨係部分裝置要 VPN。
l: All traffic when you want everything through it. || 想全部行就揀全部。
m: Rules written, but the client not set to follow policy rules. || 寫咗規則，客戶端冇設跟規則。
s: Policy rules, with one line for each device. || 跟規則，每部裝置一行。
b: Your brother is routed. He prefers "redirected by fate". || 你兄弟俾人分流，佢話係命運安排。
on: The device rules decide. || 由裝置規則決定。
off: The rules are ignored. || 唔理規則。
o[0]: Only what the server or the list names goes through. || 淨係清單或伺服器講嘅行。
o[1]: Everything goes through the VPN. || 全部行 VPN。
o[2]: VPN Director rules decide device by device. || 由 VPN Director 逐部決定。
e: 198.51.100.31`, [[/allowed$/, `
w: AllowedIPs lists the destinations that take the tunnel. 0.0.0.0/0 means every one. || AllowedIPs 列出行隧道嘅目的地，0.0.0.0/0 即係全部。
x: 10.64.0.0/16 sends only the office through; the rest goes straight out. || 10.64.0.0/16 淨係公司行隧道，其他直出。
e: 0.0.0.0/0`]]);

  T("ipsec", /^vpn-pro\.ipsec$/, "tunnel", { ipsec: true }, `
w: A server for the VPN client that is already built into many phones and computers, so nothing has to be installed. || 俾好多電話電腦內置嘅 VPN 用，唔使裝嘢。
n: Nothing at home; away, the phone's own VPN menu can connect. || 屋企冇感覺，出門用電話自己 VPN 選單就連到。
x: An office tablet where no apps may be installed still reaches home. || 唔准裝程式嘅公司平板都連到屋企。
u: When devices cannot install WireGuard or OpenVPN. || 裝唔到 WireGuard 或 OpenVPN。
l: Off otherwise; keep one VPN. || 其他關，留一個 VPN 就夠。
m: Running three VPN servers at once. || 同時開三個 VPN 伺服器。
s: Off. || 關。
b: Your brother found the VPN menu on his phone. He feels like a spy. || 你兄弟搵到電話 VPN 選單，覺得自己係特務。
on: Built-in clients may connect. || 內置用戶端可以連。
off: They may not. || 唔可以。`);

  T("samba", /^(usb\.samba|usb-apps\.(samba\.|accounts)|network-services\.(wsdd|mdns)\.enable)/, "share", {}, `
w: Windows file sharing (Samba) makes the USB drive look like a shared folder that computers at home open and save to. || Windows 檔案分享（Samba）令 USB 碟好似共用資料夾，屋企電腦可以開同存。
n: The drive appears or disappears on computers; open files close. || 電腦見到或者見唔到隻碟，開緊嘅檔會關。
x: On Lily's laptop, maple-router shows a folder called photos. || Lily 電腦見到 maple-router，入面有個 photos。
u: To share a drive at home. || 喺屋企分享隻碟。
l: Off without a drive. || 冇碟就關。
m: Open to anyone, with the family documents on it. || 人人開到，入面有家庭文件。
s: On, accounts only. || 開，淨係有戶口嘅人。
b: Your brother names his folder "taxes". It is films. || 你兄弟資料夾叫「報稅」，入面係戲。
on: Computers at home can use it. || 屋企電腦用到。
off: It is not offered. || 唔提供。
e: maple-router
o[1]: No account needed: anyone at home opens every share. || 唔使戶口，屋企人人開到。
o[4]: A name and password from the list are needed. || 要清單上嘅名同密碼。`, [[/workgroup/, `
w: The neighbourhood name old Windows versions group computers by. It is a label, not a lock. || 舊 Windows 分組用嘅名，係標籤唔係鎖。
x: WORKGROUP on every computer lists them together. || 全部用 WORKGROUP 就列埋一齊。
e: WORKGROUP`], [/accounts/, `
w: The people who may open the shares, each with a name and a password. The list itself stays hidden. || 可以開分享嘅人，各有名同密碼，清單收埋。
x: mia may write, noah may only read. || mia 可以寫，noah 淨係睇。
e: mia`], [/wsdd/, `
w: Newer Windows no longer browses the old way. This announces the shared drive so it shows up under Network. || 新 Windows 唔再用舊方法瀏覽，呢項會宣佈隻碟，喺「網絡」見到。
x: Without it, typing \\\\maple-router still works, but nothing shows in the list. || 冇佢打 \\\\maple-router 照用，清單就見唔到。`], [/mdns/, `
w: Bonjour lets devices announce themselves as name.local, so Apple devices and printers find shared drives without addresses. || Bonjour 令裝置用 name.local 報名，Apple 裝置同打印機唔使地址都搵到。
x: A Mac opens maple-router.local for its backup. || Mac 備份開 maple-router.local。`]]);

  T("ftp", /^(usb\.ftp|usb-apps\.ftp\.)/, "share", { ftp: true }, `
w: FTP is a file service from the 1970s. It works with old scanners and cameras, and it sends names, passwords and files unencrypted. || FTP 係七十年代嘅檔案服務，舊掃描器同鏡頭識用，但名、密碼、檔案都冇加密。
n: Old devices can drop files on the drive. || 舊裝置放到檔入碟。
x: The office scanner saves scan-001.pdf into the folder called scans. || 掃描器將 scan-001.pdf 存入 scans。
u: For a device that knows nothing newer. || 淨係識 FTP 嘅裝置。
l: Off otherwise. || 其他關。
m: Opening it to the internet. || 開俾互聯網。
s: Off. || 關。
b: Your brother thinks FTP is a football team. || 你兄弟以為 FTP 係球隊。
on: Files can be sent with FTP. || 可以用 FTP。
off: FTP is not offered. || 唔提供 FTP。
e: 5
o[1]: Anyone may sign in without a password. || 冇密碼都入到。
o[2]: A name and password from the list are needed. || 要清單名同密碼。`, [[/users$/, `
w: How many people can be signed in at once. The next one waits until someone leaves. || 同時幾多人登入，多咗要等人走。
x: With 5, the sixth scanner gets "too many users". || 設 5，第六部見到「太多用戶」。`]]);

  T("media", /^(usb\.media|usb-apps\.media\.name)$/, "share", { tv: true }, `
w: A media server lists the films, music and pictures on the drive so TVs and speakers can play them without a computer. || 媒體伺服器列出碟上嘅戲、音樂、相，電視喇叭唔使電腦都播到。
n: The drive may be busy for a while as it builds the list. || 建清單時隻碟會忙一陣。
x: The TV shows "Maple films" and plays holiday.mp4 from the drive. || 電視見到「Maple films」，播碟上 holiday.mp4。
u: With a film collection and a smart TV. || 有片又有智能電視。
l: Off without a drive. || 冇碟就關。
m: Expecting it to convert a format the TV cannot play. || 以為會轉換電視播唔到嘅格式。
s: On with films, off otherwise. || 有片就開。
b: Your brother renames the server. Now the TV insults you. || 你兄弟改咗個名，而家電視鬧你。
on: TVs and speakers can browse the drive. || 電視喇叭睇到。
off: They cannot. || 睇唔到。
e: Maple films`);

  T("timemachine", /^(usb\.timemachine|usb-apps\.tm\.size)$/, "share", { mac: true }, `
w: Lets Macs back up to the drive by themselves, every hour while they are at home, and keeps older versions. || 令 Mac 喺屋企時每小時自動備份，保留舊版本。
n: The first backup takes hours; later ones minutes. || 第一次幾個鐘，之後幾分鐘。
x: Mia deletes a chapter on Tuesday and fetches Monday's version back. || Mia 星期二刪咗一章，攞返星期一嗰版。
u: With a Mac and a large drive. || 有 Mac 同大碟。
l: Off without Macs. || 冇 Mac 就關。
m: No size limit on a drive that also holds films: backups fill it. || 隻碟仲有戲又冇上限，備份會塞滿。
s: On with about twice the Mac's own storage as the limit. || 開，上限大約 Mac 容量兩倍。
b: Your brother asks why the film folder is full of you. || 你兄弟問點解戲資料夾塞滿你。
on: Macs can back up to the drive. || Mac 可以備份。
off: They cannot. || 唔可以。
e: 500`);

  T("drive-services", /^network-services\.(nfs\.|print\.|usb\.)/, "share", {}, `
w: A service that the USB port offers to the rest of the home. || USB 埠俾全屋用嘅服務。
n: Only devices that use it notice. || 淨係有用嘅裝置有感覺。
x: A Linux computer mounts the folder photos from the router. || Linux 電腦掛載路由器嘅 photos。
u: When a device at home needs it. || 屋企有裝置要。
l: Off otherwise. || 其他關。
m: Turning every sharing service on at once. || 全部分享服務一齊開。
s: Off. || 關。
b: Your brother prints 40 pages to test it. || 你兄弟印四十頁嚟試。
on: The service is offered at home. || 喺屋企提供。
off: The service is not offered. || 唔提供。
e: /tmp/mnt/maple/photos
o[0]: The drive spins all the time. || 隻碟一直轉。`, [[/nfs/, `
w: NFS shares folders the way Linux and Unix computers like. It has no sign-in of its own: whoever's address is allowed can open it. || NFS 係 Linux、Unix 鍾意嘅分享方式，冇登入，地址獲准就開到。
m: Allowing every address. || 准晒所有地址。`], [/print/, `
w: Shares a printer plugged into the router's USB port with every computer, through the old LPR language. || 用舊 LPR 將插喺路由器 USB 嘅打印機分享俾全屋。
x: The 2011 laser printer in the hall prints from any laptop. || 走廊 2011 年鐳射打印機，邊部電腦都印到。`], [/usb\.idle/, `
w: A hard drive that nobody uses can stop spinning. It is quieter and wears less, and needs some seconds to wake. || 冇人用嘅硬碟可以停轉，靜啲、少磨損，醒要幾秒。
x: After 30 quiet minutes the drive sleeps; the next film starts ten seconds late. || 靜三十分鐘就瞓，下一套戲遲十秒。
u: With a spinning drive that is used now and then. || 會轉嘅碟、間中用。
l: Never for a flash stick or constant recording. || 手指或者不停錄影就永不。
m: Ten minutes with a camera that writes every eleven. || 設十分鐘，鏡頭每十一分鐘寫一次。
s: 30 minutes. || 30 分鐘。`]], (v, l) => [`The drive stops spinning after ${l.en} of quiet.`, `靜咗${l.yue}就停轉。`]);

  T("snmp", /^network-services\.snmp\.enable$/, "logs", { chart: true }, `
w: SNMP lets a monitoring program at home ask the router for its counters every few minutes and draw graphs. || SNMP 令屋企監察程式每幾分鐘問路由器計數，畫圖。
n: Nothing, unless such a program is asking. || 冇程式問就冇感覺。
x: A monitor at 198.51.100.12 reads traffic counters and draws the evening peak. || 198.51.100.12 嘅監察程式讀流量，畫出夜晚高峰。
u: With a monitoring program. || 有監察程式。
l: Off otherwise. || 其他關。
m: Leaving the well-known word "public" as its password. || 密碼留住人人識嘅「public」。
s: Off. || 關。
b: Your brother is the peak. || 高峰就係你兄弟。
on: Counters may be read. || 可以讀計數。
off: They may not. || 唔可以。`);

  T("cloud-drive", /^cloud\.(aicloud|webdav|cloudsync)/, "cloud", { files: true }, `
w: Reaches the files on your USB drive from outside, or keeps them in step with an online account. || 喺出面攞到 USB 碟嘅檔，或者同網上戶口同步。
n: Files become reachable from anywhere the sign-in works, for you and for anyone who guesses it. || 有登入就邊度都攞到，你得，估中嘅人都得。
x: Mia opens the folder called recipes on her phone in a shop. || Mia 喺舖頭用電話開 recipes。
u: When you truly need files away from home and a VPN will not do. || 真係要喺出面攞檔，而 VPN 唔啱用。
l: Off when a VPN would do. || VPN 得就關。
m: A short password on a drive the whole internet can try. || 全世界試得到嘅碟用短密碼。
s: Off. || 關。
b: Your brother shares the link. With everyone. || 你兄弟分享條連結，俾晒所有人。
on: The service is working. || 服務開住。
off: The service is off. || 服務關咗。
e: 8443`, [[/webdav/, `
w: WebDAV opens the drive through web addresses, for apps that speak it. The secure port encrypts; the plain one does not. || WebDAV 用網址開碟，俾識嘅程式。安全端口有加密，普通冇。
x: A notes app saves to https://maple.example.com:8443/notes. || 筆記程式存去 https://maple.example.com:8443/notes。`], [/http$/, `
e: 8082
m: Using the plain port from outside: the password travels readable. || 喺出面用普通端口，密碼睇得到。`], [/cloudsync/, `
w: Cloud sync compares a folder on the drive with an online account and copies what changed. A deletion is copied too. || 雲端同步比較碟上資料夾同網上戶口，抄改咗嘅，連刪除都會抄。
x: A photo added at home appears online within minutes. || 屋企加張相，幾分鐘後網上都有。
m: Treating it as a backup. || 當佢係備份。`]]);

  T("voice-cloud", /^cloud\.(alexa|ifttt)/, "cloud", { voice: true }, `
w: Lets an outside service give the router a few commands, such as pausing the internet, because you linked your account to it. || 因為你連結咗戶口，外面服務可以叫路由器做少少嘢，例如暫停上網。
n: Commands work by voice or automatically; the router must be reachable by that service. || 可以用聲或自動叫，服務要搵到路由器。
x: "Pause the internet for Noah" at 18:00, and the tablet goes quiet. || 18:00 講「暫停 Noah 上網」，平板就靜。
u: When you already use that service. || 已經有用嗰個服務。
l: Off otherwise: one more door for someone else's company. || 其他關，多一道門俾人哋公司。
m: A speaker in the living room that obeys anyone. || 客廳喇叭人人叫到。
s: Off. || 關。
b: Your brother found out the speaker obeys him as well. || 你兄弟發現喇叭都聽佢話。
on: The service may give commands. || 服務可以叫。
off: It may not. || 唔可以。`, [[/token$/, `
w: The shared password of the link between IFTTT and this router. Whoever has it can send the commands. || IFTTT 同路由器之間嘅共用密碼，有佢就可以叫。
x: If it was shown in a screen recording, replace it. || 錄影影到就要換。`]]);

  T("speedtest", /^cloud\.speedtest\.enable$/, "gauge", { speed: true }, `
w: The router measures the internet line itself, without Wi-Fi in between. While it runs it fills the line on purpose. || 路由器自己量度條線，中間冇 Wi-Fi，量度時特登塞滿條線。
n: A short slow spell for everyone during a test. || 測試時大家慢一陣。
x: The router measures 940 down while a phone upstairs measures 210: the line is fine, the Wi-Fi is not. || 路由器量到 940，樓上電話 210，線冇事，Wi-Fi 有事。
u: To tell a slow line from slow Wi-Fi. || 分清線慢定 Wi-Fi 慢。
l: Off on a line with a data cap. || 有流量上限就關。
m: Testing during a call. || 通話時測。
s: Off, and test by hand. || 關，要用先手動測。
b: Your brother tests every ten minutes, then reports that the line is slow. || 你兄弟每十分鐘測一次，跟住話線慢。
on: Tests may run. || 可以測。
off: No tests are run. || 唔測。`);

  T("terms", /^cloud\.eula\./, "cert", { paper: true }, `
w: Shows whether this vendor's terms were accepted on the router. This app never accepts or withdraws them for you. || 顯示路由器有冇接受呢間公司條款，本程式唔會幫你接受或撤回。
n: Nothing changes here. Features that need the terms stay unavailable without them. || 呢度冇變，要條款嘅功能冇接受就用唔到。
x: Without the Trend Micro terms, AiProtection stays off whatever its switch says. || 冇接受 Trend Micro 條款，AiProtection 點開都冇用。
u: To understand why a feature refuses to start. || 想知點解有功能唔開。
l: It is for reading only. || 淨係睇。
m: Clicking accept on the router's page without reading. || 喺路由器頁冇睇就接受。
s: Your own decision, after reading. || 睇完自己決定。
b: Your brother has accepted every terms page ever written. || 你兄弟接受過世上所有條款。
o[0]: The terms are not accepted on the router. || 路由器未接受。
o[1]: The terms were accepted on the router. || 路由器已接受。`);

  T("clock", /^(sys\.timezone|system-pro\.tz\.)/, "clock", {}, `
w: Routers count time from one world clock; the zone and the summer rule turn it into the time on your wall. Schedules and logs use it. || 路由器用世界時間計，時區同夏令規則將佢變成你牆上時間，排程同記錄都用。
n: Schedules move, and log times change from now on. || 排程會移，記錄時間由而家起變。
x: A block at 21:00 with the zone one hour wrong starts at 20:00, and there are tears. || 21:00 封鎖，時區錯一個鐘就 20:00 開始，有人喊。
u: After moving, or when log times look wrong. || 搬屋，或者記錄時間唔啱。
l: Leave it when the clock is right. || 時間啱就唔好郁。
m: Correcting the hour by choosing a neighbouring zone instead of the summer rule. || 用隔籬時區嚟改一個鐘，其實係夏令規則。
s: The city you live in. || 你住嘅城市。
b: Your brother lives in his own time zone. It is not on the list. || 你兄弟有自己時區，清單冇。
on: The clock moves in summer. || 夏天會調。
off: The clock does not move. || 唔調。
o[UTC0]: World time, with no summer change. || 世界時間，冇夏令。
o[GMT0BST]: London, one hour ahead in summer. || 倫敦，夏天快一個鐘。
o[CET-1CEST]: Central Europe, one hour ahead of London. || 中歐，快倫敦一個鐘。
o[EST5DST]: New York and Toronto, five hours behind world time in winter. || 紐約、多倫多，冬天慢世界時間五個鐘。
o[PST8DST]: Los Angeles and Vancouver, eight hours behind in winter. || 洛杉磯、溫哥華，冬天慢八個鐘。
o[UTC-8]: Hong Kong and Singapore, eight hours ahead, no summer change. || 香港、新加坡，快八個鐘，冇夏令。
o[UTC-9]: Tokyo and Seoul, nine hours ahead. || 東京、首爾，快九個鐘。
o[UTC-10]: Ten hours ahead, as Sydney is in its winter. || 快十個鐘，即悉尼冬天嘅時間。
o[M3.2.0/2,M11.1.0/2]: Second Sunday of March to first Sunday of November. || 三月第二個星期日至十一月第一個星期日。
o[M3.5.0/2,M10.5.0/3]: Last Sunday of March to last Sunday of October. || 三月最後一個星期日至十月最後一個星期日。
o[M10.1.0/2,M4.1.0/3]: First Sunday of October to first Sunday of April. || 十月第一個星期日至四月第一個星期日。`);

  T("time-server", /^(sys\.ntp|system-pro\.(ntp\.|ntpd\.))/, "clock", { ntp: true }, `
w: The router has no reliable clock of its own, so it asks a time server after every start. It can also answer the same question for devices at home. || 路由器自己冇可靠時鐘，開機就問時間伺服器，亦可以幫屋企裝置答。
n: With a wrong server the clock may start years back, and secure pages complain about certificates. || 伺服器錯，時鐘可能退返幾年，安全網頁會投訴證書。
x: After a power cut the router asks pool.ntp.org and is right within seconds. || 停電後路由器問 pool.ntp.org，幾秒就啱。
u: When logs show the wrong year. || 記錄年份錯。
l: Leave a working server. || 正常就唔好郁。
m: One server that is also behind a filter you run. || 得一個，仲要喺自己過濾後面。
s: pool.ntp.org, with a second as reserve. || pool.ntp.org，再加一個後備。
b: Your brother's clock is five minutes fast, for excuses. || 你兄弟個鐘快五分鐘，用嚟搵藉口。
on: The router answers time questions at home. || 路由器喺屋企答時間。
off: Devices ask the internet themselves. || 裝置自己問互聯網。
e: pool.ntp.org`, [[/second$/, `
w: The reserve clock, asked when the first time server stays silent. || 後備時鐘，第一個冇聲先問。
e: time.example.com`], [/redirect/, `
w: Some cameras insist on a time server of their own choice. This answers them from the router instead. || 有啲鏡頭堅持問自己揀嘅，呢項由路由器代答。
x: A camera asks time.example.com; the router replies, and the camera never notices. || 鏡頭問 time.example.com，路由器答，鏡頭唔知。
on: Every time question is answered by the router. || 所有時間問題都由路由器答。
off: Devices reach the server they chose. || 裝置去自己揀嘅。`]]);

  T("web-page", /^(sys\.(webport|remoteweb)|system-pro\.(https\.|remote\.|login)|web-access\.(wan\.port|clientlist|autologout))/, "webdoor", {}, `
w: The router's own settings page has a door at home and, if allowed, one facing the internet. || 路由器自己設定頁喺屋企有道門，准嘅話對互聯網都有一道。
n: Bookmarks may need the new number, or the page may close for you. || 書籤可能要改號碼，或者你會入唔到。
x: At home: https://198.51.100.1:8443. From a cafe: nothing, unless you opened it, and a VPN is better. || 屋企：https://198.51.100.1:8443。咖啡店：冇，除非你開咗，VPN 好啲。
u: To tidy how you reach the page at home. || 執整屋企點入。
l: Keep the internet door shut. || 對互聯網嘅門關住。
m: Opening it "for a minute" while on holiday. || 去旅行「開一分鐘」。
s: HTTPS at home, nothing from outside. || 屋企 HTTPS，出面冇。
b: Your brother guesses the password. It is your birthday. Change it. || 你兄弟估密碼，係你生日，改咗佢。
on: The internet may knock on the page. || 互聯網可以敲門。
off: The page answers only at home. || 淨係屋企應。
e: 8443
o[0]: Plain HTTP: the password travels readable at home. || 普通 HTTP，密碼喺屋企網絡睇得到。
o[1]: Only encrypted HTTPS. || 淨係加密 HTTPS。
o[2]: Both doors work; use the HTTPS one. || 兩道都得，用 HTTPS。`, [[/webport$/, `
e: 80`], [/restrict|clientlist/, `
w: A guest list for the page: only these addresses may open it. Your own must be on it first. || 設定頁嘅賓客名單，淨係名單上嘅地址開到，自己要先上名單。
x: With only 198.51.100.20 listed, Mia's computer opens the page and nobody else does. || 淨係列 198.51.100.20，得 Mia 部電腦開到。
m: Saving a list without your own address. || 儲存咗冇自己地址嘅名單。
on: Only listed addresses. || 淨係名單上。
off: The list is not used. || 唔用名單。
e: 198.51.100.20`], [/autologout/, `
w: Signs you out of the router's page after this many idle minutes, so a forgotten tab does not stay open for everyone. || 閒幾多分鐘就登出，唔記得關嘅分頁唔會人人用到。
x: Mia leaves the kitchen laptop; after 30 minutes the page asks for the password again. || Mia 離開廚房電腦，30 分鐘後頁面再問密碼。
m: 0 on a shared computer. || 共用電腦設 0。
s: 30 minutes. || 30 分鐘。
e: 30`], [/login$/, `
w: The name you sign in to the router's page with. It is shown here and changed on the router. || 登入路由器頁嘅名，呢度顯示，喺路由器改。
x: A name other than the factory one makes guessing harder. || 唔用出廠名會難估啲。
e: maple`]]);

  T("ssh", /^(sys\.ssh|system-pro\.(ssh\.|telnet))/, "webdoor", { ssh: true }, `
w: SSH is an encrypted typing line to the router. This app uses it for everything it does. Telnet is the same idea without encryption. || SSH 係加密打字線去路由器，本程式靠佢做所有嘢。Telnet 一樣但冇加密。
n: Closed, this app loses the router; the safety net puts it back. || 關咗本程式就失去路由器，安全機制會還原。
x: From home, port 22 answers the app; from the internet the same knock is dropped. || 屋企 22 端口應，互聯網敲就掉。
u: Home network only, for this app. || 淨係屋企網絡，俾本程式用。
l: Never open to the internet. || 永遠唔好開俾互聯網。
m: Turning passwords off before the key works. || 鎖匙未用到就關密碼。
s: Home network only, key sign-in, wrong-password blocking on. || 淨係屋企、用鎖匙、擋錯密碼。
b: Your brother types "ssh" and waits. Nothing explodes. He is disappointed. || 你兄弟打「ssh」等，冇爆炸，好失望。
on: This is allowed. || 准許。
off: This is not allowed. || 唔准。
e: 22
o[2]: Only devices at home may connect. || 淨係屋企裝置可以連。
o[1]: The whole internet may try. || 全互聯網都可以試。
o[0]: Nobody may connect, this app included. || 冇人可以連，包括本程式。`, [[/pass$/, `
w: Whether a password is enough to sign in. With it off, only a key file opens the line, and guessing becomes pointless. || 係咪有密碼就得。關咗淨係鎖匙檔開到，估密碼冇意思。
x: Key tested, then passwords off: 10,000 guesses an hour now lead nowhere. || 試過鎖匙再關密碼，一個鐘估一萬次都冇用。
on: Passwords are accepted. || 收密碼。
off: Only keys are accepted. || 淨係收鎖匙。`], [/bfp$/, `
w: After several wrong passwords the address that tried is ignored for a while. || 錯幾次密碼，嗰個地址會俾人唔理一陣。
x: 198.51.100.77 gets a few tries and is then ignored. || 198.51.100.77 試幾次之後就冇人理。
on: Repeated guessing is blocked. || 擋重複估。
off: Guessing is not slowed down. || 唔會減慢。`], [/telnet$/, `
w: Telnet sends every character readable, the password included. Any device on the same network could listen. || Telnet 每個字都睇得到，包括密碼，同網絡裝置可以偷聽。
x: A curious visitor with a listening tool reads the password as it is typed. || 好奇客人用監聽工具，邊打邊見到密碼。
s: Off. || 關。`]]);

  T("cert", /^web-access\.le\./, "cert", {}, `
w: A certificate proves to the browser that the page really belongs to its name. Let's Encrypt issues free ones for a public name that points at this router. || 證書向瀏覽器證明個頁真係屬於個名。Let's Encrypt 免費俾指住呢部路由器嘅公開名。
n: The browser stops warning about the router's HTTPS page. || 瀏覽器唔再警告路由器 HTTPS 頁。
x: With maple.example.com the padlock is closed; by address, 198.51.100.1 still warns. || 用 maple.example.com 鎖頭關好；用 198.51.100.1 仲會警告。
u: With Dynamic DNS and the HTTPS page. || 有動態 DNS 同 HTTPS。
l: Off without a public name. || 冇公開名就關。
m: Trying again and again with a name that does not point home, until the weekly limit. || 個名冇指返屋企仲不停試，試到每週上限。
s: On when the name works; practice mode first. || 名用到就開，先用練習模式。
b: Your brother clicks past every warning anyway. || 你兄弟見警告一律撳過去。
on: This is used for the certificate. || 證書會用。
off: This is not used. || 唔用。
e: maple.example.com`, [[/staging/, `
w: Practice mode asks a test server for a pretend certificate, so mistakes do not use up the real weekly allowance. || 練習模式向測試伺服器要假證書，錯咗唔會用真嘅每週限額。
x: Practice succeeds, practice off, and the real one arrives at the first try. || 練習成功、關練習，真嘅一次就到。
s: On for the first try, then off. || 第一次開，之後關。`]]);

  T("syslog", /^system-pro\.log\./, "logs", {}, `
w: Copies every log line to another machine as it is written, so the story survives a restart of the router. || 記錄一寫就抄去第二部機，路由器重開都留到。
n: Nothing on the router; lines appear on the other machine. || 路由器冇感覺，另一部機有行出現。
x: Lines travel to 198.51.100.12 on port 514, and the crash at 02:10 can be read in the morning. || 行去 198.51.100.12 的 514 端口，02:10 死機朝早睇得返。
u: While hunting a fault that ends in a restart. || 追查會重開嘅問題。
l: Empty otherwise. || 其他留空。
m: An address outside home: the log is not encrypted. || 用屋企以外地址，記錄冇加密。
s: Empty. || 留空。
b: Your brother's 03:00 login is now in two places. || 你兄弟凌晨三點登入，而家有兩份記錄。
e: 198.51.100.12`, [[/port$/, `
e: 514`]]);

  T("lights", /^(sys\.led|system-pro\.led\.eth|hardware\.(led-|aura))/, "led", {}, `
w: Only the lights on the case. The network does not notice. || 淨係機身啲燈，網絡冇感覺。
n: The router goes dark or bright; nothing disconnects. || 路由器變暗或變光，冇嘢斷。
x: In Noah's bedroom the lights sleep from 21:00 to 07:00. || Noah 睡房，燈 21:00 至 07:00 瞓。
u: When the router lives where somebody sleeps. || 路由器擺喺有人瞓嘅房。
l: On when you use the lights to check for faults. || 靠燈睇問題就留着。
m: Taking dark lights for a dead router and pulling the plug. || 見冇燈以為死機就拔電。
s: Off at night. || 夜晚關。
b: Your brother thinks no lights means no Wi-Fi, and reports an outage. || 你兄弟以為冇燈即冇 Wi-Fi，報告斷網。
on: The lights are off. || 燈關咗。
off: The lights are on. || 燈開住。
e: 0123456@00:00-06:00`, [[/eth/, `
w: Only the small lights at the Ethernet ports. The others keep their own switch. || 淨係網線埠細燈，其他有自己掣。`], [/schedule/, `
w: Follows the painted hours: dark inside them, bright outside. || 跟塗好嘅時間：入面暗，出面光。
on: The painted hours are used. || 跟塗好時間。
off: The hours are ignored. || 唔理時間。`], [/aura$/, `
w: The colour lighting found on gaming routers. It is decoration. || 遊戲路由器嘅彩色燈，純裝飾。
on: The colour lighting shines. || 彩燈著。
off: The colour lighting is dark. || 彩燈熄。`], [/colour/, `
w: The colour as three amounts of red, green and blue light, from 0 to 255. || 顏色用紅、綠、藍三個數，0 至 255。
x: 79,91,213 is a calm blue; 255,0,0 is red. || 79,91,213 係靜藍，255,0,0 係紅。
b: Your brother picks the brightest. At night. || 你兄弟揀最光，仲要夜晚。
e: 79,91,213`]]);

  T("buttons", /^system-pro\.btn\./, "led", { button: true }, `
w: What happens when a person presses the button on the case. || 有人撳機身個掣會點。
n: The next press does the new thing. || 下次撳就做新嘢。
x: With the radio choice, a child who presses it turns Wi-Fi off for the house. || 揀咗開關 Wi-Fi，小朋友一撳全屋冇 Wi-Fi。
u: When you want one press to do exactly that. || 想一撳就做嗰樣。
l: Leave WPS if nobody presses it. || 冇人撳就留 WPS。
m: Forgetting what it does, and pressing it to find out. || 唔記得做乜，撳吓睇吓。
s: Lights on and off. || 開關燈。
b: Your brother presses it to find out. Every time. || 你兄弟次次都撳吓睇吓。
on: The button switches Wi-Fi. || 個掣開關 Wi-Fi。
off: The button keeps its other job. || 個掣做返原本嘅。
o[0]: Starts WPS, which lets a device join for about two minutes. || 開始 WPS，大約兩分鐘內裝置可以入。
o[1]: Turns the lights on or off. || 開關燈。`);

  T("usb-speed", /^system-pro\.usb\.mode$/, "lanes", { usb: true }, `
w: USB 3 moves files much faster, and its electronics make radio noise close to 2.4 GHz. USB 2 is slow and quiet. || USB 3 快好多，但電子雜訊近 2.4 GHz；USB 2 慢但靜。
n: After a restart, copying gets faster or 2.4 GHz gets calmer. || 重開後，抄檔快啲，或者 2.4 GHz 靜啲。
x: A drive beside the antennas at USB 3 costs the kitchen speaker its 2.4 GHz link; at USB 2 it is back. || 碟喺天線旁用 USB 3，廚房喇叭 2.4 GHz 斷；轉 USB 2 就返。
u: USB 2 when 2.4 GHz suffers with a drive plugged in. || 插碟後 2.4 GHz 差就用 USB 2。
l: USB 3 otherwise. || 其他 USB 3。
m: Blaming the Wi-Fi channel. || 賴 Wi-Fi 頻道。
s: USB 3, with the drive on a longer cable. || USB 3，用長啲線擺遠隻碟。
b: Your brother's mouse stutters when you copy films. Now you know. || 你抄戲嗰陣你兄弟滑鼠窒，而家知點解。
o[1]: Faster copies, more noise near 2.4 GHz. || 抄快，2.4 GHz 附近多雜訊。
o[0]: Slower copies, calmer 2.4 GHz. || 抄慢，2.4 GHz 靜。`);

  T("reboot", /^system-pro\.reboot\./, "week", { reboot: true }, `
w: Restarts the router at the start of each painted slot. A restart clears its memory and drops everyone for a few minutes. || 每個塗好時段開頭重開，清記憶體，全屋斷幾分鐘。
n: No internet for about two to five minutes at that time. || 嗰陣大約兩至五分鐘冇網。
x: Sunday 04:00: nobody is awake, except a long download. || 星期日 04:00，冇人醒，除咗個長下載。
u: For a router that slows down over weeks. || 用幾星期就慢嘅路由器。
l: Off for a router that runs well. || 行得好就關。
m: A time in the evening, or a wrong time zone. || 設夜晚，或者時區錯。
s: Off. || 關。
b: Your brother is awake at 04:00. He was winning. || 你兄弟凌晨四點未瞓，仲贏緊。
on: The painted slots restart the router. || 塗好時段會重開。
off: No scheduled restarts. || 冇排程重開。
e: 0@04:00-05:00`);

  T("firmware", /^firmware-pro\./, "update", {}, `
w: Firmware is the router's whole operating software. New versions repair security holes and sometimes change behaviour. || 韌體係路由器成套軟件，新版修補保安漏洞，有時改埋行為。
n: Checking changes nothing. Installing restarts the router. || 檢查冇變，安裝會重開。
x: A check every 7 days finds a repair within a week of its release. || 每 7 日檢查，一星期內就知有修補。
u: Keep checking on. || 檢查一直開。
l: Automatic installing off, if you read release notes first. || 想先睇說明就關自動安裝。
m: Never updating because it works. || 用得就唔更新。
s: Check weekly, install by hand. || 每週檢查，手動安裝。
b: Your brother is mid-match when the restart comes. It comes anyway. || 重開嗰陣你兄弟打緊比賽，照樣重開。
on: This happens by itself. || 自動做。
off: You do this yourself. || 自己做。
e: 7`, [[/auto$/, `
w: Installs a new version at a quiet hour without asking. Merlin users normally update by hand. || 靜嘅時間唔問就裝，Merlin 用戶通常手動。
x: Released Monday, installed Tuesday before dawn, with one restart. || 星期一出，星期二天未光裝好，重開一次。
on: New versions install themselves. || 新版自己裝。
off: You install new versions. || 自己裝。`], [/check$/, `
w: Only looks for a new version and tells you on the router's page. It installs nothing. || 淨係睇有冇新版同話你知，唔會裝。`]]);

  T("merlin", /^(merlin\.scripts|merlin-pro\.jffs)$/, "share", { jffs: true }, `
w: JFFS is a small storage area on the router that survives restarts. Asuswrt-Merlin can run your own scripts from it when things happen. || JFFS 係路由器一細塊重開都仲喺度嘅儲存，Asuswrt-Merlin 可以由嗰度跑你嘅指令檔。
n: Add-ons start working after a restart, or stop. || 重開後附加程式開始或停止。
x: A script called services-start sets a fan speed each time the router starts. || 叫 services-start 嘅指令檔，每次開機設定風扇。
u: With add-ons such as Entware. || 用 Entware 之類附加程式。
l: Off if you use none. || 冇用就關。
m: Running a script from a stranger that you did not read. || 跑陌生人嘅指令檔又冇睇過。
s: On with add-ons, off without. || 有附加程式就開。
b: Your brother writes a script. It prints his name. || 你兄弟寫咗個指令檔，會印佢個名。
on: The storage or its scripts are used. || 用呢塊儲存或指令檔。
off: They are not used. || 唔用。`);
};
