import { useState } from "react";

function NoticeEditPage() {
  const [title, setTitle] = useState("");
  return (
    <>
      <h1>お知らせ編集</h1>
      <label>
        タイトル
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
    </>
  );
}

export default NoticeEditPage;
