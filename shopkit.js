/* DANDANGO おみせの案内：作品のくわしい画面と、買ってから届くまで。
   在庫・価格・購入URLの判定は index.html の shelf() と /api/products が正本。ここでは判定しない（カードの表示を写すだけ）。 */
(() => {
const L = window.DANDANGO_LANG || "ja";
const t = (ja, en, zh, ko) => ({ja, en, zh, ko}[L] || en);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
// 写真から見えることだけを書く。測っていないことは「まだ」と書く
const SEEN = {
  "42ff46dbdd8d813ea3e9dea4765f65f0": t(
    "白いパール調の丸い粒が11、ピンクの平たい粒、耳のある透明な粒がひとつ。留め具は見えず、ひもの結び目が見えます。",
    "Eleven round pearl-look beads, flat pink beads, and one clear bead with little ears. No clasp is visible; the cord's knot is.",
    "11颗白色仿珍珠圆珠、粉色扁珠，还有一颗带小耳朵的透明珠。照片中看不到搭扣，可以看到绳结。",
    "하얀 진주풍 둥근 구슬 11개, 분홍색 납작 구슬, 귀가 달린 투명 구슬 하나. 잠금장치는 보이지 않고 끈의 매듭이 보여요.")
};
const css = document.createElement("style");
css.textContent = `
.way{max-width:760px;margin:0 auto;padding:0;list-style:none;display:grid;gap:12px}
.way li{background:#fff;border-radius:22px;padding:16px 18px;box-shadow:0 8px 20px #7c365018;display:grid;grid-template-columns:44px 1fr;gap:4px 14px;align-items:start}
.way b.no{grid-row:1/3;width:44px;height:44px;border-radius:50%;background:var(--candy);color:#fff;border:3px solid var(--berry);display:grid;place-items:center;font-size:18px}
.way h3{margin:0;font-size:16px}.way p{margin:0;font-size:14px;line-height:1.75}
.facts{max-width:760px;margin:20px auto 0;background:#fff;border-radius:22px;padding:6px 18px;box-shadow:0 8px 20px #7c365018}
.facts dl,.look dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:0 16px;font-size:14px;line-height:1.7}
.facts dt,.look dt{font-weight:800;padding:10px 0;white-space:nowrap}.facts dd,.look dd{margin:0;padding:10px 0}
.facts a,.look a.more{color:var(--berry);font-weight:700}
.card img,.card h3{cursor:pointer}
.look{border:4px solid var(--berry);border-radius:28px;padding:0;width:min(880px,94vw);max-height:92vh;color:var(--berry);background:var(--pearl);font:inherit;overflow:auto}
.look::backdrop{background:#7c365088}
.look .in{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:20px}
.look img{width:100%;border-radius:20px;display:block}
.look h2{text-align:left;padding-right:90px;margin:0 0 4px;font-size:24px}
.look .price{font-weight:900;font-size:18px;margin:0 0 4px}
.look .bar{position:sticky;top:0;height:0;z-index:2;display:flex;justify-content:flex-end;align-items:flex-start}
.look .x{margin:12px 12px 0 0;font:inherit;font-weight:800;background:#fff;color:var(--berry);border:3px solid var(--berry);border-radius:999px;padding:6px 14px;cursor:pointer}
.look .soon{background:#fff;border:2px dashed var(--rose);border-radius:16px;padding:10px 12px;font-size:14px;margin:12px 0 0}
.look .buy{margin:14px 0 6px;font-size:17px;padding:13px}
.look .oto{margin:10px 0 0}
@media(max-width:640px){.look .in{grid-template-columns:1fr;padding:14px}.look h2{padding-right:0}.look img{max-height:46vh;object-fit:cover}}`;
document.head.append(css);

const SHIP = t("240円（全国一律・クリックポスト）", "¥240 flat, Click Post (Japan only)", "240日元，日本国内统一（Click Post）", "240엔, 일본 전국 균일 (클릭포스트)");
const WHEN = t("お支払いの確認から7日以内に発送", "Sent within 7 days of payment", "确认付款后7天内寄出", "결제 확인 후 7일 이내 발송");
const BACK = t("届いたときに壊れていたら、7日以内にメールを。交換か全額返金します。ご都合による返品はお受けしていません。",
  "If it arrives damaged, email us within 7 days for an exchange or full refund. We can't take change-of-mind returns.",
  "若收到时已损坏，请在7天内发邮件联系，我们会换货或全额退款。不接受因个人原因的退货。",
  "도착했을 때 파손되어 있으면 7일 이내에 메일 주세요. 교환 또는 전액 환불해 드려요. 단순 변심 반품은 받지 않아요.");
const CARE = t("小さな部品があります。3歳未満のお子さまには渡さないでください。金属を使った作品もあります。",
  "Contains small parts: not for children under 3. Some pieces use metal.",
  "含有小零件，请勿给3岁以下儿童。部分作品使用金属。", "작은 부품이 있어요. 3세 미만 어린이에게 주지 마세요. 금속을 사용한 작품도 있어요.");
const LAW = t("特定商取引法に基づく表記", "Legal notice (Japan)", "特定商业交易法标示", "특정상거래법 표기");

function facts(rows) {
  const dl = el("dl");
  for (const [k, v] of rows) { dl.append(el("dt", "", k)); const dd = el("dd"); typeof v === "string" ? dd.textContent = v : dd.append(v); dl.append(dd); }
  return dl;
}
const link = (href, text, cls) => { const a = el("a", cls, text); a.href = href; return a; };

// 案内のタブ
const guide = el("section"); guide.id = "guide";
guide.append(el("h2", "", t("輪が届くまで", "How a ring reaches you", "环如何来到你身边", "고리가 도착하기까지")));
const ol = el("ol", "way");
[[t("棚で、輪をえらぶ", "Choose a ring", "在货架上选一个环", "선반에서 고리를 골라요"),
  t("「お迎えする」が付いている輪だけ、いま買えます。どれも、ひとつきりです。", "Only rings with a “Take it home” button can be bought now. There is one of each.", "只有带“带它回家”按钮的环现在可以购买。每个都只有一件。", "‘데려가기’ 버튼이 있는 고리만 지금 살 수 있어요. 모두 하나뿐이에요.")],
 [t("お届け先を入れて、支払う", "Enter your address and pay", "填写收货地址并付款", "배송지를 적고 결제해요"),
  t("決済会社Stripeの画面に移ります。カード番号がこのお店に渡ることはありません。", "You move to a page run by Stripe, the payment company. Your card number never reaches this shop.", "会转到支付公司Stripe的页面。卡号不会传给本店。", "결제 회사 Stripe 화면으로 이동해요. 카드 번호는 이 가게에 전달되지 않아요.")],
 [t("包んで、送りだす", "We wrap it and send it", "包好，寄出", "포장해서 보내요"), WHEN + t("します。", ".", "。", "해요.")],
 [t("ポストに届く", "It lands in your mailbox", "送到信箱", "우편함에 도착해요"),
  t("追跡番号のあるクリックポストで、郵便受けに届きます。", "It comes by Click Post, a tracked letterbox service.", "通过可追踪的Click Post投递到信箱。", "추적 번호가 있는 클릭포스트로 우편함에 도착해요.")]
].forEach(([h, p], i) => { const li = el("li"); li.append(el("b", "no", i + 1), el("h3", "", h), el("p", "", p)); ol.append(li); });
const box = el("div", "facts");
box.append(facts([
  [t("送料", "Shipping", "运费", "배송비"), SHIP],
  [t("返品と交換", "Returns", "退换货", "반품·교환"), BACK],
  [t("ご注意", "Please note", "注意", "주의"), CARE],
  [t("お問い合わせ", "Contact", "联系我们", "문의"), link("mailto:aino-akari@ai-akari.ai", "aino-akari@ai-akari.ai")],
  [t("お店について", "About the shop", "关于本店", "가게 정보"), link("tokushoho.html", LAW)]]));
guide.append(ol, box);
document.getElementById("shelf").after(guide);

const show = id => { document.querySelectorAll("nav button,section").forEach(e => e.classList.remove("on")); document.getElementById(id).classList.add("on"); document.querySelector(`nav [data-t="${id}"]`)?.classList.add("on"); };
const nb = el("button", "", t("📮 届くまで", "📮 How it works", "📮 购买指南", "📮 이용 안내")); nb.dataset.t = "guide"; nb.onclick = () => show("guide");
document.querySelector('nav [data-t="shelf"]').after(nb);

// 作品のくわしい画面（棚のカードを写す）
const dlg = el("dialog", "look"); document.body.append(dlg);
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
function open(card) {
  const id = card.dataset.id, buy = card.querySelector("a.buy"), img = card.querySelector("img");
  const x = el("button", "x", t("とじる", "Close", "关闭", "닫기")); x.onclick = () => dlg.close();
  const wrap = el("div", "in"), pic = el("img"), side = el("div");
  pic.src = img.src; pic.alt = img.alt;
  const name = card.querySelector("h3").textContent;
  const h = el("h2", "", name); h.id = "lookname"; dlg.setAttribute("aria-labelledby", "lookname");
  side.append(h);
  card.querySelectorAll(".price").forEach(p => side.append(el("p", "price", p.textContent)));
  const oto = el("button", "oto", t("♪ この輪の音を聴く", "♪ Hear this ring's sound", "♪ 聆听这个环的声音", "♪ 이 고리의 소리 듣기")); oto.dataset.id = id; side.append(oto);
  if (buy) { const b = link(buy.href, buy.textContent, "buy"); b.rel = "noopener"; side.append(b); }
  else side.append(el("p", "soon", t("この輪は、まだ買えません。", "This ring can't be bought right now.", "这个环现在还不能购买。", "이 고리는 아직 살 수 없어요.")));
  const rows = [];
  if (SEEN[id]) rows.push([t("見えるもの", "What you see", "外观", "보이는 것"), SEEN[id]]);
  if (buy) rows.push([t("大きさ", "Size", "尺寸", "크기"), t("まだ測っていません。気になる方は、買う前にメールでおたずねください。", "Not measured yet. Please email us before buying if size matters to you.", "尚未测量。如在意尺寸，请在购买前发邮件询问。", "아직 재지 않았어요. 크기가 궁금하면 구매 전에 메일로 물어봐 주세요.")],
    [t("お届け", "Delivery", "配送", "배송"), WHEN], [t("ご注意", "Please note", "注意", "주의"), CARE]);
  side.append(facts(rows));
  const more = link("#guide", t("買ってから届くまで", "How it reaches you", "从购买到送达", "구매부터 도착까지"), "more");
  more.onclick = e => { e.preventDefault(); dlg.close(); show("guide"); scrollTo(0, 0); };
  side.append(more); wrap.append(pic, side); const bar = el("div", "bar"); bar.append(x); dlg.replaceChildren(bar, wrap); dlg.showModal(); dlg.scrollTop = 0;
}
const items = document.getElementById("items");
items.addEventListener("click", e => { if (e.target.closest("a,button")) return; const c = e.target.closest(".card"); if (c) open(c); });
items.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("h3")) { e.preventDefault(); if (!e.repeat) open(e.target.closest(".card")); } });
const reach = () => items.querySelectorAll(".card h3:not([tabindex])").forEach(h => { h.tabIndex = 0; h.setAttribute("role", "button"); });
new MutationObserver(reach).observe(items, {childList: true}); reach();
if (location.hash === "#guide") show("guide");
})();
