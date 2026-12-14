"""Builds the Al Khawaja pages from one shared header and footer. Run: python3 tools/build.py"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def A(ar):  # Arabic twin for a translatable element
    return f' data-ar="{ar}"'

def L(en, ar):  # translatable inline text
    return f'<span data-en="{en}" data-ar="{ar}">{en}</span>'

WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>'
BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>'

NAV = [("index.html", "Home", "الرئيسية"), ("menu.html", "Menu", "المنيو"), ("order.html", "Order", "اطلب"), ("index.html#visit", "Branches", "الفروع")]
MOB = NAV + [("inhousemenu.html", "Table menu", "منيو الطاولة")]
PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>'
IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
TT = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.2 1.7 3.6 3.9 3.8v3a7 7 0 0 1-3.9-1.2v6.3A6.1 6.1 0 1 1 10.5 9v3.1a3 3 0 1 0 3 3V3h3.1z"/></svg>'

def head(title, desc, page, plain=False):
    nav = "" if plain else '<nav class="nav">' + "".join(f'<a href="{h}"{" class=on" if h.startswith(page) else ""} data-en="{en}" data-ar="{ar}">{en}</a>' for h, en, ar in NAV) + '</nav>'
    tools = '<button class="lang" aria-label="Switch language">عربي</button>' + ("" if plain else f'<a class="cartb" href="order.html" aria-label="Your order">{BAG}<span class="tx" data-en="Your order" data-ar="طلبك">Your order</span><b>0</b></a><button class="burger" aria-label="Menu"><i></i></button>')
    mob = "" if plain else '<nav class="mob">' + "".join(f'<a href="{h}" data-en="{en}" data-ar="{ar}">{en}</a>' for h, en, ar in MOB) + '<p data-en="Bir el Abed · Burj Hammoud · @al_khawaj" data-ar="بئر العبد · برج حمود · @al_khawaj">Bir el Abed · Burj Hammoud · @al_khawaj</p></nav>'
    return f"""<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#7b2a86">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://alkhawaja.vercel.app/img/og.jpg">
<link rel="icon" href="img/badge.png">
<link rel="preload" href="fonts/rubik-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css">
<!-- Analytics: paste the Microsoft Clarity or GA4 snippet here. Button clicks are already sent to dataLayer. -->
</head>
<body class="p-{page}">
<a class="sr" href="#main">Skip to content</a>
<header class="hd"><div class="wrap">
  <a class="logo" href="index.html" aria-label="Al Khawaja home"><img src="img/badge.png" alt=""><span>{L("Al Khawaja", "الخواجة")}<small>{L("Crêpes · Mini pancakes · Cups", "كريب · ميني بانكيك · كاسات")}</small></span></a>
  {nav}
  <div class="tools">{tools}</div>
</div></header>
{mob}
<div class="lv-closed" data-lv-closed hidden></div>
"""

def foot(cbar=False, fab=True, scripts=True):
    return f"""<footer class="foot">
  <div class="wrap">
    <div><a class="logo" href="index.html"><img src="img/badge.png" alt=""><span>{L("Al Khawaja", "الخواجة")}<small>AL KHAWAJA GROUP</small></span></a>
      <p style="margin-top:14px;max-width:320px" data-en="Crêpes, mini pancakes and cups, made fresh in front of you." data-ar="كريب، ميني بانكيك وكاسات، منحضّرها قدّامك.">Crêpes, mini pancakes and cups, made fresh in front of you.</p></div>
    <div><b data-en="Visit" data-ar="زورونا">Visit</b><a href="index.html#visit" data-en="Bir el Abed · opposite Dia Stores" data-ar="بئر العبد · مقابل ضيا ستورز">Bir el Abed · opposite Dia Stores</a><a href="index.html#visit" data-en="Burj Hammoud · BH Mall" data-ar="برج حمود · BH mall">Burj Hammoud · BH Mall</a><a href="menu.html" data-en="Menu &amp; prices" data-ar="المنيو والأسعار">Menu &amp; prices</a><a href="inhousemenu.html" data-en="Table menu" data-ar="منيو الطاولة">Table menu</a></div>
    <div><b data-en="Follow" data-ar="تابعونا">Follow</b><a href="https://www.instagram.com/al_khawaj/" target="_blank" rel="noopener">Instagram · @al_khawaj</a><a href="https://www.tiktok.com/@al_khawaja70" target="_blank" rel="noopener">TikTok · @al_khawaja70</a></div>
    <div class="by"><span>© Al Khawaja Group</span><span data-en='Website by <a href="https://yallawebsite.vercel.app" target="_blank" rel="noopener">Yalla Website</a>' data-ar='الموقع من <a href="https://yallawebsite.vercel.app" target="_blank" rel="noopener">Yalla Website</a>'>Website by <a href="https://yallawebsite.vercel.app" target="_blank" rel="noopener">Yalla Website</a></span></div>
  </div>
</footer>
{'<div class="cbar"><b>0</b><a href="order.html" data-en="View order" data-ar="شوف الطلب">View order</a></div>' if cbar else ''}
{f'<div class="fab"><div class="pop"></div><a class="w" href="#" aria-label="Order on WhatsApp">{WA}</a></div>' if fab else ''}
<script src="js/data.js"></script>
<script src="js/live.js" data-site="khawaja"></script>
<script src="js/app.js"></script>
</body>
</html>
"""

INDEX = head("Al Khawaja | Crêpes, Mini Pancakes & Cups · Bir el Abed & Burj Hammoud",
             "Crêpes, mini pancakes and cups at Al Khawaja, Bir el Abed and Burj Hammoud. See the menu with prices and order on WhatsApp.", "index") + f"""
<main id="main">
<section class="hero">
  <div class="wrap">
    <div class="hl">
      <div class="annc" data-lv-annc hidden></div>
      <span class="chip"><i></i>{L("Bir el Abed · Burj Hammoud", "بئر العبد · برج حمود")}</span>
      <h1 class="h1" data-en="Crêpes &amp; mini pancakes, <em>loaded.</em>" data-ar="كريب وميني بانكيك، <em>معبّايين للآخر.</em>">Crêpes &amp; mini pancakes, <em>loaded.</em></h1>
      <p class="meta" data-en="279K on TikTok · Made fresh in front of you · From 250K L.L" data-ar="279K على تيك توك · منحضّرها قدّامك · من 250K ل.ل">279K on TikTok · Made fresh in front of you · From 250K L.L</p>
      <div class="cta">
        <a class="btn btn-w" href="menu.html" data-en="Start your order" data-ar="ابدأ طلبك">Start your order</a>
        <a class="btn btn-ln" href="#picks" data-en="See what's good →" data-ar="شو الطيّب ←">See what's good →</a>
      </div>
      <p class="risk" data-en="Order on WhatsApp · Pickup or delivery · Pay cash" data-ar="اطلب عالواتساب · استلام أو توصيل · الدفع كاش">Order on WhatsApp · Pickup or delivery · Pay cash</p>
    </div>
    <div class="hv">
      <div class="card"><video src="vid/hero.mp4" poster="vid/hero.jpg" muted loop playsinline autoplay preload="metadata"></video></div>
      <div class="stk a" data-en="Made fresh<small>in front of you</small>" data-ar="طازة<small>قدّامك</small>">Made fresh<small>in front of you</small></div>
      <div class="stk b" data-en="8 or 12 pcs<small>from 250K L.L</small>" data-ar="٨ أو ١٢ قطعة<small>من 250K ل.ل</small>">8 or 12 pcs<small>from 250K L.L</small></div>
    </div>
  </div>
</section>

<section class="sec" id="picks">
  <div class="wrap">
    <div class="sh"><div><span class="k" data-en="Start here" data-ar="بلّش من هون">Start here</span><h2 class="h2" data-en="Pick one, we'll do the rest." data-ar="اختار، والباقي علينا.">Pick one, we'll do the rest.</h2></div>
      <a class="btn btn-ln" href="menu.html" data-en="Full menu →" data-ar="المنيو كاملة ←">Full menu →</a></div>
    <div class="rail" id="picks-list"></div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sh"><div><span class="k" data-en="The menu" data-ar="المنيو">The menu</span><h2 class="h2" data-en="What are you craving?" data-ar="شو جاي عبالك؟">What are you craving?</h2></div>
      <p data-en="All prices are on the menu. Mini pancakes come in 8 or 12 pieces." data-ar="كل الأسعار عالمنيو. الميني بانكيك ٨ أو ١٢ قطعة.">All prices are on the menu. Mini pancakes come in 8 or 12 pieces.</p></div>
    <div class="cats" id="cats"></div>
  </div>
</section>

<section class="sec" data-lv-offers hidden>
  <div class="wrap">
    <div class="sh"><div><span class="k" data-en="Offers" data-ar="عروض">Offers</span><h2 class="h2" data-en="Running now" data-ar="عروض هلّق">Running now</h2></div></div>
    <div class="lv-list" data-lv-list></div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="panel rv">
      <div class="v"><video src="vid/crowd.mp4" poster="vid/crowd.jpg" muted loop playsinline preload="none"></video><span class="live"><i></i>{L("Al Khawaja opening", "افتتاح الخواجة")}</span></div>
      <div class="in">
        <span class="k" style="color:#ffc2e6" data-en="The Khawaja crowd" data-ar="جمهور الخواجة">The Khawaja crowd</span>
        <h2 class="h2" data-en="When we open, the street shows up." data-ar="لمّا منفتح، الشارع كلّو بيجي.">When we open, the street shows up.</h2>
        <div class="stats">
          <div><b data-count="279" data-suf="K">279K</b><span>{L("on TikTok", "على تيك توك")}</span></div>
          <div><b data-count="1.8" data-suf="M">1.8M</b><span>{L("TikTok likes", "لايك على تيك توك")}</span></div>
          <div><b data-count="140" data-suf="K">140K</b><span>{L("on Instagram", "على إنستغرام")}</span></div>
        </div>
        <div class="soc"><a href="https://www.tiktok.com/@al_khawaja70" target="_blank" rel="noopener">{TT}TikTok</a><a href="https://www.instagram.com/al_khawaj/" target="_blank" rel="noopener">{IG}Instagram</a></div>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="visit">
  <div class="wrap">
    <div class="craving rv">
      <div><h2 class="h2" data-en="Craving it already?" data-ar="اشتهيت؟">Craving it already?</h2>
        <p data-en="Pick your items, choose your branch and send the order on WhatsApp. Pickup or delivery, pay cash." data-ar="اختار أصنافك والفرع وابعت الطلب عالواتساب. استلام أو توصيل، والدفع كاش.">Pick your items, choose your branch and send the order on WhatsApp. Pickup or delivery, pay cash.</p></div>
      <div class="cta"><a class="btn btn-w" href="menu.html" data-en="Start your order" data-ar="ابدأ طلبك">Start your order</a></div>
    </div>
    <div class="br" id="blist"></div>
  </div>
</section>
</main>
""" + foot()

MENU = head("Menu & Prices | Al Khawaja · Crêpes & Mini Pancakes",
            "Al Khawaja menu with prices: mini pancakes (8 or 12 pieces), crêpes, cups and special items. Order on WhatsApp from Bir el Abed or Burj Hammoud.", "menu") + """
<main id="main" class="wrap">
  <div class="ph-top">
    <div class="annc" data-lv-annc hidden style="background:var(--pu3)"></div>
    <span class="k" data-en="Menu &amp; prices" data-ar="المنيو والأسعار">Menu &amp; prices</span>
    <h1 data-en="The menu" data-ar="المنيو">The menu</h1>
    <p data-en="Pick a size, tap add, then send your order on WhatsApp. Prices in thousands of L.L (350K = 350,000 L.L)." data-ar="اختار الحجم، كبوس زيد، وابعت طلبك عالواتساب. الأسعار بالألف ليرة (350K = ٣٥٠٬٠٠٠ ل.ل).">Pick a size, tap add, then send your order on WhatsApp. Prices in thousands of L.L (350K = 350,000 L.L).</p>
  </div>
  <nav class="tabs" id="tabs"></nav>
  <div id="mlist"></div>
</main>
""" + foot(cbar=True)

ORDER = head("Your order | Al Khawaja", "Send your Al Khawaja order on WhatsApp to Bir el Abed or Burj Hammoud.", "order") + f"""
<main id="main" class="wrap">
  <div class="ph-top"><span class="k" data-en="Checkout" data-ar="الطلب">Checkout</span><h1 data-en="Your order" data-ar="طلبك">Your order</h1></div>
  <form class="ord" id="oform" novalidate>
    <div class="box"><h2 data-en="Your items" data-ar="أصنافك">Your items</h2><div id="lines"></div>
      <div class="tot"><span data-en="Total" data-ar="المجموع">Total</span><b id="total">0K</b></div>
      <p class="small" data-en="Delivery is added by the branch if you choose delivery." data-ar="التوصيل بينضاف من الفرع إذا اخترت توصيل.">Delivery is added by the branch if you choose delivery.</p></div>
    <div class="box"><h2 data-en="Your details" data-ar="معلوماتك">Your details</h2>
      <div class="fld"><span data-en="Branch" data-ar="الفرع">Branch</span><div class="seg" id="bsel"></div></div>
      <div class="fld"><span data-en="Pickup or delivery" data-ar="استلام أو توصيل">Pickup or delivery</span><div class="seg">
        <label><input type="radio" name="otype" value="pickup" checked><span data-en="Pickup<small>From the branch</small>" data-ar="استلام<small>من الفرع</small>">Pickup<small>From the branch</small></span></label>
        <label><input type="radio" name="otype" value="delivery"><span data-en="Delivery<small>To your door</small>" data-ar="توصيل<small>لعند بابك</small>">Delivery<small>To your door</small></span></label></div></div>
      <p class="small" id="dnote" hidden></p>
      <label class="fld"><span data-en="Your name" data-ar="اسمك">Your name</span><input name="cname" autocomplete="name" data-ph-en="e.g. Ali" data-ph-ar="مثلاً علي" placeholder="e.g. Ali"></label>
      <label class="fld" id="addrf" hidden><span data-en="Address" data-ar="العنوان">Address</span><input name="addr" autocomplete="street-address" data-ph-en="Area, street, building, floor" data-ph-ar="المنطقة، الشارع، البناية، الطابق" placeholder="Area, street, building, floor"></label>
      <label class="fld"><span data-en="Notes (optional)" data-ar="ملاحظات (اختياري)">Notes (optional)</span><textarea name="notes" data-ph-en="Which spreads for 2 or 3 spreads? Anything else?" data-ph-ar="شو الصوصات إذا طلبت صوصين أو ٣؟ شي تاني؟" placeholder="Which spreads for 2 or 3 spreads? Anything else?"></textarea></label>
      <button class="btn btn-wa send" type="submit">{WA}<span data-en="Send order on WhatsApp" data-ar="ابعت الطلب عالواتساب">Send order on WhatsApp</span></button>
      <p class="err" id="err" role="alert"></p>
      <p class="small" data-en="WhatsApp opens with your order ready to send. Pay cash when you get it." data-ar="الواتساب بيفتح والطلب جاهز للإرسال. الدفع كاش عند الاستلام.">WhatsApp opens with your order ready to send. Pay cash when you get it.</p>
    </div>
  </form>
</main>
""" + foot()

TABLE = head("Table menu | Al Khawaja", "Al Khawaja in-house menu.", "table", plain=True) + """
<main id="main" class="wrap tbl" style="max-width:720px">
  <div class="hdx"><img src="img/logo-pu.png" alt="Al Khawaja"><span class="k" data-en="Table menu" data-ar="منيو الطاولة">Table menu</span><p id="tbranch"></p></div>
  <div id="tlist"></div>
</main>
""" + foot(fab=False)

for name, html in [("index.html", INDEX), ("menu.html", MENU), ("order.html", ORDER), ("inhousemenu.html", TABLE)]:
    open(os.path.join(ROOT, name), "w").write(html)
print("built")
