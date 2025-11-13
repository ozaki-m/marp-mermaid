# Marp Mermaid Converter

Markdown ファイル内の Mermaid 図を自動的に画像に変換し、PPTX ファイルを生成するツールです。

## 機能

- Markdown ファイル内の Mermaid 図を自動検出
- Mermaid 図を PNG 画像に変換（全ての主要図表タイプに対応）
- 画像参照に置換してから PPTX に変換
- コマンドライン引数でファイル名を指定可能
- グローバルコマンドとして利用可能
- 図表タイプ別の最適化（レイアウト、タイムアウト、余白調整）

## システム要件

- **Node.js**: 14.0.0 以上
- **npm**: 6.0.0 以上
- **Chrome/Chromium**: Puppeteer が自動インストール
- **LibreOffice**: PPTX 変換に必要（手動インストールが必要な場合あり）

## インストール

### 方法 1: プロジェクト内で使用

```bash
# 依存関係をインストール
npm install

# 必要なグローバルパッケージをインストール
npm install -g @marp-team/marp-cli
npm install -g puppeteer
```

### 方法 2: グローバルコマンドとして使用（推奨）

```bash
# 必要なグローバルパッケージをインストール
npm install -g @marp-team/marp-cli
npm install -g puppeteer

# スクリプトファイルをコピー（管理者権限が必要）
sudo cp marp-mermaid.js /usr/local/bin/marp-mermaid
sudo chmod +x /usr/local/bin/marp-mermaid
```

## 使用方法

### 基本的な使用方法

```bash
# 任意のMarkdownファイルを指定
node marp-mermaid.js <markdown-file>

# 例
node marp-mermaid.js javascript-training.md
node marp-mermaid.js github-actions-training.md
```

### グローバルコマンドとして使用

```bash
# ヘルプ表示
marp-mermaid

# ファイル変換
marp-mermaid presentation.md
marp-mermaid slides.md
marp-mermaid gantt-sample.md

# 出力: presentation.pptx, slides.pptx, gantt-sample.pptx
```

### 対応する Mermaid 図の種類

- **フローチャート**: `graph TD`, `flowchart TD`, `graph LR`
  - 縦方向・横方向レイアウト対応
  - 最適化されたサイズ設定（500×300px 最小）
- **シーケンス図**: `sequenceDiagram`
  - 横長レイアウト最適化（800×400px 最小）
  - アクター間の適切な余白設定
  - 長いタイムアウト設定（25 秒）
- **ER 図**: `erDiagram`
  - エンティティ関係図の最適化（600×400px 最小）
  - 適切なエンティティサイズとパディング
  - 中程度のタイムアウト設定（20 秒）
- **ガントチャート**: `gantt`
  - 横長レイアウト専用最適化（1000×400px 最小）
  - 長いタイムアウト設定（30 秒）
  - 大きな余白設定
- **タイムライン**: `timeline`
  - ガントチャートと同様の最適化
- **状態図**: `stateDiagram-v2`, `stateDiagram`
  - システムの状態遷移を表現（600×400px 最小）
  - 中程度のタイムアウト設定（20 秒）
- **クラス図**: `classDiagram`
  - オブジェクト指向設計のクラス関係図（700×500px 最小）
  - 長いタイムアウト設定（25 秒）
  - 大きな余白設定
- **円グラフ**: `pie`
  - データの構成比を視覚化（500×500px 最小）
  - 正方形レイアウト最適化
- **Git グラフ**: `gitGraph`, `gitgraph`
  - ブランチとマージの履歴を可視化（800×400px 最小）
  - 横長レイアウト最適化
  - 長いタイムアウト設定（25 秒）
  - 新旧両方の記法に対応
- **ユーザージャーニー図**: `journey`
  - ユーザー体験の流れと感情を表現（900×400px 最小）
  - 横長レイアウト最適化
  - 長いタイムアウト設定（25 秒）
- **その他**: Mermaid でサポートされているすべての図

### 図表の例

#### ガントチャートの例

````markdown
```mermaid
gantt
    title プロジェクト開発スケジュール
    dateFormat  YYYY-MM-DD
    section 設計フェーズ
    要件定義           :done,    des1, 2024-01-01, 2024-01-15
    基本設計           :done,    des2, 2024-01-16, 2024-01-30
    詳細設計           :active,  des3, 2024-01-31, 2024-02-15
    section 開発フェーズ
    フロントエンド開発  :         dev1, 2024-02-16, 2024-03-15
    バックエンド開発    :         dev2, 2024-02-16, 2024-03-20
```
````

#### シーケンス図の例

````markdown
```mermaid
sequenceDiagram
    participant U as ユーザー
    participant A as アプリケーション
    participant D as データベース

    U->>A: ログイン要求
    A->>D: ユーザー情報照会
    D-->>A: ユーザー情報返却
    A-->>U: ログイン結果

    Note over U,D: 認証フロー完了
```
````

#### ER 図の例

````markdown
```mermaid
erDiagram
    USER {
        int id PK
        string name
        string email
        datetime created_at
    }
    ORDER {
        int id PK
        int user_id FK
        decimal total
        datetime order_date
    }
    PRODUCT {
        int id PK
        string name
        decimal price
        int stock
    }

    USER ||--o{ ORDER : places
    ORDER }o--o{ PRODUCT : contains
```
````

#### フローチャートの例

````markdown
```mermaid
flowchart TD
    A[開始] --> B{条件判定}
    B -->|Yes| C[処理A]
    B -->|No| D[処理B]
    C --> E[終了]
    D --> E
```
````

#### 状態図の例

````markdown
```mermaid
stateDiagram-v2
    [*] --> ログイン画面
    ログイン画面 --> 認証中: ログイン試行
    認証中 --> ログイン成功: 認証OK
    認証中 --> ログイン失敗: 認証NG
    ログイン失敗 --> ログイン画面: 再試行
    ログイン成功 --> メインメニュー: 画面遷移
    メインメニュー --> [*]: ログアウト
```
````

#### クラス図の例

````markdown
```mermaid
classDiagram
    class User {
        +int id
        +string username
        +string email
        +login()
        +logout()
    }
    class Order {
        +int id
        +int userId
        +decimal totalAmount
        +calculateTotal()
    }
    User --> Order
```
````

#### 円グラフの例

````markdown
```mermaid
pie title 売上構成比
    "Webアプリ開発" : 42
    "モバイルアプリ開発" : 28
    "システム保守" : 15
    "コンサルティング" : 10
    "その他" : 5
```
````

#### Git グラフの例

````markdown
```mermaid
gitGraph
    commit id: "初期コミット"
    commit id: "基本機能実装"
    branch "feature/user-auth"
    checkout "feature/user-auth"
    commit id: "ログイン機能"
    checkout main
    merge "feature/user-auth"
    commit id: "v1.0.0 リリース"
```
````

#### ユーザージャーニー図の例

````markdown
```mermaid
journey
    title ECサイトでの購入体験
    section 商品発見
      商品検索: 5: ユーザー
      商品詳細確認: 5: ユーザー
    section 購入手続き
      カートに追加: 5: ユーザー
      決済処理: 3: ユーザー, システム
    section 購入後
      商品受取: 5: ユーザー
```
````

### npm スクリプトを使用

```bash
# 任意のMarkdownファイルを変換
npm run convert <markdown-file>

# 例
npm run convert javascript-training.md
npm run convert github-actions-training.md
npm run convert my-presentation.md
```

## 出力

- **入力ファイル**: `example.md`
- **出力ファイル**: `example.pptx`
- **画像ファイル**: `images/mermaid-diagram-*.png`

## トラブルシューティング

### LibreOffice が見つからない場合

```bash
# macOS
brew install --cask libreoffice

# Ubuntu/Debian
sudo apt-get install libreoffice

# Windows
# https://www.libreoffice.org/download/download/ からダウンロード
```

### 権限エラーの場合

```bash
# 実行権限を付与
chmod +x marp-mermaid.js
chmod +x marp-mermaid
```

### パスが通らない場合

```bash
# 環境変数PATHに追加
export PATH=$PATH:/usr/local/bin
# または
export PATH=$PATH:$(pwd)
```

### puppeteer モジュールが見つからない場合

```bash
# グローバルインストールを確認
npm list -g puppeteer

# 再インストール
npm install -g puppeteer

# スタンドアロン版を使用
node marp-mermaid.js your-file.md
```

### Mermaid 図で SyntaxError が発生する場合

特定の図表タイプでエラーが発生する場合の対処法：

**クラス図のエラー**:

```bash
# 問題のある記法（エラーの原因）
+method(arg1, arg2) ReturnType
<<interface>>

# 推奨する記法（互換性が高い）
+method()
# インターフェースはクラス名のみで表現
```

**Git グラフのエラー**:

```bash
# 新しい記法を使用（推奨）
gitGraph

# または古い記法
gitgraph
```

**一般的な対処法**:

- 複雑な構文を避け、基本的な記法を使用する
- 引数名や戻り値型の指定を削除する
- ステレオタイプ（`<<interface>>`）を削除する
- ブランチ名にスラッシュが含まれる場合は引用符で囲む

## エラーハンドリング

- ファイルが存在しない場合
- Markdown ファイルでない場合
- Mermaid 図の解析エラー
- PPTX 変換エラー
- モジュール解決エラー

## 注意事項

- 変換中に一時的な`-modified.md`ファイルが作成されますが、自動的に削除されます
- 画像は`images`ディレクトリに保存されます
- 同じファイル名の画像が存在する場合は上書きされます
- グローバルコマンドを使用する場合は、管理者権限が必要な場合があります

### Mermaid 図の互換性について

- **推奨記法**: 基本的でシンプルな記法を使用することで、すべての環境で安定動作します
- **避けるべき記法**: 複雑な型指定、ステレオタイプ、複雑な関係線記法
- **バージョン差異**: Mermaid のバージョンによってサポートされる構文が異なる場合があります
- **プレビューとの差異**: エディタのプレビューで表示されても、変換時にエラーが発生する場合があります

## 開発者向け情報

### ファイル構成

- `marp-mermaid.js` - メインの変換スクリプト（スタンドアロン版）
- `package.json` - npm 設定ファイル
- `README.md` - このファイル

### カスタマイズ

スクリプト内の以下の部分を変更することで、動作をカスタマイズできます：

- Mermaid 図のテーマ設定
- 画像の保存形式
- PPTX 変換オプション
- エラーハンドリング

## ライセンス

MIT License
