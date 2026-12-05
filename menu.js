/* =========================================================
 * 로뎀카페 공통 메뉴 · 설정 · 계산 도우미
 * kiosk.html / counter.html / sales.html 이 함께 씁니다.
 *
 * 메뉴를 바꿀 때는 이 파일의 MENU 만 고치면 세 화면에 모두 반영됩니다.
 * 새 메뉴 사진: assets/menu/<id>.webp (256x256, 배경 투명)
 * 메뉴 이름에 새 글자가 들어가면 tools/subset-fonts.py 를 다시 돌려주세요.
 * ========================================================= */
(function () {
  var MENU = [
    { cat:"COFFEE", items:[
      { id:"americano", name:"아메리카노", en:"Americano", hot:1500, ice:2000 },
      { id:"cafelatte", name:"카페라떼", en:"Cafe Latte", hot:2000, ice:2500 },
      { id:"vanilla", name:"바닐라라떼", en:"Vanilla Latte", hot:2500, ice:3000 },
      { id:"caramel", name:"카라멜 마끼야또", en:"Caramel Macchiato", hot:2500, ice:3000 },
      { id:"dolce", name:"돌체라떼", en:"Dolce Latte", hot:2500, ice:3000 },
      { id:"coldbrew", name:"콜드브루", en:"Cold Brew", ice:2500 }
    ]},
    { cat:"NON COFFEE", items:[
      { id:"javachip", name:"자바칩 초코라떼", en:"Java Chip Chocolate Latte", hot:2000, ice:2500 },
      { id:"greentea", name:"녹차라떼", en:"Green Tea Latte", hot:2500, ice:3000 },
      { id:"mintchoco", name:"민트초코라떼", en:"Mint Chocolate Latte", hot:2500, ice:3000 },
      { id:"cookiecream", name:"쿠앤크라떼", en:"Cookie & Cream Latte", hot:2500, ice:3000 },
      { id:"toffeenut", name:"토피넛라떼", en:"Toffee Nut Latte", hot:2500, ice:3000 },
      { id:"peachtea", name:"복숭아 아이스티", en:"Peach Iced Tea", ice:1500 }
    ]},
    { cat:"TEA", items:[
      { id:"hibiscus", name:"히비스커스", en:"Hibiscus", hot:1500, ice:2000 },
      { id:"earlgray", name:"얼그레이", en:"Earl Gray", hot:1500, ice:2000 },
      { id:"peppermint", name:"페퍼민트", en:"Peppermint", hot:1500, ice:2000 }
    ]},
    { cat:"ADE", items:[
      { id:"greengrape", name:"청포도 에이드", en:"Green Grape Ade", single:2500 },
      { id:"lemonade", name:"레몬 에이드", en:"Lemon Ade", single:2500 },
      { id:"grapefruit", name:"자몽 에이드", en:"Grapefruit Ade", single:2500 },
      { id:"cherryade", name:"체리 에이드", en:"Cherry Ade", single:2500 },
      { id:"cherrycoke", name:"체리콕", en:"Cherry Coke", single:2500 },
      { id:"eolbaksa", name:"얼박사", en:"Iced Bacchus & Sprite", single:2500 }
    ]},
    { cat:"DESSERT", items:[
      { id:"croffle", name:"크로플", en:"Croffle", single:1500 },
      { id:"donut", name:"크리스피 도넛", en:"Crispy Doughnut", single:2000 },
      { id:"saltbread", name:"소금빵", en:"Salted Butter Roll", single:2500 },
      { id:"egg", name:"구운 달걀(2개입)", en:"Baked Egg (2ea)", single:1000 }
    ]}
  ];

  var ALL = [];
  MENU.forEach(function (s) { s.items.forEach(function (it) { ALL.push(Object.assign({}, it, { cat: s.cat })); }); });
  var NAME_TO_CAT = {};
  ALL.forEach(function (it) { NAME_TO_CAT[it.name] = it.cat; });

  var R = {
    /* ---------- 운영 설정 ---------- */
    ACCOUNT: { bank:"카카오뱅크", number:"3333-35-7486430", holder:"김소연" },
    QR_IMG: "assets/qr.webp",
    SHOT_PRICE: 500,
    SHOT_CATS: ["COFFEE","NON COFFEE","TEA"],
    BELL_MAX: 10,          // 진동벨 개수
    DONE_RETURN_SEC: 20,   // 주문 완료 화면에서 메뉴로 돌아가는 시간(초)

    /* ---------- 메뉴 ---------- */
    MENU: MENU,
    ALL: ALL,
    NAME_TO_CAT: NAME_TO_CAT,
    BLANK: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",

    /* ---------- 표시 도우미 ---------- */
    fmt: function (n) { return (n || 0).toLocaleString("ko-KR"); },
    won: function (n) { return R.fmt(n) + "원"; },
    timeStr: function (ts) { var d = new Date(ts); return String(d.getHours()).padStart(2,"0") + ":" + String(d.getMinutes()).padStart(2,"0"); },
    fmtDate: function (d) {
      var p = d.split("-");
      var dt = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      return Number(p[1]) + "/" + Number(p[2]) + " (" + ["일","월","화","수","목","금","토"][dt.getDay()] + ")";
    },
    optLabel: function (temp, shot, light) {
      var p = [];
      if (temp) p.push(temp.toUpperCase());
      if (shot) p.push(shot > 1 ? ("샷추가 " + shot) : "샷추가");
      if (light) p.push("연하게");
      return p.join(" · ");
    },
    shotsOf: function (it) { return it.shots != null ? it.shots : (it.shot ? 1 : 0); },
    optOf: function (it) { return R.optLabel(it.temp, R.shotsOf(it), it.light); },
    /** "아메리카노 (ICE · 샷추가) ×2" */
    lineText: function (it) { var o = R.optOf(it); return it.name + (o ? " (" + o + ")" : "") + " ×" + it.qty; },
    /** "아메리카노 (ICE · 샷추가)" */
    labelOf: function (it) { var o = R.optOf(it); return it.name + (o ? " (" + o + ")" : ""); },

    /* ---------- 가격 ---------- */
    itemById: function (id) { return ALL.find(function (i) { return i.id === id; }); },
    basePrice: function (it, temp) { return temp === "hot" ? it.hot : temp === "ice" ? it.ice : it.single; },
    priceOf: function (it, temp, shots) { return (R.basePrice(it, temp) || 0) + (Number(shots) || 0) * R.SHOT_PRICE; },
    /** 메뉴판 카드에 보여줄 가격 목록 [{tag, val}] */
    priceTags: function (it) {
      if (it.single != null) return [{ tag:"", val: R.won(it.single) }];
      if (it.hot && it.ice) return [{ tag:"HOT", val: R.won(it.hot) }, { tag:"ICE", val: R.won(it.ice) }];
      return [{ tag: it.hot ? "HOT" : "ICE", val: R.won(it.hot || it.ice) }];
    },

    /* ---------- 사진 ---------- */
    photoOf: function (id) { return R.itemById(id) ? "assets/menu/" + id + ".webp" : null; },
    cssUrl: function (src) { return src ? 'url("' + src + '")' : "none"; },
    thumbStyle: function (id) {
      return { width: "100%", height: "100%", backgroundImage: R.cssUrl(R.photoOf(id)), backgroundSize: "78%", backgroundPosition: "center", backgroundRepeat: "no-repeat" };
    },

    /* ---------- 주문 수정(카운터·매출 공통) ---------- */
    /** 수정 창의 "메뉴 추가" 버튼 묶음. onAdd(id, temp) 는 클릭 핸들러를 돌려주는 함수 */
    editGroups: function (onAdd) {
      return MENU.map(function (sec) {
        return {
          cat: sec.cat,
          items: sec.items.map(function (it) {
            var adds = it.single != null
              ? [{ label:"담기", onClick: onAdd(it.id, null) }]
              : (it.hot && it.ice
                ? [{ label:"HOT", onClick: onAdd(it.id, "hot") }, { label:"ICE", onClick: onAdd(it.id, "ice") }]
                : [{ label: it.hot ? "HOT" : "ICE", onClick: onAdd(it.id, it.hot ? "hot" : "ice") }]);
            return { name: it.name, adds: adds };
          })
        };
      });
    },
    /** items 배열에 메뉴 한 개를 더함(같은 옵션이면 수량 +1). items 를 직접 바꿉니다. */
    addItemTo: function (items, id, temp, wantShot, wantLight) {
      var it = R.itemById(id);
      var shot = R.SHOT_CATS.indexOf(it.cat) >= 0 && !!wantShot;
      var shots = shot ? 1 : 0;
      var light = !!wantLight;
      var price = R.priceOf(it, temp, shots);
      var ex = items.find(function (x) { return x.name === it.name && x.temp === temp && R.shotsOf(x) === shots && !!x.light === light; });
      if (ex) ex.qty = (ex.qty || 1) + 1;
      else items.push({ id: it.id, name: it.name, temp: temp, shot: shot, shots: shots, light: light, price: price, qty: 1 });
      return items;
    },
    orderTotal: function (items) { return items.reduce(function (s, it) { return s + (it.price || 0) * (it.qty || 1); }, 0); },

    /* ---------- 공통 버튼 크기(디자인 컴포넌트에 넘기는 dc-props) ---------- */
    chip: function (o) { return { style: Object.assign({ minWidth: 0, flex: "0 0 auto" }, o) }; }
  };

  window.RODEM = R;
})();
