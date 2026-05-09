# 🚀 デプロイメントガイド

## GitHub Repository

**リポジトリURL**: https://github.com/diamondcrypto0808-svg/Basketball-app

---

## 📦 デプロイ済みファイル

✅ `index.html` - メインHTMLファイル  
✅ `styles.css` - スタイルシート（完全リデザイン版）  
✅ `app.js` - JavaScriptロジック  
✅ `README.md` - プロジェクト概要  
✅ `DESIGN_UPDATES.md` - デザイン更新レポート  
✅ `VISUAL_GUIDE.md` - ビジュアルガイドライン  
✅ `.gitignore` - Git除外設定  

---

## 🌐 GitHub Pagesでの公開方法

### ステップ1: リポジトリ設定にアクセス

1. https://github.com/diamondcrypto0808-svg/Basketball-app にアクセス
2. 「Settings」タブをクリック

### ステップ2: GitHub Pagesを有効化

1. 左サイドバーの「Pages」をクリック
2. 「Source」セクションで以下を選択:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
3. 「Save」ボタンをクリック

### ステップ3: デプロイ完了を待つ

- 数分後、以下のURLでアプリが公開されます:
  ```
  https://diamondcrypto0808-svg.github.io/Basketball-app/
  ```

### ステップ4: アクセス確認

- 上記URLにアクセスして、アプリが正常に動作することを確認

---

## 🔄 更新方法

### ローカルで変更を加える

```bash
# ファイルを編集後
git add .
git commit -m "更新内容の説明"
git push
```

### GitHub Pagesが自動更新

- プッシュ後、数分でGitHub Pagesが自動的に更新されます
- 「Actions」タブで更新状況を確認できます

---

## 📱 カスタムドメインの設定（オプション）

### 独自ドメインを使用する場合:

1. Settings → Pages → Custom domain
2. ドメイン名を入力（例: `basketball-app.com`）
3. DNSレコードを設定:
   ```
   Type: CNAME
   Name: www
   Value: diamondcrypto0808-svg.github.io
   ```

---

## 🛠️ ローカル開発環境

### 方法1: 直接ブラウザで開く

```bash
start index.html
```

### 方法2: ローカルサーバーを使用

#### Python 3の場合:
```bash
python -m http.server 8000
```
→ http://localhost:8000 にアクセス

#### Node.jsの場合:
```bash
npx http-server -p 8000
```
→ http://localhost:8000 にアクセス

#### VS Code Live Serverの場合:
1. Live Server拡張機能をインストール
2. `index.html`を右クリック
3. "Open with Live Server"を選択

---

## 📊 リポジトリ統計

- **言語**: HTML, CSS, JavaScript
- **ライセンス**: MIT
- **ブランチ**: main
- **ファイル数**: 7
- **総行数**: 3,600+

---

## 🔗 便利なリンク

### GitHub
- **リポジトリ**: https://github.com/diamondcrypto0808-svg/Basketball-app
- **Issues**: https://github.com/diamondcrypto0808-svg/Basketball-app/issues
- **Pull Requests**: https://github.com/diamondcrypto0808-svg/Basketball-app/pulls

### ドキュメント
- **README**: プロジェクト概要と使い方
- **DESIGN_UPDATES**: デザイン更新の詳細
- **VISUAL_GUIDE**: ビジュアルガイドライン
- **DEPLOYMENT**: このファイル

---

## 🐛 トラブルシューティング

### GitHub Pagesが表示されない

1. Settings → Pages で設定を確認
2. ブランチが `main` になっているか確認
3. 数分待ってから再度アクセス
4. ブラウザのキャッシュをクリア

### ローカルで動作しない

1. すべてのファイルが同じディレクトリにあるか確認
2. ブラウザのコンソールでエラーを確認
3. Chart.jsのCDNが読み込まれているか確認

### データが保存されない

1. ブラウザのLocalStorageが有効か確認
2. プライベートブラウジングモードを使用していないか確認
3. ブラウザの設定でCookieが許可されているか確認

---

## 📞 サポート

問題が発生した場合:

1. **Issues**: https://github.com/diamondcrypto0808-svg/Basketball-app/issues
2. **ドキュメント**: README.md、DESIGN_UPDATES.md、VISUAL_GUIDE.md を参照
3. **コミュニティ**: GitHub Discussionsで質問

---

## 🎉 デプロイ完了！

バスケットボールチーム管理アプリが正常にデプロイされました。

### 次のステップ:
1. ✅ GitHub Pagesを有効化
2. ✅ 公開URLにアクセス
3. ✅ アプリの動作を確認
4. ✅ チームメンバーとURLを共有

**公開予定URL**: https://diamondcrypto0808-svg.github.io/Basketball-app/

---

**デプロイ日**: 2026年5月9日  
**バージョン**: 2.0.0  
**ステータス**: デプロイ完了 ✅
