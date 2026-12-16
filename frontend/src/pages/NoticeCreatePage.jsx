import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

function NoticeCreatePage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    if (role !== "ADMIN") {
      navigate("/list");
    }
  }, [role, navigate]);
  const handleSubmit = async () => {
    const response = await fetch("/api/notices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });
    if (response.status === 201) {
      navigate("/list");
    }
  };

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
        <button type="button" onClick={handleSubmit}>
          投稿
        </button>
      </div>
      <Link to="/list">一覧に戻る</Link>
    </>
  );
}

export default NoticeCreatePage;
