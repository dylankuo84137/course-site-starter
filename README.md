# 慈心課程織圖

以 **Eleventy (11ty)** + **Tailwind CSS** + **Pagefind** 製作的**靜態課程展示網站**。  
自動從 **Google Drive 公開資料夾**同步照片／音檔，支援**多課程**、縮圖瀏覽＋**Lightbox**、站內搜尋與**快速篩選**。
- 已套用 Eleventy `pathPrefix`，並在模板使用 `{{ '/path' | url }}` 支援 GitHub Project Pages 子路徑。

> 內容授權：CC BY-NC-SA；含學生照片之素材已取得公開授權。  

## 📋 專案概覽

這是一個專為教育機構設計的靜態課程網站生成器，主要特色：

### 🎯 核心功能
- **多課程管理**: 支援多個課程同時展示，每個課程有獨立的頁面結構
- **多語言支援**: 中英文雙語介面，使用客戶端動態翻譯
- **Google Drive 整合**: 自動同步公開Drive資料夾中的圖片和音檔
- **響應式相簿**: 支援縮圖瀏覽、Lightbox放大、鍵盤導航
- **檔名標籤系統**: 從檔名自動提取標籤，支援中英文標記
- **全文搜索**: 基於Pagefind的站內搜索功能
- **快速篩選**: 相簿頁面的即時關鍵字篩選
- **AI 友善設計**: 文字優先架構，支援 AI 工具分析與學習（NotebookLM、ChatGPT、Claude 等）
  - 自動生成 `llms-full.txt` 包含所有課程元數據與內容
  - PDF 文字提取系統（原生 PDF）
  - 結構化 JSON-LD 語意標記

### 🛠 技術架構
- **靜態網站生成**: Eleventy (11ty) v3.0
- **樣式框架**: Tailwind CSS + 自定義CSS
- **多語言實作**: 客戶端動態翻譯 + localStorage 偏好記憶
- **搜索引擎**: Pagefind v1.4
- **自動化部署**: GitHub Actions
- **檔案同步**: Google Drive API v3

### 📁 專案結構
```
course-site-starter/
├── .eleventy.js              # Eleventy配置文件
├── package.json              # NPM配置和腳本
├── scripts/
│   ├── sync/                 # 同步腳本
│   │   └── fetch-drive.mjs   # Google Drive同步 + PDF文字提取
│   ├── migration/            # 資料遷移腳本
│   └── validation/           # 驗證腳本
│       ├── validate-courses.js
│       └── validate-innovations.js
├── docs/                     # 專案文件
│   ├── development/          # 開發者文件
│   ├── adr/                  # 架構決策紀錄
│   ├── agents/               # AI agent 設定文件
│   └── CHANGELOG.md          # 更新日誌
├── public/
│   ├── css/site.css          # 自定義樣式
│   └── js/
│       ├── gallery.js        # 圖片瀏覽功能
│       └── lang-dynamic.js   # 多語言動態翻譯
├── src/
│   ├── _data/                # 數據文件夾
│   │   ├── course-configs/   # 課程配置文件夾
│   │   │   ├── course_*.json
│   │   │   └── course_template.json  # 新課程模板
│   │   ├── i18n/             # 國際化資料
│   │   │   ├── zh-TW.json    # 繁體中文翻譯
│   │   │   └── en-US.json    # 英文翻譯
│   │   ├── pdf-text-cache/   # PDF文字提取快取（自動生成，不提交git）
│   │   │   ├── .gitkeep      # 保留目錄結構
│   │   │   └── *.json        # 各課程的PDF文字快取（由sync:drive生成）
│   │   ├── site.json         # 站點基本信息
│   │   ├── locale.js         # 語言配置
│   │   ├── coursesList.js    # 課程列表生成器
│   │   ├── pdfTextCache.js   # PDF文字快取載入器（Eleventy data file）
│   │   └── course-validator.js # 驗證邏輯
│   ├── _includes/            # 模板組件
│   │   ├── layouts/base.njk  # 基礎頁面模板
│   │   └── components/       # 可復用組件
│   ├── courses/              # 課程頁面模板
│   │   ├── index.njk         # 課程列表頁
│   │   ├── home.njk          # 課程主頁
│   │   ├── workbook.njk      # 工作本相簿
│   │   ├── photos.njk        # 照片集
│   │   ├── blackboard.njk    # 黑板畫
│   │   ├── scripts.njk       # 劇本照片
│   │   ├── songs.njk         # 歌曲音檔
│   │   └── ...               # 課程說明、故事、劇本全文、課程創新、影片、樂譜、學習單、課程大綱
│   ├── discussion/
│   │   └── index.njk         # 留言交流頁
│   └── index.njk             # 網站首頁
└── .github/workflows/
    └── gh-pages.yml          # 自動部署配置
```

---

## ✨ 功能總覽

- 多課程導覽：課程主頁（課程名稱／簡介／教師介紹）＋六大分頁
  `工作本｜照片集｜黑板畫｜劇本｜歌曲與音檔｜留言與交流`
- **課程索引與篩選系統**：
  - **響應式過濾面板**：桌面版顯示於左側欄，行動版顯示於頁面頂部
  - **課程篩選器**：依年級、領域、教師快速篩選課程
  - **即時搜尋**：文字搜尋功能位於右上角，即時過濾課程內容
  - **一鍵重設**：快速清除所有篩選條件
- Drive 同步腳本：從公開資料夾擷取檔案清單，產生 JSON（可手動覆寫）
- 圖片相簿：縮圖格狀瀏覽、點擊放大、**方向鍵切換**、**ESC 關閉**
- 快速篩選（僅相簿頁）：輸入多個關鍵字（**AND 條件**）即時過濾
- 站內搜尋（Pagefind）：搜尋課程文字內容（首頁／課程頁等）
- 標籤系統：
  - **自動從檔名擷取** `[方括號]`／`【全形】`／`#hashtag`
  - **自動附加課程層級標籤**：年級、學期、主題單元、課程領域
- 音檔播放：直接串流 Google Drive (`uc?export=download&id=...`) 或下載
- 適合 GitHub Pages 發佈（純靜態、無伺服器）

---

## 🗂️ 資料結構（`course_*.json`）

每門課一個 JSON 檔，範例：

```json
{
  "slug": "2a-nenggao-113-summer",
  "metadata": {
    "grade_level": "2",
    "subject": "nature",
    "format": "class-drama",
    "teacher_name": "王琬婷/Wang Wan-Ting"
  },
  "i18n": {
    "zh-TW": {
      "title": "能高山（班級戲劇）",
      "grade": "二年級 2A 嶺光班",
      "semester": "113 學年度 夏季",
      "unit": "班級戲劇",
      "domain": "自然主課",
      "teacher": "王琬婷",
      "overview": "課程簡介文字。"
    },
    "en-US": {
      "title": "Mt. Nenggao (Class Drama)",
      "grade": "Grade 2, Class 2A Lingguang",
      "semester": "Academic Year 113, Summer",
      "unit": "Class Drama",
      "domain": "Main Lesson - Nature",
      "teacher": "Wang Wan-Ting",
      "overview": "Course overview text."
    }
  },
  "material": {
    "workbook_photos": [
      {
        "type": "drive-folder",
        "id": "FOLDER_ID",
        "title": "工作本成果",
        "items": []
      }
    ],
    "play_scripts": [
      {
        "type": "drive-file",
        "id": "GOOGLE_DRIVE_FILE_ID",
        "title": "劇本 PDF",
        "items": []
      }
    ],
    "songs_audio": [
      {
        "type": "drive-folder",
        "id": "FOLDER_ID",
        "title": "歌曲音檔",
        "items": []
      }
    ],
    "videos": [
      {
        "type": "youtube",
        "id": "YOUTUBE_ID",
        "title": "Performance"
      }
    ]
  },
  "docs": {
    "course_description": {
      "type": "google-doc",
      "id": "DOC_ID",
      "title": "課程介紹"
    },
    "play_script": {
      "type": "google-doc",
      "id": "DOC_ID",
      "title": "劇本"
    },
    "story": {
      "type": "google-doc",
      "id": "DOC_ID",
      "title": "故事稿"
    },
    "course_innovation": {
      "type": "google-doc",
      "id": "DOC_ID",
      "title": "課程創新"
    }
  }
}
```

**結構重點：**
- `metadata`：用於課程索引頁（`/courses/`）的篩選功能，包含四個欄位（缺少時驗證會顯示警告）：
  - `grade_level`：年級編號（數字或字串，例如 `"2"`, `"3"`）
  - `subject`：主題領域 slug（`language`、`nature`、`arts`、`social`、`math`、`physical-education`、`counseling`、`special-education`、`other`）
  - `format`：教學型態 slug（`main-lesson`、`specialist`、`elective`、`class-drama`）
  - `teacher_name`：教師姓名（例如 `"王琬婷/Wang Wan-Ting"`）
  - 這些值會被 `course-filters.js` 用於動態生成篩選器選項並執行過濾
- `i18n`：包含所有可翻譯欄位的多語言內容（必須包含 `zh-TW` 和 `en-US`）
  - 所有顯示給使用者的文字都應放在 `i18n` 物件中
  - 範本中使用 `cf()` 巨集來存取多語言欄位
  - **注意**：`metadata` 中的 slug 格式欄位與 `i18n` 中的顯示文字是獨立的
- `material`：描述所有素材來源。每個欄位都是陣列，元素可為：
  - `type: "drive-folder"`：指向 Google Drive 資料夾。同步腳本會將檔案清單寫入 `items`。
  - `type: "drive-file"`：同步單一檔案（多用於 PDF、曲譜）。
  - `type: "manual"`：完全手動維護的 `items` 陣列。
  - `type: "youtube"`：收錄 YouTube 影片 ID 與標題。
- `docs`：集中管理 Google Docs。每個文件需設定 `type` 及 `id`，同步後會補上 `content`、`downloadUrl`、`lastSynced`。
- 標籤來源：
  - 由檔名自動擷取：`[方括號]`、`【全形】`、`#hashtag`（例如 `P01【第2週】【螢火蟲】.jpg`）
  - 由課程層級自動附加：`grade/semester/unit/domain`
- **音檔**：以 `{title,id,mimeType}` 表示，頁面以 `<audio>` 串流播放

---

## 🔁 Google Drive 同步腳本

### 取得 API Key（只需一次）
1. 到 Google Cloud Console 開啟專案並啟用 **Drive API**。  
2. 建立 **API 金鑰**（不限制）。  
3. 將金鑰設到環境變數 `GOOGLE_API_KEY`。

### 同步腳本工作流程

**腳本執行步驟：**
1. 首次同步時備份 `course-configs/course_*.json` → `course-original/course_*.json.orig`（備份已存在就不會更新）
2. 從 Drive 抓取檔案清單（圖片、音檔、文件）
3. 將結果寫入 `material.*[].items` 與 `docs.*`（包含 `content`、`downloadUrl`、`lastSynced`）
4. **自動提取 PDF 文字內容**（v2025.11 新增）：
   - 偵測 `worksheet`、`syllabus`、`play_scripts`、`sheet_music` 中的 PDF 檔案
   - 使用 `pdf-parse@1.1.1` 提取文字（支援原生 PDF）
   - `material` 中的 Google Docs 不會提取文字；需要全文時請改用 PDF，或放在 `docs.*`
   - 文字快取儲存於 `src/_data/pdf-text-cache/{course-slug}.json`
   - 建置時自動載入並包含於 `llms-full.txt`

> **提示**：請先提交 JSON 的編輯再同步，測試後捨棄同步結果（見「Git 工作流程」）。
> 若圖片無法顯示，請檢查 Drive 檔案或資料夾權限是否為「知道連結的任何人可檢視」。

### PDF 文字提取

**功能概述：** 自動從 PDF 教材中提取文字內容，使 AI 工具能直接分析教學素材。

**支援格式：**
- ✅ 原生 PDF 檔案（使用 `pdf-parse` 函式庫下載並解析）
- ❌ `material` 中的 Google Docs：只列出連結，不提取文字
- ⚠️ 掃描型 PDF（無文字層）無法提取，需使用 OCR

**架構設計：**
```
課程 JSON (僅元數據)  →  PDF 文字快取 (分離儲存)  →  AI 索引 (合併輸出)
course_*.json            pdf-text-cache/*.json       llms-full.txt
```

**資料流程：**
1. `npm run sync:drive` 偵測 PDF 檔案並提取文字
2. 文字內容儲存於 `src/_data/pdf-text-cache/{course-slug}.json`
3. `pdfTextCache.js` 在建置時載入快取（可選）
   - 標準建置：自動載入快取
   - 快速開發模式：跳過快取 (`SKIP_PDF_CACHE=1`)
4. `src/ai-discovery/llms-full.njk` 將文字接在對應的素材項目之後
5. AI 工具可透過 `llms-full.txt` 直接讀取 PDF 內容

**效能最佳化：**
- PDF 快取僅用於 `/llms-full.txt` 生成，日常開發不需載入
- `npm run dev:fast` 自動跳過快取載入，節省記憶體（部分課程快取可達 358KB）
- 若需測試 AI 索引，使用 `npm run dev` 或 `npm run build`

---

## 🌐 多語言支援

本站支援**繁體中文**（預設）與 **English** 雙語介面，採用**客戶端動態翻譯**架構，實現多語言切換。

### 語言切換機制

**頁面右上角語言選單：**
- 顯示當前語言（繁體中文 / English）
- 點擊展開下拉選單選擇語言
- 語言偏好儲存於 `localStorage`

**首頁行為：**
- `/` → 繁體中文（預設）
- `/zh-TW/` → 繁體中文
- `/en-US/` → English
- 自動重定向至使用者偏好語言

**課程頁面行為：**
- 所有課程頁面僅建置一次（繁體中文）
- 若使用者偏好 English，頁面載入時自動翻譯
- 切換語言時重新載入頁面套用新語言
- 偏好設定跨頁面導覽持續生效

### 模板中存取多語言欄位

使用 `cf()` (course field) 巨集確保語言回退正確：

```nunjucks
{% import "macros/i18n.njk" as i18nMacro %}

{# 存取課程標題 #}
{{ i18nMacro.cf(course, 'title', currentLang) }}

{# 存取課程簡介 #}
{{ i18nMacro.cf(course, 'overview', currentLang) }}
```

### 技術實作細節

**翻譯資料來源：**
- **UI 字串**: `src/_data/i18n/{zh-TW,en-US}.json`
- **課程內容**: 各課程 JSON 的 `i18n` 物件
- 內嵌於頁面：
  - `window.__I18N_DATA__` (UI 字串)
  - `data-course-i18n` 屬性 (課程內容)
- 無需額外 API 請求，完全客戶端運作

**效能考量：**
- **零重複**：每個欄位只存在於 `i18n` 物件中一次
- **單一建置**：不產生重複的多語言頁面
- **內聯關鍵腳本**：`<head>` 中僅 < 0.2 KB
- **同步執行**：翻譯在首次渲染前完成
- **CSS 控制可見性**：避免 FOUC（內容閃爍）

### 新增語言

若要新增其他語言（如簡體中文、日文），需修改：

1. **語言配置**（`src/_data/locale.js`）
   ```javascript
   module.exports = {
     default: 'zh-TW',
     available: ['zh-TW', 'en-US', 'ja-JP'],  // 新增語言代碼
     labels: {
       'zh-TW': '繁體中文',
       'en-US': 'English',
       'ja-JP': '日本語'  // 新增語言標籤
     },
     htmlLang: {
       'zh-TW': 'zh-Hant',
       'en-US': 'en-US',
       'ja-JP': 'ja'  // 新增 <html lang> 值
     },
     langSpecificPages: ['/ai-guide/']
   };
   ```

2. **UI 翻譯字串**（`src/_data/i18n/{zh-TW,en-US,ja-JP}.json`）
   ```json
   {
     "site": { "title": "..." },
     "nav": { "home": "ホーム" },
     "course": { "workbook": "..." }
   }
   ```

3. **課程內容翻譯**（各 `src/_data/course-configs/course_*.json`）
   ```json
   {
     "i18n": {
       "zh-TW": { ... },
       "en-US": { ... },
       "ja-JP": {
         "title": "コース名",
         "overview": "..."
       }
     }
   }
   ```

4. **語言頁面**（新增 `src/ja-JP/index.njk`）
   ```nunjucks
   ---
   layout: layouts/base.njk
   permalink: /ja-JP/index.html
   lang: ja-JP
   ---
   ```

5. **翻譯腳本**（`public/js/lang-dynamic.js`）
   - 更新 `htmlLangMap` 映射
   - 新增語言標籤至 `labels` 物件

### 維護注意事項

- **新增 UI 文字**：必須同步加入所有語言的 `i18n/{lang}.json`
- **新增課程欄位**：必須放在 `i18n` 物件內，並提供所有語言版本
- **模板開發**：一律使用 `i18nMacro.cf(course, field, lang)` 存取課程欄位
- **語言切換元件**：`.language-switcher` 會被跳過翻譯
- **自動更新**：標題（`<title>`）與 `html[lang]` 屬性會自動更新
- **測試**：清除 `localStorage` 確認預設行為正確

---

## 🔎 搜尋與篩選

- **Pagefind 站內搜尋**：搜尋頁面文字（首頁／課程主頁等）。
  - **開發模式**：`npm run dev` 不會建立索引。測試搜尋前請先執行 `npm run build`；本機沒有 `/pagefind/*` 時只會從 **CDN** 載入搜尋介面，沒有索引可查。
  - **正式部署**：`npm run deploy` 會建立索引到 `_site/pagefind/*`。

- **相簿快速篩選**（相簿頁右上角輸入框）：
  - 以空白分隔多個關鍵字（AND 條件）
  - 比對範圍：**檔名（name）＋ 標籤（tags）＋ 圖片 Alt**

### Pagefind 多語言搜尋實作

Pagefind 依每頁的 `<html lang>` 分語言建立索引，但中、英文介面都搜尋 `zh-hant` 索引：

**技術架構：**
1. **分語言索引**
   建置時自動偵測語言，目前產生 `zh-hant`（含所有課程頁）與 `en-us` 兩個索引。課程頁只建置中文版，所以 `base.njk` 的 `__initPagefind` 固定使用 `zh-hant`。

2. **隱藏英文元數據** 
   在視覺上隱藏但語意上可讀的 `<div lang="en-US">` 中嵌入課程英文內容（標題／學期／領域／教師／簡介），確保英文關鍵字可被索引。英文介面的搜尋結果標題取自 `title_en` 中繼資料。

3. **自訂翻譯介面** (`src/_data/i18n/{zh-TW,en-US}.json`)
   提供 `pagefind` 物件覆蓋預設翻譯，確保繁體中文介面。

**搜尋功能：**
- ✅ 繁體中文搜尋：完整支援
- ✅ 英文搜尋：支援（透過隱藏元數據），英文介面的結果顯示英文課名
- ✅ 混合搜尋：可同時搜尋中英文關鍵字
- ✅ 介面翻譯：根據語言偏好顯示繁中/英文介面
- ⚠️ 英文版 AI 指南（`/en-US/ai-guide/`）不在搜尋範圍，兩種介面都只會找到中文版

**維護注意事項：**
新增或更新課程時，務必維持 `i18n['en-US']` 欄位完整，以確保英文搜尋可正常運作。

---

## 🤖 AI 友善設計

本站採用**文字優先架構**，讓 AI 工具（NotebookLM、ChatGPT、Claude 等）能有效分析教學內容：

### 設計原則

| 層面 | 實作方式 | 效益 |
|------|----------|------|
| **語義化 HTML** | `<article>`, `<section>`, 正確標題層級 | 易於解析結構 |
| **結構化資料** | JSON-LD Schema.org (`@type: "Course"`) | 機器理解課程內容 |
| **AI 索引** | `/llms-full.txt` - 完整課程目錄 | 程式化存取 |
| **課程摘要** | 每頁 2-3 句簡介 | 快速理解內容 |
| **更新追蹤** | `/feed.json` - 每次建置的 ISO 時間戳 | 得知最近建置時間（無法判斷哪些內容有變更） |
| **AI 探索索引** | `/llms.txt` - 機器可讀的課程探索索引（Markdown；含 `/en-US/llms.txt`） | AI 工具探索入口 |

### AI 可存取的內容

1. **課程資料**（透過公開 URL）
   - 課程名稱、年級、學期、領域
   - 教學目標、課程簡介、教師介紹
   - 工作本、黑板畫、照片等視覺教材描述

2. **機器可讀檔案**
   - `/llms-full.txt` - 完整課程索引（包含 Google Docs 文字內容）
   - `/feed.json` - 課程清單與建置時間

3. **PDF 文字提取**
   - **原生 PDF 支援**：使用 `pdf-parse@1.1.1` 自動提取文字內容
   - **Google Docs**：只有 `docs.*` 的 `course_description`、`story`、`play_script`、`course_innovation` 會收錄全文
   - **分離式快取**：提取的文字儲存於 `src/_data/pdf-text-cache/`
   - **AI 整合**：完整文字內容包含於 `llms-full.txt`
   - **GitHub Actions 相容**：無原生相依套件，CI/CD 自動執行
   - **限制**：掃描型 PDF（無文字層）無法提取，需使用 OCR

4. **語義標記**
   - Schema.org Course 標準
   - 有意義的圖片 Alt 文字
   - 描述性連結文字

### 使用範例

**NotebookLM:**
1. 上傳 `llms-full.txt` 檔案（包含完整課程資料 + PDF 文字）
2. 或提供網站 URL: `https://yourusername.github.io/course-site-starter/`
3. 詢問範例：
   - 「二年級戲劇課程的教學目標是什麼？」
   - 「9 年級現代史工作本的筆記格式是什麼？」
   - 「比較不同年級的黑板畫風格」

**ChatGPT/Claude:**
1. **方法 A（完整資料）**：下載並上傳 `/llms-full.txt`
   - 優點：包含所有課程元數據、Google Docs 內容、PDF 文字
   - 適合：深度分析、跨課程比較、教學設計研究
2. **方法 B（特定課程）**：分享課程頁面 URL
   - 優點：快速、即時
   - 適合：單一課程諮詢、教學建議
3. 實際應用：
   - 分析工作本內容並建議評量方式
   - 根據劇本內容設計延伸活動
   - 比較不同教師的教學策略

### 授權與使用規範

- **內容授權**: CC BY-NC-SA（姓名標示-非商業性-相同方式分享）
- **學生照片**: 已取得公開授權，僅限教育用途
- **AI 訓練**: 允許用於教育研究，需註明出處
- **商業使用**: 只能將作品用於非商業目的

---

## 🧪 開發與建置

```bash
# 安裝
npm install

# 開發模式（http://localhost:8080）
npm run dev

# 快速開發模式（增量建置，跳過搜尋索引）
# 建議日常開發使用，速度快 60-98%
npm run dev:fast

# 完整建置：驗證 + 靜態檔（_site）+ 搜尋索引
npm run build

# 部署（等同於 build）
npm run deploy
```

### 開發效率提升

**快速開發工作流程：**
```bash
# 初次啟動
npm run dev:fast

# 編輯檔案後自動重建（< 1 秒）
# 修改 .njk 模板、course JSON、CSS、JS 等
# 瀏覽器自動重新載入

# 發 PR 前完整驗證
bash .claude/validate.sh
```

**效能對比：**
| 指令 | 初次建置 | 檔案修改後 | 搜尋功能 | 適用場景 |
|------|---------|-----------|---------|---------|
| `npm run dev` | ~45s | ~45s | ⚠️ 需先 `npm run build` | 測試 AI 索引（含 PDF 快取） |
| `npm run dev:fast` | ~18s | <1s | ❌ 無 | **日常開發（推薦）** |
| `npm run build` | ~45s | - | ✅ 有 | 部署前驗證 |

**注意事項：**
- `dev:fast` 使用增量建置 (`--incremental`)，只重建變更的檔案
- `dev:fast` 跳過 PDF 文字快取載入 (`SKIP_PDF_CACHE=1`)，節省記憶體與 I/O
  - PDF 快取僅用於 `/llms-full.txt` 生成
  - 若需測試 AI 索引，使用 `npm run dev` 或 `npm run build`
- `dev` 與 `dev:fast` 都不會建立搜尋索引，如需測試 Pagefind 搜尋請先執行 `npm run build`
- 發 PR 前務必執行 `bash .claude/validate.sh`（見「合併前檢查清單」）

---

## ☁️ 發佈到 GitHub Pages

兩種做法擇一：

### 方案 A：GitHub Actions 自動部署（建議）
1) 推到 `main`，或在 Actions 中手動 **Run workflow**。
2) 設定 Pages：Settings → Pages → Source = **Branch: gh-pages / Root**。
3) 網址：`https://<你的帳號>.github.io/<repo-name>/`（本 repo 為 `/course-site-starter/`）。

> 若要在 CI 內同步 Drive（可選）：在 repo **Settings → Secrets → Actions** 建立 `GOOGLE_API_KEY`。
> workflow 偵測到金鑰就會同步，沒有金鑰則略過。

### 方案 B：本機建置後推到 `gh-pages` 分支
```bash
npm run deploy
git subtree push --prefix _site origin gh-pages
# 設定 Pages Source：gh-pages / 根目錄
```

---

## 🎨 客製化

- 站名／頁尾資訊：`src/_data/site.json`  
- 版頭導覽／Pagefind 載入策略：`src/_includes/layouts/base.njk`（內建動態載入）  
- 主視覺色彩與元件微調：`public/css/site.css`  
- 課程導覽元件：`src/_includes/components/course-breadcrumb.njk`  
- 相簿元件：`src/_includes/components/drive.njk`  
- Lightbox 與篩選：`public/js/gallery.js`

---

## 🔐 環境設定與 Git 工作流程

### 環境變數設定

可將變數記在 `.env`（不會被 git 追蹤）。專案不會自動載入此檔，執行時需自行帶入，例如 `GOOGLE_API_KEY=你的金鑰 npm run sync:drive`：

```bash
# Google Drive API Key for localhost development
GOOGLE_API_KEY=your_google_api_key_here

# Environment settings
NODE_ENV=development
ELEVENTY_BASE=/
```

### Git 工作流程

專案 `.gitignore` 已排除：
- `src/_data/course-original/` - 同步腳本的 `.orig` 備份
- `.env*` - 環境變數（API 金鑰）
- `_site/` - 建置輸出

**核心原則：**
- Git 僅追蹤**同步之前的 `course-configs/course_*.json`**（無 Drive 同步內容）
- 同步腳本覆寫 JSON 供本地測試
- `src/_data/course-original/*.orig` 只在首次同步時建立，之後不會更新，**請勿用來還原**：會覆蓋之後的所有編輯

**提交流程：**
```bash
# 1. 同步前，先提交課程 JSON 的編輯
git add src/_data/course-configs/
git commit -m "your message"

# 2. 同步並在本機測試
GOOGLE_API_KEY=你的金鑰 npm run sync:drive

# 3. 捨棄同步寫入的內容（未提交的編輯也會一併捨棄）
git restore src/_data/course-configs/

git push
```

**GitHub Actions 自動部署：**
- CI 在建置時執行 `npm run sync:drive`（使用 Secrets 中的 API Key）
- 自動同步 Drive 內容並部署到 GitHub Pages

---

## 🧩 新增一門課

### 步驟 1：建立課程 JSON 檔案

使用 `src/_data/course-configs/course_template.json` 作為新課程的起始模板。
複製模板並重新命名（**必須使用 `course_` 開頭**）：

```bash
cp src/_data/course-configs/course_template.json src/_data/course-configs/course_3b_myclass_114_spring.json
```

### 步驟 2：編輯課程元數據

編輯新建的 JSON 檔案，填入以下欄位。沒有的素材或文件請刪除整個項目：`id` 空白或格式不符時，`npm run validate` 會失敗。詳細欄位說明請參考「🗂️ 資料結構（`course_*.json`）」章節。

```json
{
  "slug": "3b-myclass-114-spring",
  "metadata": {
    "grade_level": "3",
    "subject": "nature",
    "format": "main-lesson",
    "teacher_name": "王琬婷/Wang Wan-Ting"
  },
  "i18n": {
    "zh-TW": {
      "title": "課程名稱",
      "grade": "三年級 3B 班級名稱",
      "semester": "114 學年度 春季",
      "unit": "主題單元",
      "domain": "課程領域",
      "teacher": "教師名稱",
      "overview": "課程簡介文字",
      "learningObjectives": [
        "學習目標 1",
        "學習目標 2"
      ]
    },
    "en-US": {
      "title": "My Course Name",
      "grade": "Grade 3, Class 3B",
      "semester": "Academic Year 114, Spring",
      "unit": "Theme Unit",
      "domain": "Subject Domain",
      "teacher": "Teacher Name",
      "overview": "Course overview text",
      "learningObjectives": [
        "Learning objective 1",
        "Learning objective 2"
      ]
    }
  },
  "material": {
    "workbook_photos": [
      { "type": "drive-folder", "id": "FOLDER_ID", "title": "工作本成果" }
    ],
    "blackboard": [
      { "type": "drive-folder", "id": "FOLDER_ID", "title": "黑板畫" }
    ],
    "photos": [
      { "type": "drive-folder", "id": "FOLDER_ID", "title": "課程照片" }
    ],
    "scripts_photos": [
      { "type": "drive-folder", "id": "FOLDER_ID", "title": "演出照片" }
    ],
    "songs_audio": [
      { "type": "drive-folder", "id": "FOLDER_ID", "title": "歌曲音檔" }
    ]
  },
  "docs": {
    "course_description": { "type": "google-doc", "id": "DOC_ID" },
    "play_script": { "type": "google-doc", "id": "DOC_ID" },
    "story": { "type": "google-doc", "id": "DOC_ID" }
  }
}
```

**⚠️ 重要：**
- **`metadata` 欄位**：用於課程索引頁的篩選功能（`/courses/`），`subject` 與 `format` 必須使用上列 slug。詳細說明請參考「🗂️ 資料結構（`course_*.json`）」章節。
- **`i18n` 欄位**：所有可翻譯欄位（title、grade、overview 等）**必須**放在此物件內。詳細說明請參考「🗂️ 資料結構（`course_*.json`）」章節。
- **區別**：`metadata` 是機器可讀的篩選鍵值，`i18n` 是人類可讀的顯示文字

### 步驟 3：設定 Drive 資料夾權限

所有 `material.*` 中的 `drive-folder` / `drive-file` 項目都必須設為**「知道連結的任何人可檢視」**：

1. 開啟 Google Drive 資料夾
2. 右鍵 → 共用 → 一般存取權
3. 選擇「知道連結的任何人」+ 「檢視者」

### 步驟 4：同步與測試

```bash
# 同步 Drive 內容
GOOGLE_API_KEY=你的金鑰 npm run sync:drive

# 啟動開發伺服器
npm run dev

# 瀏覽器開啟
# http://localhost:8080/courses/3b-myclass-114-spring/
```

### 步驟 5：提交到 Git

測試完成後，檢查差異並提交：

```bash
# 只提交有變動的課程
git add src/_data/course-configs/course_3b_myclass_114_spring.json
git commit -m "feat: add 3B MyClass 114 Spring course"
git push
```

**重要提醒：**
- 檔案名稱必須符合 `course_*.json` 格式
- `slug` 欄位決定網址路徑，必須是唯一值
- 請勿提交同步寫入的 `material.*[].items` 與 `docs.*.content`；CI 部署時會重新同步
- GitHub Actions 會在部署時重新執行同步腳本

---

## 🛠️ 疑難排解

- **Pagefind MIME / 404**（開發模式）：  
  v9.1 已改為**動態載入**，會自動 fallback 到 CDN。若仍有異常，請硬重新整理（Ctrl/Cmd+Shift+R）。
- **Drive 照片無法顯示**：  
  檢查檔案或資料夾是否公開；必要時把圖片改走 `thumbnail`（系統已自動處理）。
- **音檔無法播放**：  
  檢查音檔是否允許公開存取；瀏覽器可能以串流或下載處理（依 MIME 與瀏覽器行為）。
- **同步不到檔案**：  
  確認 `GOOGLE_API_KEY`、Drive API 已啟用、資料夾 ID 正確、未被回收桶或非 shortcut 指向私人檔案。

## ✅ 合併前檢查清單

1. 執行 `bash .claude/validate.sh`，必須通過（包含資料驗證、子路徑建置與輸出檢查）
2. 手動檢視受變更影響的頁面

只有需要測試 Drive 內容時才執行 `npm run sync:drive`，同步結果請勿提交。

---

## 📄 授權與版權

- 網站原始碼：MIT（可自由複用）。  
- 內容素材：**CC BY-NC-SA**；含學生之照片已取得授權，不得用於商業用途。  
- 校方聯絡：it@waldorf.ilc.edu.tw

---

## 🧾 指令一覽

```bash
# 安裝依賴
npm install

# 開發模式
npm run dev              # 標準開發模式
npm run dev:fast         # 快速開發模式（增量建置）

# 建置
npm run build            # 完整建置（驗證 + 靜態檔 + 搜尋索引）
npm run deploy           # 部署（等同於 build）

# 同步與驗證
GOOGLE_API_KEY=xxx npm run sync:drive  # 同步 Google Drive 素材
npm run validate         # 驗證課程 JSON 結構
```
