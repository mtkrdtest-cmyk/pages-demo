# pages-demo

用來測試 GitHub Pages 的最小範例。push 之後，`docs/` 資料夾會變成網站。

## 檔案結構

```
pages-demo/
├── README.md
└── docs/                 ← GitHub Pages 發布這個資料夾
    ├── index.html        ← 網站首頁
    ├── .nojekyll         ← 告訴 GitHub 原樣送出檔案，不要用 Jekyll 處理
    └── assets/
        ├── style.css
        └── app.js
```

## 步驟

1. 在 GitHub 建一個新的 Public 倉庫，例如 `pages-demo`（不要勾選自動建立 README）。
2. 在這個資料夾裡執行：

   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/pages-demo.git
   git push -u origin main
   ```

3. 到倉庫的 **Settings → Pages**：
   - Source 選 **Deploy from a branch**
   - Branch 選 **main**，資料夾選 **/docs**
   - 按 **Save**
4. 等一兩分鐘，開啟 `https://<你的帳號>.github.io/pages-demo/`。

頁面上四個檢查項目都打勾，就代表設定成功。

## 測試更新

修改 `docs/index.html` 裡「這是第 1 版的內容。」那一行，然後：

```bash
git add .
git commit -m "update"
git push
```

一兩分鐘後重新整理網頁，內容和最後更新時間都會改變。
# pages-demo
