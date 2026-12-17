# お知らせ掲示板（notice-board）

回覧板や口頭の連絡で起こる「遅い・なくす・聞き逃す」を減らす、コミュニティ向けのお知らせ掲示板です。

## 概要

管理者がお知らせを投稿・編集・削除し、利用者はログインして一覧で確認できるWebアプリです。

## 開発した背景

私はお知らせを受け取る側で、困ったことがありました。

- 回覧板や紙のお知らせは、届くまでに時間がかかる
- 紙のお知らせは、なくしてしまうことがある
- 口頭の連絡は、聞き逃しや間違いが起こる
- どれが最新のお知らせか、わからなくなる

お知らせを一か所にまとめ、いつでも確認できるようにしたいと考えて作りました。

## デモ画像

### ログイン画面

ログインIDとパスワードでログインします。

![ログイン画面](docs/images/login.png)

### 一覧画面

お知らせを確認します。管理者には、投稿・編集・削除の操作が表示されます。

![一覧画面](docs/images/list.png)

### 投稿画面（管理者のみ）

新しいお知らせを投稿します。

![投稿画面](docs/images/create.png)

### 編集画面（管理者のみ）

投稿したお知らせを修正します。

![編集画面](docs/images/edit.png)

## 工夫した点

- 投稿・編集・削除は、管理者だけができるようにしました。
- 画面でボタンを隠すだけでなく、サーバー側でも権限を確認しています。
- タイトルや本文が空（空白のみを含む）の場合は、送信せずにメッセージを表示します。

## 苦労した点と解決方法

苦労したのは、コードの細かい書き方です。書き方の決まりをまだ覚えておらず、どの部分とどの部分がつながっているのかを理解するのが難しかったです。

次の方法で進めました。

- コードを短く区切って、自分で打ち込んだ
- 意味がわからないところは、生成AIに質問して確認した
- 追加するたびに、画面を動かして確かめた

## 主な使用技術

| 分類           | 技術                                  |
| -------------- | ------------------------------------- |
| フロントエンド | JavaScript、React、React Router、Vite |
| バックエンド   | Java 21、Spring Boot、Spring Data JPA |
| データベース   | MySQL 8.4                             |
| 開発環境       | Docker、Maven、npm、Git、GitHub       |

## ER図

```mermaid
erDiagram
    users {
        int user_id PK
        varchar login_id UK
        varchar password
        varchar role
    }
    notices {
        int notice_id PK
        varchar title
        text body
        datetime created_at
    }
```

現在、2つのテーブルの間にリレーションはありません。

## ローカル環境での起動方法

### 必要なもの

- Java 21
- Node.js 26
- Docker Desktop
- Git

### 手順

1. リポジトリをcloneする

```bash
git clone https://github.com/hanafudabonchan/notice-board.git
cd notice-board
```

2. 環境変数のファイルを作り、MySQLを起動する

```bash
cp .env.example .env
docker compose up -d
```

3. 30秒ほど待ってから、テーブルとテストデータを作る

```bash
cat schema.sql seed.sql | docker exec -i notice-board-db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysql -unotice_user --default-character-set=utf8mb4 notice_board'
```

4. バックエンドを起動する

```bash
cd backend
./mvnw spring-boot:run
```

5. 別のターミナルで、notice-boardのフォルダからフロントエンドを起動する

```bash
cd frontend
npm install
npm run dev
```

6. ブラウザで http://localhost:5173/login を開く

### テスト用アカウント

- 管理者：ログインID admin01 ／ パスワード password
- 一般利用者：ログインID user01 ／ パスワード password

## 今後の課題

- パスワードをハッシュ化して保存する
- お知らせに投稿者を記録し、usersとnoticesを関連付ける
