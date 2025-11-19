# DNA 888 電子簽訂閱展示頁面

## 如何使用

1. 在瀏覽器中打開 `index.html`
2. 或者啟動本地伺服器：
   ```bash
   python3 -m http.server 8000
   ```
   然後訪問 http://localhost:8000

## 功能特色

### 視覺特效
- **Tubes Cursor 背景**：3D 彩色管狀光效，隨鼠標移動
- **Interactive Keypad**：三個精美的可交互按鈕
- **按壓動畫**：按鈕點擊時有真實的下壓效果
- **動態背景**：點擊空白區域隨機切換背景顏色

### 互動功能
- **點擊按鈕**：支持鼠標點擊，附帶音效
- **鍵盤快捷鍵**：
  - `o` → ok 按鈕
  - `g` → go 按鈕  
  - `Enter` → create 按鈕
- **訂閱表單**：電子報訂閱輸入框

## 文件結構

```
poc47/
├── index.html    # 主頁面
├── style.css     # 樣式文件（含動畫效果）
├── script.js     # JavaScript 邏輯
└── README.md     # 說明文件
```

## 技術棧

- HTML5
- CSS3（含 3D 變換、遮罩、動畫）
- JavaScript (ES6 Modules)
- Tailwind CSS（CDN）
- Three.js Components（Tubes Cursor）

