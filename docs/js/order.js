(() => {
  const GAS_URL = "https://script.google.com/macros/s/AKfycbyZQ7CXpgvDkP2iHcJvgFDArrffZjJ_rJG0LalwEael88YC8oSX5b16hhXtFxydt4_NBg/exec";

  function qs() {
    return new URLSearchParams(location.search);
  }

  function getCheckedValue(form, name) {
    return form.querySelector(`input[name="${name}"]:checked`)?.value || "";
  }

  function getInputValue(form, name) {
    return (form.querySelector(`[name="${name}"]`)?.value || "").trim();
  }

  function setButtonState(btn, loading) {
    if (!btn) return;
    btn.disabled = loading;
    btn.dataset._label = btn.dataset._label || btn.textContent;
    btn.textContent = loading ? "SENDING..." : btn.dataset._label;
  }

  // 画面表示だけ整える（最低限）
  function initOrderPage() {
    const params = qs();
    const itemLabel = (params.get("item") || "ORDER").toUpperCase();

    const titleEl = document.getElementById("orderTitle");
    if (titleEl) titleEl.textContent = itemLabel;

    const subEl = document.getElementById("orderSub");
    const form = document.querySelector("form.js-order-form");
    if (!form) return;

    // HTML直書きの器具名を表示に使う
    const brewerLabel = form.dataset.brewer || "（器具未設定）";
    if (subEl) subEl.textContent = brewerLabel;
  }

async function postOrder(order) {
  console.log("POST to:", GAS_URL, order);

  // 10秒でタイムアウト（SENDING永久化を防ぐ）
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  let res;
  try {
    res = await fetch(GAS_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(order),
      signal: controller.signal,
      redirect: "follow",
    });
  } catch (e) {
    clearTimeout(timeoutId);
    console.error("❌ fetch failed:", e);
    throw new Error("fetch failed: " + (e?.message || e));
  }

  clearTimeout(timeoutId);

  const raw = await res.text(); // ★まず生テキストで取る
  console.log("📩 GAS raw response:", res.status, raw.slice(0, 300));

  let data = {};
  try {
    data = JSON.parse(raw);
  } catch (_) {
    // JSONじゃない場合（HTMLとか）もここに来る
  }

  console.log("✅ GAS parsed:", data);

  if (!res.ok || !data.ok) {
    throw new Error(data.error || `HTTP ${res.status} / raw=${raw.slice(0, 120)}`);
  }
  return data;
}

  function buildOrder(form) {
    const params = qs();
    const itemLabel = (params.get("item") || "").toLowerCase(); // americano など

    return {
      timestamp: new Date().toISOString(),
      page: location.pathname + location.search,

      // ★器具名はHTML直書きを採用
      brewer: form.dataset.brewer || "（器具未設定）",

      // ★メニューはURLの item から（英語）
      menu: itemLabel.toUpperCase() || "ORDER",

      customerName: getInputValue(form, "customerName"),
      hotOrIced: getCheckedValue(form, "hotOrIced"),
      sugar: getCheckedValue(form, "sugar"),
      milk: getCheckedValue(form, "milk"),
    };
  }

  document.addEventListener("DOMContentLoaded", initOrderPage);

  document.addEventListener("submit", async (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (!form.classList.contains("js-order-form")) return;

    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');

    try {
      setButtonState(submitBtn, true);

      const order = buildOrder(form);
      await postOrder(order);

      location.href = form.getAttribute("action") || "./thanks.html";
    } catch (err) {
      console.error(err);
      alert("送信失敗: " + String(err.message || err));
      setButtonState(submitBtn, false);
    }
  });
})();
