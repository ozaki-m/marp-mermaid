---
marp: true
size: 16:9
paginate: true
theme: default
---

# ガントチャートサンプル

## プロジェクト管理ガントチャート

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
    データベース設計    :         dev3, 2024-02-01, 2024-02-28
    section テストフェーズ
    単体テスト          :         test1, 2024-03-21, 2024-04-05
    結合テスト          :         test2, 2024-04-06, 2024-04-20
    システムテスト      :         test3, 2024-04-21, 2024-05-05
    section リリース
    本番リリース        :         release, 2024-05-06, 2024-05-10
```

---

## タイムライン図

```mermaid
timeline
    title 技術の進化
    1995 : JavaScript誕生
    2009 : Node.js登場
    2013 : React.js発表
    2016 : Vue.js登場
    2017 : Next.js発表
    2020 : TypeScript普及
    2023 : AI開発ブーム
```

---

## シーケンス図

```mermaid
sequenceDiagram
    participant U as ユーザー
    participant F as フロントエンド
    participant A as API サーバー
    participant D as データベース
    participant C as キャッシュ

    U->>F: ログイン要求
    F->>A: 認証API呼び出し
    A->>C: キャッシュ確認
    C-->>A: キャッシュなし
    A->>D: ユーザー情報照会
    D-->>A: ユーザー情報返却
    A->>C: セッション保存
    A-->>F: 認証トークン返却
    F-->>U: ログイン成功

    Note over U,D: 認証フロー完了

    U->>F: データ取得要求
    F->>A: データAPI呼び出し
    A->>C: キャッシュ確認
    C-->>A: キャッシュヒット
    A-->>F: データ返却
    F-->>U: データ表示
```

---

## ER 図

```mermaid
erDiagram
    USER {
        int id PK
        string username
        string email
        string password_hash
        datetime created_at
        datetime updated_at
        boolean is_active
    }

    PROFILE {
        int id PK
        int user_id FK
        string first_name
        string last_name
        string phone
        text bio
        string avatar_url
    }

    ORDER {
        int id PK
        int user_id FK
        decimal total_amount
        string status
        datetime order_date
        datetime shipped_date
        string shipping_address
    }

    PRODUCT {
        int id PK
        string name
        text description
        decimal price
        int stock_quantity
        string category
        boolean is_active
        datetime created_at
    }

    ORDER_ITEM {
        int id PK
        int order_id FK
        int product_id FK
        int quantity
        decimal unit_price
        decimal subtotal
    }

    CATEGORY {
        int id PK
        string name
        text description
        string slug
        int parent_id FK
    }

    USER ||--|| PROFILE : has
    USER ||--o{ ORDER : places
    ORDER ||--o{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : "ordered in"
    PRODUCT }o--|| CATEGORY : "belongs to"
    CATEGORY ||--o{ CATEGORY : "has subcategory"
```

---

## フローチャート

```mermaid
flowchart TD
    A[ユーザーログイン] --> B{認証情報確認}
    B -->|有効| C[セッション作成]
    B -->|無効| D[エラーメッセージ表示]
    D --> A

    C --> E[メインダッシュボード]
    E --> F{操作選択}

    F -->|データ作成| G[新規データ入力]
    F -->|データ編集| H[既存データ選択]
    F -->|データ削除| I[削除対象選択]
    F -->|レポート生成| J[レポート設定]
    F -->|ログアウト| K[セッション終了]

    G --> L{入力値検証}
    L -->|OK| M[データベース保存]
    L -->|NG| N[エラー表示]
    N --> G
    M --> O[成功メッセージ]
    O --> E

    H --> P[データ編集画面]
    P --> Q{更新値検証}
    Q -->|OK| R[データベース更新]
    Q -->|NG| S[エラー表示]
    S --> P
    R --> T[更新完了メッセージ]
    T --> E

    I --> U{削除確認}
    U -->|はい| V[データベースから削除]
    U -->|いいえ| E
    V --> W[削除完了メッセージ]
    W --> E

    J --> X[レポート生成処理]
    X --> Y[PDF出力]
    Y --> Z[ダウンロード]
    Z --> E

    K --> AA[ログアウト完了]
    AA --> AB[ログイン画面へ]
    AB --> A
```

---

## 状態図（State Diagram v2）

```mermaid
stateDiagram-v2
    [*] --> ログイン画面
    ログイン画面 --> 認証中: ログイン試行
    認証中 --> ログイン成功: 認証OK
    認証中 --> ログイン失敗: 認証NG
    ログイン失敗 --> ログイン画面: 再試行
    ログイン成功 --> メインメニュー: 画面遷移

    メインメニュー --> データ入力: 新規作成
    メインメニュー --> データ一覧: 一覧表示
    メインメニュー --> 設定画面: 設定変更

    データ入力 --> 入力検証: 保存実行
    入力検証 --> データ保存: 検証OK
    入力検証 --> エラー表示: 検証NG
    エラー表示 --> データ入力: 修正
    データ保存 --> メインメニュー: 完了

    データ一覧 --> データ詳細: 詳細表示
    データ詳細 --> データ編集: 編集開始
    データ編集 --> データ一覧: 保存完了

    設定画面 --> メインメニュー: 設定保存
    メインメニュー --> [*]: ログアウト

    note right of 認証中
        ユーザー名とパスワードを
        サーバーで検証
    end note
```

---

## クラス図（Class Diagram）

```mermaid
classDiagram
    class User {
        +int id
        +string username
        +string email
        +string passwordHash
        +datetime createdAt
        +boolean isActive
        +login()
        +logout()
        +updateProfile()
        +changePassword()
    }

    class Profile {
        +int id
        +int userId
        +string firstName
        +string lastName
        +string phone
        +string bio
        +string avatarUrl
        +getFullName()
        +updateAvatar()
    }

    class Order {
        +int id
        +int userId
        +decimal totalAmount
        +string status
        +datetime orderDate
        +datetime shippedDate
        +string shippingAddress
        +calculateTotal()
        +updateStatus()
        +addItem()
        +removeItem()
    }

    class Product {
        +int id
        +string name
        +string description
        +decimal price
        +int stockQuantity
        +string category
        +boolean isActive
        +updateStock()
        +setPrice()
        +isInStock()
    }

    class OrderItem {
        +int id
        +int orderId
        +int productId
        +int quantity
        +decimal unitPrice
        +decimal subtotal
        +calculateSubtotal()
    }

    class PaymentService {
        +processPayment()
        +refund()
    }

    class CreditCardPayment {
        +string cardNumber
        +string expiryDate
        +string cvv
        +processPayment()
        +validateCard()
    }

    User --> Profile
    User --> Order
    Order --> OrderItem
    Product --> OrderItem
    Order --> PaymentService
    PaymentService <|-- CreditCardPayment
```

---

## 円グラフ（Pie Chart）

```mermaid
pie title 2024年 売上構成比
    "Webアプリケーション開発" : 42
    "モバイルアプリ開発" : 28
    "システム保守・運用" : 15
    "コンサルティング" : 10
    "その他" : 5
```

---

## Git グラフ

```mermaid
gitGraph
    commit id: "初期コミット"
    commit id: "基本機能実装"

    branch "feature/user-auth"
    checkout "feature/user-auth"
    commit id: "ログイン機能"
    commit id: "ユーザー登録"
    commit id: "パスワードリセット"

    checkout main
    branch "feature/product-catalog"
    checkout "feature/product-catalog"
    commit id: "商品一覧"
    commit id: "商品詳細"

    checkout main
    merge "feature/user-auth"
    commit id: "認証機能統合"

    checkout "feature/product-catalog"
    commit id: "検索機能"
    commit id: "カテゴリ機能"

    checkout main
    merge "feature/product-catalog"
    commit id: "商品機能統合"

    branch "hotfix/security-patch"
    checkout "hotfix/security-patch"
    commit id: "セキュリティ修正"

    checkout main
    merge "hotfix/security-patch"
    commit id: "v1.1.0 リリース"

    branch "feature/shopping-cart"
    checkout "feature/shopping-cart"
    commit id: "カート機能"
    commit id: "決済機能"

    checkout main
    commit id: "パフォーマンス改善"
    merge "feature/shopping-cart"
    commit id: "v2.0.0 リリース"
```

---

## ユーザージャーニー図（User Journey）

```mermaid
journey
    title ECサイトでの購入体験
    section 商品発見
      商品検索: 5: ユーザー
      商品一覧閲覧: 4: ユーザー
      商品詳細確認: 5: ユーザー
      レビュー確認: 3: ユーザー
    section 購入検討
      価格比較: 2: ユーザー
      在庫確認: 4: ユーザー
      配送オプション確認: 3: ユーザー
      カートに追加: 5: ユーザー
    section 購入手続き
      会員登録/ログイン: 2: ユーザー
      配送先入力: 3: ユーザー
      支払い方法選択: 4: ユーザー
      注文確認: 4: ユーザー
      決済処理: 3: ユーザー, システム
    section 購入後
      注文確認メール: 5: システム
      配送状況確認: 4: ユーザー, システム
      商品受取: 5: ユーザー
      レビュー投稿: 3: ユーザー
      リピート購入: 4: ユーザー
```

---

## 完了

これでガントチャート、タイムライン、シーケンス図、ER 図、フローチャート、状態図、クラス図、円グラフ、Git グラフ、ユーザージャーニー図がすべて画像化されます！

---

各図表の特徴：

- **ガントチャート**: プロジェクト管理スケジュール（横長レイアウト）
- **タイムライン**: 技術の進化履歴
- **シーケンス図**: システム間の処理フロー（横長レイアウト）
- **ER 図**: データベース設計（エンティティ関係図）
- **フローチャート**: アプリケーションの処理フロー（縦長レイアウト）
- **状態図**: システムの状態遷移（State Diagram v2 対応）
- **クラス図**: オブジェクト指向設計のクラス関係図
- **円グラフ**: データの構成比を視覚化
- **Git グラフ**: ブランチとマージの履歴を可視化
- **ユーザージャーニー図**: ユーザー体験の流れと感情を表現
<!-- - **アーキテクチャー図**: AWS やクラウドサービスの構成図（横長レイアウト） -->
