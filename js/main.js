/* ============================================================
   みっちゃん教室 中学生コースLP - スクリプト
   ============================================================ */

/* ------------------------------------------------------------
   ★ リンク先の設定（ここだけ書き換えればOK）★
   URLが決まったら、"#" を実際のURLに置き換えてください。
   ページ内のすべてのボタンに自動で反映されます。

   例:
     home:  "https://example.com/",
     trial: "https://example.com/trial-form",
     line:  "https://lin.ee/xxxxxxx",
------------------------------------------------------------ */
const SITE_LINKS = {
  home:  "#", // ホーム（全コース案内ページ）のURL
  trial: "#", // 無料体験予約のURL
  line:  "#", // LINE登録のURL
};

/* 以下は原則さわらなくて大丈夫です
------------------------------------------------------------ */

// JSが有効なときだけスクロール演出を使う（無効時も全文表示される）
document.documentElement.classList.add("js");

// [data-link] の付いた要素にURLを配る
document.querySelectorAll("[data-link]").forEach(function (el) {
  const key = el.getAttribute("data-link");
  const url = SITE_LINKS[key];

  if (!url || url === "#") {
    // 仮リンクの間は、クリックしてもページ先頭に飛ばないようにしておく
    el.addEventListener("click", function (e) { e.preventDefault(); });
    return;
  }

  el.href = url;

  // 体験予約・LINEの外部URLは新しいタブで開く（ホームは同じタブ）
  if (key !== "home" && /^https?:/.test(url)) {
    el.target = "_blank";
    el.rel = "noopener";
  }
});

// ヘッダー：スクロールしたら影をつける
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// スマホ用CTAバー：最終CTA・フッターが見えている間は隠す
const ctaBar = document.querySelector(".cta-bar");
if (ctaBar && "IntersectionObserver" in window) {
  const targets = [
    document.querySelector("#cta-final"),
    document.querySelector(".site-footer"),
  ].filter(Boolean);

  let visibleCount = 0;
  const barObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      visibleCount += entry.isIntersecting ? 1 : -1;
    });
    visibleCount = Math.max(0, visibleCount);
    ctaBar.classList.toggle("cta-bar--hidden", visibleCount > 0);
  }, { threshold: 0.1 });

  targets.forEach(function (t) { barObserver.observe(t); });
}

// スクロールでふわっと表示（reduced-motion設定時はCSS側で無効化）
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length > 0 && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px" });

  revealEls.forEach(function (el) { revealObserver.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add("is-visible"); });
}
