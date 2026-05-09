# 🎨 ビジュアルガイド - バスケ管理アプリ

## 配色ガイド

### プライマリカラー
```
メインカラー:    #ee5a6f (コーラルレッド)
アクセント:      #f29263 (ピーチオレンジ)
グラデーション:  linear-gradient(135deg, #ee5a6f 0%, #f29263 100%)
```

### 背景カラー
```
デバイス背景1:   #ff6b6b (ブライトレッド)
デバイス背景2:   #feca57 (サニーイエロー)
デバイス背景3:   #48dbfb (スカイブルー)

アプリ背景1:     #fef9f3 (クリーム)
アプリ背景2:     #fef5e7 (ライトピーチ)
```

### テキストカラー
```
見出し:          #2c3e50 (ダークグレー)
本文:            #495057 (ミディアムグレー)
補助テキスト:    #6c757d (ライトグレー)
```

### ステータスカラー
```
成功/勝利:       #2e7d32 → #c8e6c9 (グリーン系)
警告/予定:       #1976d2 → #bbdefb (ブルー系)
エラー/敗北:     #c62828 → #ffcdd2 (レッド系)
```

---

## タイポグラフィ

### フォントファミリー
```css
font-family: 'Noto Sans JP', sans-serif;
```

### フォントサイズ
```
特大見出し:      26px (font-weight: 800)
大見出し:        22-24px (font-weight: 700-800)
中見出し:        18px (font-weight: 800)
小見出し:        15-16px (font-weight: 800)
本文:            14px (font-weight: 400-600)
補助テキスト:    12-13px (font-weight: 500-600)
ラベル:          10-11px (font-weight: 700)
```

### レタースペーシング
```
見出し:          0.5-1px
ボタン:          0.5px
ラベル:          0.3-0.5px
大文字:          1px
```

---

## スペーシング

### パディング
```
カード内部:      18-25px
ボタン:          12-14px (上下) × 24px (左右)
フォーム要素:    12-14px
モーダル:        24px
```

### マージン
```
セクション間:    20-25px
要素間:          10-15px
小要素間:        5-8px
```

### ギャップ
```
グリッド:        10-12px
フレックス:      10-15px
```

---

## 角丸（Border Radius）

```
モバイルデバイス:  40px
モーダル:          24px
大カード:          16-20px
中カード:          14-16px
小カード:          12px
ボタン:            25px (pill型)
タブ:              12-15px
バッジ:            15px
円形:              50%
```

---

## シャドウ

### カードシャドウ
```css
通常:    0 4px 12px rgba(0, 0, 0, 0.08)
ホバー:  0 8px 25px rgba(238, 90, 111, 0.2)
```

### ボタンシャドウ
```css
通常:    0 6px 15px rgba(238, 90, 111, 0.35)
ホバー:  0 8px 25px rgba(238, 90, 111, 0.45)
```

### デバイスシャドウ
```css
0 30px 90px rgba(0, 0, 0, 0.25),
0 0 0 1px rgba(255, 255, 255, 0.1),
inset 0 0 0 1px rgba(0, 0, 0, 0.05)
```

---

## アニメーション

### トランジション
```css
標準:    all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
高速:    all 0.2s ease
低速:    all 0.5s ease
```

### トランスフォーム

#### ホバー効果
```css
上昇:           translateY(-3px to -8px)
スケール:       scale(1.02 to 1.15)
回転:           rotate(5deg to 10deg)
横移動:         translateX(5px to 8px)
```

#### アクティブ効果
```css
押下:           translateY(-1px) scale(0.95-1.02)
```

### キーフレーム

#### フェードイン
```css
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
```

#### デバイス浮遊
```css
@keyframes floatDevice {
    0%, 100% { transform: translateY(0px) rotateY(0deg); }
    50% { transform: translateY(-10px) rotateY(2deg); }
}
```

#### 背景シフト
```css
@keyframes backgroundShift {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
}
```

---

## コンポーネントスタイル

### ボタン

#### プライマリボタン
```css
background: linear-gradient(135deg, #ee5a6f 0%, #f29263 100%);
padding: 12px 24px;
border-radius: 25px;
font-weight: 700;
letter-spacing: 0.5px;
box-shadow: 0 6px 15px rgba(238, 90, 111, 0.35);
```

#### セカンダリボタン
```css
background: #f8f9fa;
border: 2px solid #e9ecef;
padding: 12px 24px;
border-radius: 25px;
font-weight: 700;
```

### カード

#### 標準カード
```css
background: white;
padding: 18-20px;
border-radius: 16px;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
border-left: 4px solid #ee5a6f;
```

#### 統計カード
```css
background: white;
padding: 15px;
border-radius: 16px;
border: 2px solid #fff;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
```

### フォーム要素

#### インプット
```css
padding: 14px 18px;
border: 2px solid #e9ecef;
border-radius: 15px;
font-size: 14px;

/* フォーカス時 */
border-color: #ee5a6f;
box-shadow: 0 0 0 4px rgba(238, 90, 111, 0.1);
```

### ナビゲーション

#### ボトムナビ
```css
background: white;
border-top: 2px solid #fef9f3;
padding: 10px 0 8px;
box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
```

#### アクティブインジケーター
```css
width: 40px;
height: 3px;
background: linear-gradient(90deg, #ee5a6f 0%, #f29263 100%);
border-radius: 0 0 3px 3px;
```

---

## アイコンスタイル

### SVGアイコン
```css
width: 22-32px;
height: 22-32px;
stroke: currentColor;
stroke-width: 2px;
fill: none;
```

### アイコンアニメーション
```css
/* ホバー時 */
transform: scale(1.1) rotate(5deg);
filter: drop-shadow(0 2px 4px rgba(238, 90, 111, 0.2));
```

---

## グラデーション効果

### テキストグラデーション
```css
background: linear-gradient(135deg, #ee5a6f 0%, #f29263 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

### ボーダーグラデーション
```css
background: linear-gradient(180deg, #ee5a6f 0%, #f29263 100%);
width: 4-5px;
height: 100%;
```

### 背景グラデーション
```css
/* 2色 */
linear-gradient(135deg, #ee5a6f 0%, #f29263 100%)

/* 3色 */
linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #48dbfb 100%)

/* 放射状 */
radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)
```

---

## レスポンシブブレークポイント

```css
/* モバイル（デフォルト） */
width: 375px;
height: 812px;

/* 小型デバイス */
@media (max-width: 400px) {
    width: 100%;
    height: 100vh;
    border-radius: 0;
}
```

---

## アクセシビリティ

### タッチターゲット
```
最小サイズ:      44px × 44px
推奨サイズ:      48px × 48px
```

### コントラスト比
```
通常テキスト:    4.5:1 以上
大きいテキスト:  3:1 以上
```

### フォーカス表示
```css
outline: none;
box-shadow: 0 0 0 4px rgba(238, 90, 111, 0.1);
border-color: #ee5a6f;
```

---

## パフォーマンス最適化

### ハードウェアアクセラレーション
```css
/* 使用するプロパティ */
transform: translate3d(), scale(), rotate()
opacity: 0-1
filter: blur(), drop-shadow()
```

### 避けるべきプロパティ
```css
/* レイアウト変更 */
width, height, top, left, margin, padding

/* 代わりに transform を使用 */
transform: translateX(), translateY(), scale()
```

---

## ベストプラクティス

### 1. 一貫性
- すべてのカードに同じ角丸を使用
- 統一されたシャドウスタイル
- 同じトランジション速度

### 2. 階層構造
- 明確な視覚的優先順位
- 適切なフォントサイズの差
- コントラストの活用

### 3. フィードバック
- すべてのインタラクションに反応
- ホバー状態の明確な表示
- アクティブ状態のフィードバック

### 4. パフォーマンス
- transform と opacity を優先
- 不要なアニメーションを避ける
- 効率的なセレクター

### 5. アクセシビリティ
- 十分なコントラスト
- 適切なタッチターゲット
- キーボードナビゲーション対応

---

## 使用例

### カードコンポーネント
```html
<div class="card">
    <div class="card-header">
        <h3>タイトル</h3>
    </div>
    <div class="card-body">
        コンテンツ
    </div>
</div>
```

```css
.card {
    background: white;
    padding: 20px;
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(238, 90, 111, 0.2);
}
```

### ボタンコンポーネント
```html
<button class="primary-btn">
    保存
</button>
```

```css
.primary-btn {
    background: linear-gradient(135deg, #ee5a6f 0%, #f29263 100%);
    color: white;
    padding: 12px 24px;
    border-radius: 25px;
    font-weight: 700;
    letter-spacing: 0.5px;
    box-shadow: 0 6px 15px rgba(238, 90, 111, 0.35);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.primary-btn:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 8px 25px rgba(238, 90, 111, 0.45);
}
```

---

**このガイドを使用して、一貫性のある美しいUIを構築してください！** 🎨✨
