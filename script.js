const BRAND = "SOLE",
  CUR = "$",
  FREE = 100,
  SHIP = 8,
  EXPRESS = 15,
  SIZES = [39, 40, 41, 42, 43, 44, 45];
const P = [
  {
    id: 1,
    n: "Aero Runner",
    c: "Running",
    p: 189,
    o: 229,
    b: "New",
    r: 4.9,
    k: 2184,
    s: "--c1:#f7f4ee;--c2:#ff4d1c;--c3:#111113;--t:#ffd9cc",
    d: "Featherlight knit upper over a responsive foam midsole. Made for daily miles.",
  },
  {
    id: 2,
    n: "Street Classic",
    c: "Casual",
    p: 149,
    r: 4.7,
    k: 864,
    s: "--c1:#e9e2d3;--c2:#2f5d50;--c3:#1a1a1a;--t:#d4e4da",
    d: "Clean leather panels and a cushioned insole. The pair that goes with everything.",
  },
  {
    id: 3,
    n: "Court Master",
    c: "Basketball",
    p: 219,
    b: "Popular",
    r: 4.8,
    k: 1302,
    s: "--c1:#17171a;--c2:#ff4d1c;--c3:#f2f2f2;--sole:#e8e4da;--t:#d9d9f0",
    d: "High-traction outsole and a locked-in fit for fast cuts on court and a bold look off it.",
  },
  {
    id: 4,
    n: "Cloud Walker",
    c: "Running",
    p: 129,
    o: 169,
    b: "Sale",
    r: 4.6,
    k: 947,
    s: "--c1:#bfd8ff;--c2:#fff;--c3:#243b6b;--t:#d6e6ff",
    d: "Soft foam underfoot and breathable mesh for easy, all-day comfort.",
  },
  {
    id: 5,
    n: "Urban Flex",
    c: "Casual",
    p: 159,
    r: 4.7,
    k: 531,
    s: "--c1:#c9c3b6;--c2:#e8b04a;--c3:#333;--t:#f1e3c3",
    d: "A flexible sole and a relaxed shape built for long city walks.",
  },
  {
    id: 6,
    n: "Retro Hoops",
    c: "Basketball",
    p: 179,
    r: 4.8,
    k: 688,
    s: "--c1:#f4f1ea;--c2:#c1272d;--c3:#1d3557;--t:#f4d3d3",
    d: "Heritage court style rebuilt on a modern, lighter cushioning stack.",
  },
  {
    id: 7,
    n: "Eclipse LTD",
    c: "Limited",
    p: 299,
    b: "Limited",
    r: 5,
    k: 96,
    s: "--c1:#0f0f10;--c2:#d4af37;--c3:#d4af37;--sole:#262626;--t:#e6dbb8",
    d: "Numbered small-batch run with a suede upper and gold hardware.",
  },
  {
    id: 8,
    n: "Motion X",
    c: "Running",
    p: 199,
    o: 249,
    b: "Sale",
    r: 4.8,
    k: 1120,
    s: "--c1:#ff4d1c;--c2:#111;--c3:#111;--t:#ffdccd",
    d: "Carbon-infused plate for a snappy toe-off when the pace picks up.",
  },
];
const CATS = [...new Set(P.map((p) => p.c))],
  T = {
    shop: "Shop",
    about: "Our story",
    help: "Help",
    contact: "Contact",
    checkout: "Checkout",
    order: "Order confirmed",
  };
const SORT = {
  f: ["Featured", (a, b) => a.id - b.id],
  lo: ["Price: low to high", (a, b) => a.p - b.p],
  hi: ["Price: high to low", (a, b) => b.p - a.p],
  r: ["Top rated", (a, b) => b.r - a.r],
};

const $ = (i) => document.getElementById(i),
  get = (id) => P.find((p) => p.id == id),
  m = (n) => CUR + n;
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const put = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};
const SH =
  '<svg class="sh" viewBox="0 0 420 200" aria-hidden="true"><use href="#s"/></svg>';
const price = (p) => `${m(p.p)}${p.o ? `<s>${m(p.o)}</s>` : ""}`;
let cart = [],
  filt = "All",
  srt = "f",
  sz = 0,
  ship = "std",
  done = null;
try {
  cart = JSON.parse(localStorage.getItem("sole-cart") || "[]").filter((i) =>
    get(i.id),
  );
} catch (e) {}
const sum = () => cart.reduce((a, i) => a + get(i.id).p * i.q, 0),
  shipCost = (s) => (!s ? 0 : ship === "exp" ? EXPRESS : s >= FREE ? 0 : SHIP);

const card = (p) =>
  `<a class="card" href="#/product/${p.id}"><div class="im" style="${p.s}">${p.b ? `<i class="bd">${p.b}</i>` : ""}${SH}</div><div class="cb"><div><h3>${p.n}</h3><small>${p.c}</small><small>★ ${p.r} (${p.k.toLocaleString()})</small></div><div class="pr">${price(p)}</div></div></a>`;
const line = (i, x) => {
  const p = get(i.id);
  return `<div class="li"><div class="th" style="${p.s}">${SH}</div><div class="inf"><b>${p.n}</b><small>EU ${i.sz}</small><div class="q"><button onclick="qty(${x},-1)" aria-label="Fewer">−</button>${i.q}<button onclick="qty(${x},1)" aria-label="More">+</button></div></div><b>${m(p.p * i.q)}</b></div>`;
};
const SVC = `<section class="svc"><div><b>Free shipping over ${m(FREE)}</b><span>Orders leave our warehouse within 24 hours.</span></div><div><b>30-day returns</b><span>Wear them around, then decide.</span></div><div><b>Built to be repaired</b><span>Replaceable soles and laces.</span></div></section>`;
const story = () =>
  `<section class="story"><div><h2>Made in small batches, worn everywhere.</h2><p>Every pair starts as a paper pattern in our studio and ends up on a street somewhere else. We use recycled knit, vegetable-tanned leather and soles you can replace instead of throwing away.</p><div class="st"><div><b>50K+</b><span>Happy customers</span></div><div><b>120+</b><span>Designs</span></div><div><b>4.9</b><span>Average rating</span></div></div></div><div class="pa" style="--c1:#f7f4ee;--c2:#ff4d1c;--c3:#111113">${SH}</div></section>`;
const news = () =>
  `<section class="news"><h2>Be first to every drop.</h2><p>One email a week. New releases and restocks, nothing else.</p><form onsubmit="sent(event,'You’re on the list. First access to every drop is on its way.')"><input type="email" required placeholder="Your email address" aria-label="Email address" autocomplete="email"><button class="btn">Subscribe</button></form></section>`;
const nf = () =>
  `<section class="sec pg mid"><h1>Page not found</h1><p>The page you are looking for has moved or never existed.</p><a class="btn" href="#/">Back to home</a></section>`;

const home = () =>
  `<section class="hero"><div><h1 class="rise">Sneakers worth walking in.</h1><p class="rise" style="animation-delay:.12s">Small-batch pairs in premium leather, knit and suede. Free shipping over ${m(FREE)}, and 30 days to change your mind.</p><div class="acts rise" style="animation-delay:.24s"><a class="btn" href="#/shop">Shop sneakers</a><a class="btn g" href="#/about">How we make them</a></div><div class="proof rise" style="animation-delay:.36s"><b>4.9 out of 5</b> from more than 50,000 customers</div></div><div class="hv rise" style="animation-delay:.2s"><div class="arch" style="--c1:#f7f4ee;--c2:#101322;--c3:#101322">${SH}</div><a class="hc" href="#/product/1"><div><b>Aero Runner</b><small>${m(189)}</small></div><span class="btn">View</span></a></div></section>${SVC}<section class="sec"><div class="shd"><h2>Featured pairs</h2><a class="btn g" href="#/shop">View all</a></div><div class="grid">${P.slice(0, 4).map(card).join("")}</div></section>${story()}${news()}`;
const shop = () =>
  `<section class="sec pg"><div class="shd"><h1>${filt === "All" ? "All sneakers" : filt}</h1><p>Every pair is cut, stitched and tested in small batches.</p></div><div class="bar"><div class="fl">${["All", ...CATS].map((c) => `<button class="ft${c === filt ? " on" : ""}" onclick="setF('${c}')">${c}</button>`).join("")}</div><select aria-label="Sort products" onchange="srt=this.value;route(1)">${Object.entries(
    SORT,
  )
    .map(
      ([k, v]) =>
        `<option value="${k}"${k === srt ? " selected" : ""}>${v[0]}</option>`,
    )
    .join("")}</select></div><div class="grid">${P.filter(
    (p) => filt === "All" || p.c === filt,
  )
    .sort(SORT[srt][1])
    .map(card)
    .join("")}</div></section>`;
const product = (id) => {
  const p = get(id);
  if (!p) return nf();
  const rel = P.filter((x) => x.id !== p.id)
    .sort((a, b) => (b.c === p.c) - (a.c === p.c))
    .slice(0, 4);
  return `<nav class="crumb" aria-label="Breadcrumb"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / ${p.n}</nav><section class="pp"><div class="stage" style="${p.s}">${p.b ? `<i class="bd">${p.b}</i>` : ""}${SH}</div><div class="info"><small>${p.c}</small><h1>${p.n}</h1><div class="rt">★ ${p.r} (${p.k.toLocaleString()} reviews)</div><div class="pr">${price(p)}</div><p>${p.d}</p><div class="lab"><span>Select size (EU)</span><a href="#/help">Size guide</a></div><div class="sz">${SIZES.map((s) => `<button onclick="pick(${s},this)">${s}</button>`).join("")}</div><div class="hint" id="hint"></div><button class="btn full" onclick="addToCart(${p.id})">Add to cart</button><details open><summary>Details</summary><p>Recycled knit and vegetable-tanned leather, cushioned insole, replaceable outsole. Made in small batches.</p></details><details><summary>Shipping</summary><p>Free over ${m(FREE)}, otherwise ${m(SHIP)}. Ships within 24 hours, arrives in 3 to 5 working days.</p></details><details><summary>Returns</summary><p>Free returns within 30 days of delivery for unworn pairs in the original box.</p></details></div></section><section class="sec"><div class="shd"><h2>You may also like</h2></div><div class="grid">${rel.map(card).join("")}</div></section>`;
};
const sumHtml = () => {
  const s = sum(),
    c = shipCost(s);
  return `<h3>Order summary</h3>${cart.map(line).join("") || '<p class="empty">Your cart is empty.</p>'}<div class="row"><span>Subtotal</span><span>${m(s)}</span></div><div class="row"><span>Shipping</span><span>${c ? m(c) : "Free"}</span></div><div class="row tot"><span>Total</span><b>${m(s + c)}</b></div>`;
};
const checkout = () =>
  !cart.length
    ? `<section class="sec pg mid"><h1>Your cart is empty</h1><p>Pick a pair you love and come back here to check out.</p><a class="btn" href="#/shop">Continue shopping</a></section>`
    : `<section class="co"><form class="fm" onsubmit="place(event)"><h1>Checkout</h1><h3>Contact</h3><div class="fd"><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Phone<input type="tel" required autocomplete="tel"></label></div><h3>Shipping address</h3><div class="fd"><label>First name<input required autocomplete="given-name"></label><label>Last name<input required autocomplete="family-name"></label><label class="w">Address<input required autocomplete="street-address"></label><label>City<input required autocomplete="address-level2"></label><label>Postal code<input required autocomplete="postal-code"></label></div><h3>Delivery</h3><label class="opt"><input type="radio" name="d" checked onchange="setShip('std')"><span><b>Standard</b><small>3 to 5 working days, free over ${m(FREE)} (otherwise ${m(SHIP)})</small></span></label><label class="opt"><input type="radio" name="d" onchange="setShip('exp')"><span><b>Express</b><small>1 to 2 working days, ${m(EXPRESS)}</small></span></label><h3>Payment</h3><label class="opt"><input type="radio" name="p" checked onchange="pay(1)"><span><b>Credit or debit card</b></span></label><div class="fd" id="cf"><label class="w">Card number<input inputmode="numeric" pattern="[0-9 ]{13,19}" required autocomplete="cc-number" placeholder="1234 5678 9012 3456"></label><label>Expiry<input pattern="[0-9]{2}/[0-9]{2}" required autocomplete="cc-exp" placeholder="MM/YY"></label><label>CVC<input inputmode="numeric" pattern="[0-9]{3,4}" required autocomplete="cc-csc" placeholder="123"></label></div><label class="opt"><input type="radio" name="p" onchange="pay(0)"><span><b>Cash on delivery</b><small>Pay when your order arrives</small></span></label><button class="btn full" style="margin-top:8px">Place order</button><p class="note">Demo checkout: no payment is processed and no data is sent.</p></form><aside class="sum" id="sum">${sumHtml()}</aside></section>`;
const order = () =>
  !done
    ? nf()
    : `<section class="sec pg mid"><h1>Thank you, your order is in.</h1><p>Order <b>${done.no}</b> is confirmed (${done.n} ${done.n > 1 ? "items" : "item"}, total ${m(done.total)}). A receipt will be sent to <b>${esc(done.email)}</b>.</p><a class="btn" href="#/shop">Continue shopping</a></section>`;
const about = () =>
  `<section class="sec pg"><div class="shd"><h1>We make sneakers the slow way.</h1><p>A small studio, a short list of materials and a long list of tests before any pair goes on sale.</p></div><div class="svc" style="margin:0"><div><b>Better materials</b><span>Recycled knit, vegetable-tanned leather and natural rubber.</span></div><div><b>Made to be fixed</b><span>Replace soles and laces instead of the whole shoe.</span></div><div><b>Tested on real streets</b><span>Every model is worn for 200 miles before launch.</span></div></div></section>${story()}${news()}`;
const contact = () =>
  `<section class="sec pg"><div class="shd"><h1>Talk to us.</h1><p>Questions about sizing, an order or a collaboration? We reply within one working day.</p></div><div class="cg"><div><h3>Email</h3><p>hello@sole.example</p><h3>Phone</h3><p>+1 (555) 010-0199</p><h3>Studio</h3><p>12 Market Street, Studio 4</p><h3>Hours</h3><p>Monday to Friday, 9 am to 6 pm</p></div><form class="fm" onsubmit="sent(event,'Thanks, your message is in. We will reply within one working day.')"><div class="fd"><label>Name<input required autocomplete="name"></label><label>Email<input type="email" required autocomplete="email"></label></div><label>Message<textarea required></textarea></label><button class="btn">Send message</button></form></div></section>`;
const help = () =>
  `<section class="sec pg"><div class="shd"><h1>Help and policies</h1><p>Everything about delivery, returns and finding your size.</p></div><details open><summary>Shipping</summary><p>Standard delivery takes 3 to 5 working days and is free over ${m(FREE)}, otherwise ${m(SHIP)}. Express takes 1 to 2 working days for ${m(EXPRESS)}. Orders placed before 2 pm ship the same day.</p></details><details><summary>Returns and exchanges</summary><p>You have 30 days from delivery to return unworn pairs in the original box. Returns are free and refunds reach your original payment method within 5 to 7 working days.</p></details><details><summary>Size guide</summary><table><tr><th>EU</th><th>UK</th><th>US (men)</th><th>Foot length</th></tr><tr><td>39</td><td>6</td><td>6.5</td><td>24.5 cm</td></tr><tr><td>40</td><td>6.5</td><td>7</td><td>25 cm</td></tr><tr><td>41</td><td>7</td><td>8</td><td>26 cm</td></tr><tr><td>42</td><td>8</td><td>8.5</td><td>26.5 cm</td></tr><tr><td>43</td><td>9</td><td>9.5</td><td>27.5 cm</td></tr><tr><td>44</td><td>9.5</td><td>10</td><td>28 cm</td></tr><tr><td>45</td><td>10.5</td><td>11</td><td>29 cm</td></tr></table><p>Between two sizes? Go up half a size for knit models.</p></details><details><summary>Care</summary><p>Brush off dry dirt, wipe with a damp cloth and mild soap, and air-dry away from direct heat. Do not machine wash leather or suede pairs.</p></details></section>`;
const V = {
  "": home,
  shop,
  product,
  checkout,
  order,
  about,
  contact,
  help,
};

function route(keep) {
  const [a = "", b] = location.hash.slice(2).split("/");
  if (a === "shop") filt = CATS.includes(b) ? b : "All";
  if (a !== "checkout") ship = "std";
  sz = 0;
  closeAll();
  $("nav").classList.remove("open");
  const f = V.hasOwnProperty(a) && V[a],
    p = a === "product" && get(b);
  $("app").innerHTML = f ? f(b) : nf();
  document.title =
    a === ""
      ? BRAND + " — Premium Sneakers"
      : (p ? p.n : T[a] || "Page not found") + " — " + BRAND;
  document
    .querySelectorAll(".links a")
    .forEach((l) =>
      l.toggleAttribute("aria-current", l.getAttribute("href") === "#/" + a),
    );
  if (!keep) scrollTo(0, 0);
}
function setF(c) {
  history.replaceState(null, "", "#/shop" + (c === "All" ? "" : "/" + c));
  route(1);
}
function pick(s, b) {
  sz = s;
  document
    .querySelectorAll(".sz button")
    .forEach((x) => x.classList.toggle("on", x === b));
  $("hint").textContent = "";
}

/* ===== cart ===== */
function show(id) {
  closeAll();
  $(id).classList.add("open");
  $("ov").classList.add("open");
}
function closeAll() {
  ["dr", "ov"].forEach((i) => $(i).classList.remove("open"));
}
const openCart = () => show("dr");
function go() {
  closeAll();
  location.hash = "#/checkout";
}
function addToCart(id) {
  if (!sz) {
    $("hint").textContent = "Please choose a size first.";
    return;
  }
  const k = cart.find((i) => i.id === id && i.sz === sz);
  k ? k.q++ : cart.push({ id, sz, q: 1 });
  put("sole-cart", cart);
  upd();
  openCart();
}
function qty(x, d) {
  cart[x].q += d;
  if (cart[x].q < 1) cart.splice(x, 1);
  put("sole-cart", cart);
  upd();
}
function upd() {
  const t = sum(),
    n = cart.reduce((a, i) => a + i.q, 0);
  $("cnt").textContent = n;
  $("tot").textContent = m(t);
  $("sbar").style.width = Math.min(100, (t / FREE) * 100) + "%";
  $("stx").innerHTML =
    t >= FREE
      ? "You’ve unlocked free shipping."
      : `You’re <b>${m(FREE - t)}</b> away from free shipping.`;
  $("cb").innerHTML =
    cart.map(line).join("") ||
    '<div class="empty">Your cart is empty.<br>Pick a pair to get started.</div>';
  if ($("sum")) $("sum").innerHTML = sumHtml();
}

function setShip(v) {
  ship = v;
  $("sum").innerHTML = sumHtml();
}
function pay(card) {
  $("cf").hidden = !card;
  $("cf")
    .querySelectorAll("input")
    .forEach((i) => (i.disabled = !card));
}
function place(e) {
  e.preventDefault();
  if (!cart.length) return;
  const s = sum();
  done = {
    no: "S" + String(Date.now()).slice(-7),
    n: cart.reduce((a, i) => a + i.q, 0),
    total: s + shipCost(s),
    email: e.target.email.value,
  };
  cart = [];
  put("sole-cart", cart);
  upd();
  location.hash = "#/order";
}
function sent(e, t) {
  e.preventDefault();
  e.target.innerHTML = `<p class="ok">${t}</p>`;
}
function theme() {
  const r = document.documentElement;
  r.dataset.theme = r.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("sole-theme", r.dataset.theme);
  } catch (e) {}
}
addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAll();
});
addEventListener("hashchange", () => route());
upd();
route();
