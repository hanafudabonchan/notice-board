import { useState } from "react";
import { Link } from "react-router";

function NoticeCreatePage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  return (
    <>
      <h1>お知らせ投稿</h1>
      <label>
        タイトル
        <br />
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        本文
        <br />
        <textarea value={body} onChange={(e) => setBody(e.target.value)} />
      </label>
      <div>
        <button type="button">投稿</button>
      </div>
      <Link to="/list">一覧に戻る</Link>
    </>
  );
}

export default NoticeCreatePage;
