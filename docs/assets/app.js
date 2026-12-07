// 這支程式只做一件事：告訴你這個頁面是不是真的從 GitHub Pages 送出來的。
(function () {
  function setCheck(id, state, message) {
    var item = document.getElementById(id);
    if (!item) return;
    item.setAttribute('data-state', state);
    item.querySelector('div span').textContent = message;
  }

  // 1. 這支程式有在執行，代表 assets/app.js 的相對路徑正確
  setCheck('check-js', 'pass', '程式檔有載入，相對路徑正確。');

  // 2. style.css 裡定義了 --css-loaded，讀得到就代表樣式檔有載入
  var cssFlag = getComputedStyle(document.documentElement)
    .getPropertyValue('--css-loaded')
    .trim();
  if (cssFlag === '1') {
    setCheck('check-css', 'pass', '樣式檔有載入，相對路徑正確。');
  }

  // 3. 網域是 xxx.github.io，代表這一頁是 GitHub Pages 送出來的
  var host = location.hostname;
  var onPages = /\.github\.io$/i.test(host);

  if (onPages) {
    var account = host.replace(/\.github\.io$/i, '');
    var repo = location.pathname.split('/').filter(Boolean)[0] || '';
    // 帳號網站（倉庫名稱就是 帳號.github.io）的網址後面沒有倉庫名稱
    var isAccountSite = repo === '' || /\.html?$/i.test(repo);
    var repoName = isAccountSite ? host : repo;

    document.querySelector('#account b').textContent = account;
    document.querySelector('#repo b').textContent = isAccountSite ? '' : repo;
    if (isAccountSite) {
      document.getElementById('repo').style.display = 'none';
    }

    var link = document.getElementById('source-link');
    link.href = 'https://github.com/' + account + '/' + repoName;
    link.textContent = 'github.com/' + account + '/' + repoName;

    document.getElementById('headline').textContent = 'GitHub Pages 已經上線';
    document.getElementById('summary').textContent =
      '這一頁是 GitHub 從你的倉庫送出來的。之後每次 push，這裡都會跟著更新。';
    setCheck('check-host', 'pass', '網域是 ' + host + '，設定成功。');
    document.title = 'GitHub Pages 已經上線';
  } else if (location.protocol === 'file:') {
    setCheck('check-host', 'wait', '目前是從本機開啟，還沒有經過 GitHub Pages。');
  } else {
    setCheck('check-host', 'wait', '目前的網域是 ' + host + '，不是 github.io。');
  }

  // 4. 顯示檔案的最後更新時間，push 新版之後這個時間會變
  var modified = new Date(document.lastModified);
  var stamp = document.getElementById('modified');
  if (!isNaN(modified.getTime())) {
    stamp.dateTime = modified.toISOString();
    stamp.textContent = modified.toLocaleString('zh-TW', { hour12: false });
  } else {
    stamp.textContent = '無法取得';
  }
})();
