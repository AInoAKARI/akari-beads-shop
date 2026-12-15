/* DANDANGO i18n — 日本語の文字列そのものを「意味のキー」として扱い、訪れた人の言語で描き直す。
   言語は ?lang=xx → 端末の言語 の順で決まる。対応外の言語は英語。日本語は原文のまま。 */
(() => {
const T = {
"すきな色やきもちを、言ってみて": {en:"Say a color or a feeling you like", zh:"说说你喜欢的颜色或心情", ko:"좋아하는 색이나 기분을 말해 보세요"},
"ピンク、うみ、ほし、よる、きらきら…": {en:"pink, sea, star, night, sparkle…", zh:"粉色、大海、星星、夜晚、闪闪…", ko:"핑크, 바다, 별, 밤, 반짝반짝…"},
"マイクで話す": {en:"Speak", zh:"用麦克风说", ko:"마이크로 말하기"},
"どこかの海から流れ着いた、ひとつだけの輪。": {en:"A single ring, washed ashore from some faraway sea.", zh:"从某片海漂来的，独一无二的环。", ko:"어딘가의 바다에서 떠밀려 온, 단 하나의 고리."},
"もうすぐオープン｜作品を準備中": {en:"Opening soon — pieces in preparation", zh:"即将开业｜作品准备中", ko:"곧 오픈｜작품 준비 중"},
"もうすぐオープン｜30作品を準備中": {en:"Opening soon — 30 pieces in preparation", zh:"即将开业｜30件作品准备中", ko:"곧 오픈｜30개 작품 준비 중"},
"オープン中｜いま30作品をお迎えできます": {en:"Open now — 30 one-of-a-kind pieces are waiting for you", zh:"营业中｜现在有30件作品等你带回家", ko:"영업 중｜지금 30개의 작품을 데려갈 수 있어요"},
"🛍️ おみせ": {en:"🛍️ Shop", zh:"🛍️ 小店", ko:"🛍️ 가게"},
"🍡 だんだんガチャ": {en:"🍡 Dandan Gacha", zh:"🍡 丸丸扭蛋", ko:"🍡 단단 가챠"},
"🫙 うみのビン": {en:"🫙 Sea Bottle", zh:"🫙 海之瓶", ko:"🫙 바다의 병"},
"🥁 ビートでつくる": {en:"🥁 Make it from a beat", zh:"🥁 用节奏来做", ko:"🥁 비트로 만들기"},
"だんだんガチャ": {en:"Dandan Gacha", zh:"丸丸扭蛋", ko:"단단 가챠"},
"ハンドルをまわすと、ビーズの組み合わせがランダムで生まれるよ。おなじものは二度と出ない。": {en:"Turn the handle and a random bead combination is born. The same one never comes out twice.", zh:"转动把手，就会随机诞生一种串珠组合。同样的组合不会出现第二次。", ko:"손잡이를 돌리면 비즈 조합이 무작위로 태어나요. 같은 건 두 번 나오지 않아요."},
"まわす！": {en:"Spin!", zh:"转！", ko:"돌려!"},
"ここにカプセルがころがってくるよ": {en:"A capsule will roll out here", zh:"扭蛋会滚到这里", ko:"여기로 캡슐이 굴러와요"},
"うみのビン": {en:"Sea Bottle", zh:"海之瓶", ko:"바다의 병"},
"その日の思い出をビーズに閉じこめて、海へ流す。どこかの誰かが、ある日ひろう。": {en:"Seal a memory of today into beads and set it adrift. Someday, someone somewhere will find it.", zh:"把今天的回忆封进串珠，放进大海。某一天，某个地方的某个人会捡到它。", ko:"오늘의 추억을 비즈에 담아 바다로 띄워요. 언젠가 어딘가의 누군가가 주울 거예요."},
"✍️ 思い出をとじこめる": {en:"✍️ Seal a memory", zh:"✍️ 封存回忆", ko:"✍️ 추억 담기"},
"ビンに入れて流す": {en:"Bottle it and let it go", zh:"装进瓶子放流", ko:"병에 넣어 띄우기"},
"ことばの色からビーズの並びが決まるよ。同じ思い出は、同じビーズになる。": {en:"The colors of your words decide the beads. The same memory always becomes the same beads.", zh:"文字的颜色决定串珠的排列。同样的回忆，会变成同样的串珠。", ko:"말의 색깔이 비즈의 배열을 정해요. 같은 추억은 같은 비즈가 돼요."},
"🌊 ひろったビン": {en:"🌊 Bottles you found", zh:"🌊 捡到的瓶子", ko:"🌊 주운 병"},
"海に浮かぶビンをタップしてね": {en:"Tap a bottle floating on the sea", zh:"点一下海上漂着的瓶子", ko:"바다에 떠 있는 병을 눌러 보세요"},
"ビートでつくる": {en:"Make it from a beat", zh:"用节奏来做", ko:"비트로 만들기"},
"マスをタップしてリズムを打つと、それがブレスレットの設計図になるよ。輪を1周＝2小節。": {en:"Tap the cells to play a rhythm — it becomes the blueprint for a bracelet. One lap of the ring = two bars.", zh:"点格子打出节奏，它就会变成手链的设计图。绕一圈＝两小节。", ko:"칸을 눌러 리듬을 치면 그게 팔찌의 설계도가 돼요. 한 바퀴 = 2마디."},
"▶ 鳴らす": {en:"▶ Play", zh:"▶ 播放", ko:"▶ 재생"},
"まっさら": {en:"Clear", zh:"清空", ko:"지우기"},
"おまかせ": {en:"Surprise me", zh:"随机", ko:"맡기기"},
"おみせの棚": {en:"The shelf", zh:"小店的货架", ko:"가게 선반"},
"ブレスレットは、輪になった楽譜。": {en:"A bracelet is a score, closed into a ring.", zh:"手链，是一份连成圆圈的乐谱。", ko:"팔찌는 둥글게 이어진 악보예요."},
"この世界にひとつだけの、その子の音です。": {en:"It is that piece's own sound — the only one in the world.", zh:"这是世界上独一无二、属于它的声音。", ko:"세상에 하나뿐인, 그 아이의 소리예요."},
"♪ この子の音を聴く": {en:"♪ Hear its sound", zh:"♪ 听听它的声音", ko:"♪ 이 아이의 소리 듣기"},
"■ とめる": {en:"■ Stop", zh:"■ 停止", ko:"■ 멈추기"},
"お迎えする": {en:"Take it home", zh:"带它回家", ko:"데려가기"},
"あと1個": {en:"Only 1", zh:"仅剩1件", ko:"1개 남음"},
"特定商取引法に基づく表記": {en:"Legal notice (Japan)", zh:"特定商业交易法标示", ko:"특정상거래법 표기"},
"作品たちは、いま開店の準備中です。もうすぐ並びます。": {en:"The pieces are getting ready for opening. They'll be on the shelf soon.", zh:"作品们正在为开店做准备，马上就会摆上货架。", ko:"작품들이 개점 준비 중이에요. 곧 진열돼요."},
"ひとつずつ、世界にひとつだけ。値段とサイズが決まったものから「お迎え」できるようになるよ。": {en:"Each one exists only once. Pieces can be welcomed home once their price and size are set.", zh:"每一个，世上只有一个。定好价格和尺寸的，就可以带回家。", ko:"하나하나, 세상에 단 하나. 가격과 크기가 정해진 것부터 데려갈 수 있어요."},
"ひとつずつ、世界にひとつだけ。どこから来たのかは、輪だけが知っている。": {en:"Each one exists only once. Where it came from, only the ring knows.", zh:"每一个，世上只有一个。它从哪里来，只有环自己知道。", ko:"하나하나, 세상에 단 하나. 어디서 왔는지는 고리만 알아요."},
"きょうの1曲": {en:"Today's song", zh:"今日一曲", ko:"오늘의 한 곡"},
"粒をひとつずつ1周たどると、2小節の音楽になります。色の粒はメロディ、白い粒はハイハット、金具はキック。": {en:"Follow the beads one lap around and you get two bars of music. Colored beads are melody, white beads are hi-hat, metal parts are kick.", zh:"沿着珠子绕一圈，就是两小节音乐。彩色珠子是旋律，白色珠子是踩镲，金属配件是底鼓。", ko:"비즈를 한 바퀴 따라가면 2마디의 음악이 돼요. 색 비즈는 멜로디, 흰 비즈는 하이햇, 금속 장식은 킥."}
};
const N = { // 作品名（id末尾6桁）
"0a4651":["Bunny Pearl","兔子珍珠","토끼 진주"],"cd6717":["Purple Star Pearl","紫色星星珍珠","보라 별 진주"],"163aa9":["Long Lavender Loop","长长的薰衣草圈","긴 라벤더 고리"],
"b930ea":["Pastel Hearts","粉彩爱心","파스텔 하트"],"209153":["Sky-blue Flower","天蓝色的花","하늘색 꽃"],"c887cc":["Mint Ribbon Pearl","薄荷蝴蝶结珍珠","민트 리본 진주"],
"5ce9d8":["Rainbow Drops","彩虹圆珠","무지개 동글이"],"4af116":["Twin Flowers","双生花","쌍둥이 꽃"],"b73b1f":["Star Candy","星星糖","별사탕"],
"56013a":["Little Rainbow Flower","小小彩虹花","작은 무지개 꽃"],"18af1e":["Orange-accent Pearl","橙色点缀珍珠","오렌지 포인트 진주"],"07492d":["Tiny Silver Pearls","小颗银珍珠","작은 은빛 진주"],
"8cebaa":["Pink Candy Charm","粉色糖果吊饰","핑크 캔디 참"],"64d6b6":["Gold Pearl","金色珍珠","골드 진주"],"b5368a":["Rainbow Star","彩虹星","무지개 별"],
"04d0b5":["Pink Flower Field","粉色花田","핑크 꽃밭"],"5f65f0":["Pink & Silver","粉与银","핑크와 실버"],"d0174e":["Rose Twins","玫瑰双子","로즈 트윈"],
"257776":["Flower Pink Pearl","花朵粉珍珠","꽃 핑크 진주"],"01a32e":["Lemon & Pink Flowers","柠檬与粉色的花","레몬과 핑크 꽃"],"49ac99":["Mint Pearl","薄荷珍珠","민트 진주"],
"c19568":["Soda Candy","汽水糖","소다 캔디"],"a41263":["Monochrome Pearl","黑白珍珠","모노크롬 진주"],"dbbe6d":["Aqua Flower","水色之花","아쿠아 꽃"],
"5af304":["Blue Ribbon","蓝色蝴蝶结","블루 리본"],"faf535":["Night-sky Candy","夜空糖果","밤하늘 캔디"],"5bdcda":["Milk & Lavender","牛奶与薰衣草","밀크와 라벤더"],
"6ead3f":["Rainbow Sparkle","彩虹闪闪","무지개 반짝임"],"c9859a":["Star & Pearl in Water-blue","星星与珍珠的水色","별과 진주의 물빛"],"638974":["Milky Pink Flower","花朵牛奶粉","꽃의 밀키 핑크"]
};
const q = new URLSearchParams(location.search).get("lang");
const nav = (navigator.languages || [navigator.language || "ja"]).map(s => s.toLowerCase());
const pick = l => l.startsWith("ja") ? "ja" : l.startsWith("zh") ? "zh" : l.startsWith("ko") ? "ko" : l.startsWith("en") ? "en" : null;
const lang = pick(q || "") || nav.map(pick).find(Boolean) || "en";
const idx = {en:0, zh:1, ko:2}[lang];
window.DANDANGO_LANG = lang;
document.documentElement.lang = lang;
window.tr = s => (lang === "ja" || !T[s]) ? s : T[s][lang];
window.trName = (id, ja) => (lang === "ja" || !N[id.slice(-6)]) ? ja : N[id.slice(-6)][idx];
if (lang === "ja") return;
const walk = root => {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    const k = n.nodeValue.trim();
    if (T[k]) n.nodeValue = n.nodeValue.replace(k, T[k][lang]);
  }
  root.querySelectorAll && root.querySelectorAll("[aria-label],[placeholder]").forEach(el => {
    for (const a of ["aria-label","placeholder"]) { const v = el.getAttribute(a); if (v && T[v]) el.setAttribute(a, T[v][lang]); }
  });
};
const run = () => walk(document.body);
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", run) : run();
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 ? walk(n) : n.nodeType === 3 && walk(n.parentNode || document.body)))).observe(document.documentElement, {childList:true, subtree:true});
})();
