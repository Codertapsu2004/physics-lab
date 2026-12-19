/* Physics Lab: nối trang gốc (phòng thí nghiệm, đời sống, luyện thi) với khu mới trong mo-hinh/ (trang chủ, mô hình, ôn bài).
   Mở trang không có # hoặc #home là sang trang chủ mới; #mo-hinh, #mh-<bài>, #lop-10/11/12 sang khu mới.
   Đầu trang cũ được thay bằng đầu trang chung, giống hệt khu mới, để cả web dùng một giao diện. */
(function () {
  var M = 'mo-hinh/index.html';
  function go() {
    var h = location.hash;
    if (h === '' || h === '#' || h === '#home') { location.replace(M + '#/trang-chu'); return true }
    if (h === '#mo-hinh') { location.replace(M + '#/'); return true }
    var m = h.match(/^#mh-([a-z0-9-]+)/);
    if (m) { location.replace(M + '#/bai/' + m[1]); return true }
    var g = h.match(/^#lop-(10|11|12)/);
    if (g) { location.replace(M + '#/on-tap/' + g[1]); return true }
    return false
  }
  if (go()) return;
  var NAV = [['trang-chu', 'Trang chủ', M + '#/trang-chu'], ['kham-pha', 'Khám phá', M + '#/kham-pha'], ['lo-trinh', 'Lộ trình học', M + '#/lo-trinh'], ['lab', 'Phòng thí nghiệm', M + '#/phong-thi-nghiem'], ['luyen-tap', 'Góc luyện tập', M + '#/luyen-tap'], ['so-tay', 'Sổ tay của tôi', M + '#/so-tay']];
  function cur() {
    var h = location.hash;
    if (/^#(lab|tn-)/.test(h)) return 'lab';
    if (/^#(doi-song|hs-)/.test(h)) return 'kham-pha';
    if (/^#luyen-tap/.test(h)) return 'luyen-tap';
    return '';
  }
  var LOGO = '<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="var(--brand)"/><path d="M20 8v14" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M11 30a9 9 0 0 1 18 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="2.4 3" stroke-linecap="round"/><circle cx="20" cy="26" r="4.6" fill="#f2541b"/></svg>';
  function links(on) {
    return NAV.map(function (n) { return '<a href="' + n[2] + '"' + (n[0] === on ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>' }).join('');
  }
  var head;
  function paint() {
    if (!head) return;
    var on = cur();
    head.querySelector('nav').innerHTML = links(on);
    head.querySelector('.mnav-panel').innerHTML = links(on) + '<a href="' + M + '#/tai-khoan">Tài khoản</a>';
    var d = head.querySelector('details'); if (d) d.open = false;
  }
  function mount() {
    if (!document.body) return;
    if (!head) {
      head = document.createElement('header');
      head.className = 'site-head plx-head';
      head.innerHTML = '<div class="head-in"><a class="logo" href="' + M + '#/trang-chu" aria-label="Physics Lab, về trang chủ">' + LOGO + '<span><b>Physics Lab</b><small>Hiểu thế giới bằng Vật lí</small></span></a><nav aria-label="Điều hướng chính"></nav><a class="acct in" href="' + M + '#/tai-khoan">Tài khoản</a><details class="mnav"><summary aria-label="Mở menu"><span></span><span></span><span></span></summary><div class="mnav-panel"></div></details></div>';
      paint();
    }
    if (head.parentNode !== document.body || document.body.firstChild !== head) document.body.insertBefore(head, document.body.firstChild);
  }
  /* Bộ đếm lượt truy cập: chỉ gửi tên khu đang mở (ví dụ /goc/lab), không gửi gì về người xem. */
  var cfg, last = '';
  function cfgP() {
    if (cfg) return cfg;
    var at = function (rel) { return fetch(new URL(rel, location.href), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null }).catch(function () { return null }) };
    return cfg = at('pl-config.json').then(function (c) { return c || at('../pl-config.json') }).then(function (c) {
      if (!c || typeof c.supabaseUrl !== 'string' || typeof c.supabaseAnonKey !== 'string') return null;
      var u = c.supabaseUrl.trim().replace(/\/+$/, '');
      return /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(u) ? { u: u, k: c.supabaseAnonKey.trim() } : null;
    });
  }
  function send(c, p) {
    fetch(c.u + '/rest/v1/rpc/log_view', { method: 'POST', keepalive: true, headers: { apikey: c.k, Authorization: 'Bearer ' + c.k, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_path: p }) }).catch(function () {});
  }
  function count() {
    if (!/\.github\.io$/.test(location.hostname)) return;
    var p = '/goc' + (/\/ban-thu\//.test(location.pathname) ? '/ban-thu' : '') + (cur() ? '/' + cur() : '');
    if (p === last) return; last = p;
    cfgP().then(function (c) {
      if (!c) return;
      send(c, p);
      try { var d = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }); if (localStorage.getItem('pl-khach') !== d) { localStorage.setItem('pl-khach', d); send(c, '_khach') } } catch (e) {}
    });
  }
  addEventListener('hashchange', function () { if (!go()) { paint(); count() } });
  new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: false });
  document.addEventListener('DOMContentLoaded', mount);
  mount();
  count();
})();
