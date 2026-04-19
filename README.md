# フラッシュカード PWA

日本語学習などに使えるフラッシュカード形式の Progressive Web App です。

## 機能

- **学習モード**: カードをめくるアニメーション付きで学習、シャッフル・リセット対応
- **作成モード**: カードセットの新規作成とプレビュー
- **管理モード**: JSON形式でのインポート／エクスポート、セットの削除
- **オフライン対応**: Service Worker によりオフラインでも動作
- **PWA対応**: ホーム画面への追加インストール可能

## 使い方

1. `index.html` をブラウザで開く（またはインストールして使用）
2. 「作成」タブでカードセットを作る
3. 「学習」タブでカードを選んで学習開始
4. カードをタップ／クリックで裏面を表示

## 技術仕様

- 外部依存なし（バニラ HTML / CSS / JavaScript）
- ビルド不要 — ファイルをそのままブラウザで開くだけ
- データは `localStorage` に保存（キー: `flashcard_datasets`）

## ファイル構成

```
app/
├── index.html        # アプリ本体（HTML + CSS + JS）
├── manifest.json     # PWAマニフェスト
├── sw.js             # Service Worker
├── icon-192.png
├── icon-512.png
├── icon-maskable-192.png
└── icon-maskable-512.png
```

## データ形式

```json
[
  {
    "name": "セット名",
    "cards": [
      { "front": "表面（問題）", "back": "裏面（答え）" }
    ]
  }
]
```
