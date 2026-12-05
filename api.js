/* =========================================================
 * 로뎀카페 서버 통신 · 영수증 출력 · 관리자 인증
 * kiosk.html / counter.html / sales.html 이 함께 씁니다.
 *
 * 모든 함수는 실패하면 예외를 던집니다(네트워크 오류, 서버 오류 등).
 * 각 화면은 예전처럼 실패 시 데모 모드로 넘어갑니다.
 * ========================================================= */
(function () {
  var ORDERS = "/api/orders";
  var SALES = "/api/sales";
  var PRINT_URL = "http://localhost:4000/print";   // 카운터 노트북의 프린트 서버(start.bat)

  var PASSWORDS = { counter: "juice", sales: "sales2026" };
  var AUTH_KEYS = { counter: "counterAuth", sales: "salesAuth" };

  function send(url, method, body) {
    return fetch(url, { method: method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  }
  function json(url) {
    return fetch(url).then(function (res) { return res.json(); });
  }

  var A = {
    ORDERS: ORDERS,
    SALES: SALES,
    PRINT_URL: PRINT_URL,

    /* ---------- 주문 (api/orders.js) ---------- */
    /** { isOpen, manual, until, orders:[...] } */
    getOrders: function () { return json(ORDERS); },
    /** 주문 접수. Response 를 그대로 돌려줍니다(403 = 마감). */
    placeOrder: function (payload) { return send(ORDERS, "POST", payload); },
    /** 상태 변경 { status } 또는 내용 수정 { items, total } */
    updateOrder: function (id, patch) { return send(ORDERS, "PUT", Object.assign({ id: id }, patch)); },
    /** 카운터 목록에서만 지움(매출 기록은 그대로) */
    deleteOrder: function (id) { return send(ORDERS, "DELETE", { id: id }); },
    setOpen: function (open) { return send(ORDERS, "POST", { action: "setOpen", open: open }); },
    clearOverride: function () { return send(ORDERS, "POST", { action: "clearOverride" }); },
    resetNumber: function () { return send(ORDERS, "POST", { action: "resetNumber" }); },

    /* ---------- 매출 (api/sales.js) ---------- */
    /** { dates:[...], salesByDate:{date:[...]}, costs:{} } */
    getSales: function () { return json(SALES); },
    saveCosts: function (costs) { return send(SALES, "POST", { action: "cost", costs: costs }); },
    updateSale: function (saleDate, id, items, total) { return send(SALES, "PUT", { saleDate: saleDate, id: id, items: items, total: total }); },
    deleteSale: function (saleDate, id) { return send(SALES, "DELETE", { saleDate: saleDate, id: id }); },

    /* ---------- 영수증 출력 ---------- */
    /** mode: "ticket"(빌지만, 자동출력) | "both"(빌지+영수증, 재출력) */
    printOrder: function (order, mode) {
      var R = window.RODEM;
      return send(PRINT_URL, "POST", {
        mode: mode,
        orderNumber: order.number, name: order.name, bell: order.bell || order.name,
        items: (order.items || []).map(function (it) { return { name: it.name, quantity: it.qty, price: it.price, options: R.optOf(it) }; }),
        total: order.total, cash: order.cash, coupon: order.coupon
      }).then(function (res) { return res.json(); }).then(function (data) {
        if (!data.success) throw new Error(data.error || "출력 실패");
        return data;
      });
    },

    /* ---------- 관리자 인증(같은 탭에서 한 번만) ---------- */
    isAuthed: function (kind) { try { return sessionStorage.getItem(AUTH_KEYS[kind]) === "1"; } catch (e) { return false; } },
    login: function (kind, pw) {
      if (pw !== PASSWORDS[kind]) return false;
      try { sessionStorage.setItem(AUTH_KEYS[kind], "1"); } catch (e) {}
      return true;
    }
  };

  window.RODEM_API = A;
})();
