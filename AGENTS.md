# Samuel Fu 個人網站維護指南

本文件適用於整個儲存庫。網站是 Samuel Fu 的雙語個人專業品牌網站，以技術領導、系統架構、真實專案和工程觀點為主。

## 網站與發布

- 正式網址為 `https://samuelfu.dev`，儲存庫為 `ggg-coderman/ggg-coderman.github.io`。
- Cloudflare 管理 DNS。GitHub Pages 目前從 `main` 分支的根目錄發布，根目錄 `CNAME` 設定自訂網域。
- 未經站主明確同意，不得 push 任何分支或標籤、部署、合併會觸發發布的 PR，或變更 GitHub Pages、`CNAME`、Cloudflare DNS 與 TLS 設定。GitHub CLI 的登入授權可用於唯讀查詢，發布仍須取得站主同意。
- 依站主授權的範圍修改網站，先在本機檢查、回報差異並提供預覽供站主驗收。

## 原始碼與資產

- 英文首頁為根目錄 `index.html`，繁中首頁為 `zh-hant/index.html`，共同樣式為 `css/site.css`。維護兩個語言版本一致的品牌定位、案例事實與語言連結，並保留既有 `#experience`、`#portfolio` 和 `#skills` 錨點。
- 行動 App 原型集中在 `/projects/mobile-applications/` 與 `/zh-hant/projects/mobile-applications/`。先載入靜態預覽圖，訪客點選播放時由 `js/project-demos.js` 載入 GIF。
- 聯絡區保留電子郵件作為專業交流入口。案例以可公開的個人角色、技術決策與結果為主，職涯介紹使用已確認的經歷。
- `img/samuel-fu.webp` 與 `img/chung-cheng-cup-2024.webp` 是站主提供照片的網頁版本。照片原檔與履歷 PDF 留作本機參考，不納入公開預覽或發布內容。
- `css/agency.css`、`js/`、`vendor/` 和 `device-mockups/` 包含舊模板素材。`img/` 和根目錄也包含現有媒體，修改或移除前先檢查公開頁面的引用。
- `_site/` 與 `.jekyll-cache/` 是已納入 Git 的 Jekyll 產物。從根目錄來源著手，日常內容修改無須手動同步這兩個目錄。任何清理留在獨立、經授權的變更中。
- `gulpfile.js` 是舊模板的建置腳本。儲存庫欠缺它所引用的 `package.json` 與 `scss/`，現有首頁可直接預覽。`mail/contact_me.php` 與聯絡表單腳本是模板遺留檔案，首頁聯絡方式目前是電子郵件連結。

## 本機預覽與驗證

將公開頁面及其所用的 CSS 和媒體放在獨立預覽目錄，保留原有相對路徑。在預覽目錄中執行下列指令，然後開啟 `http://127.0.0.1:8000/`。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

- 檢查桌面與手機版的導覽、繁中與英文切換、段落錨點、內容溢出、媒體載入與聯絡入口。若改動互動或媒體，依變更範圍檢查鍵盤操作、替代文字與影片連結。
- 涉及職稱、任職年份、專案貢獻、成果數據或公開連結時，以站主確認的資料為準。
- 完成後以 `git status --short` 與差異檢查確認變更範圍，回報已驗證內容及待確認事項。經授權發布後，再檢查正式網址與受影響的頁面。
