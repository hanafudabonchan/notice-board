import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

function NoticeEditPage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetch(`/api/notices/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setTitle(data.title);
        setBody(data.body);
      });
  }, [id]);

  useEffect(() => {
    if (role !== "ADMIN") {
      navigate("/list");
    }
  }, [role, navigate]);

  const handleUpdate = async () => {
    if (title.trim() === "" || body.trim() === "") {
      setMessage("タイトルと本文を入力してください");
      return;
    }
    const response = await fetch(`/api/notices/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });
    if (response.status === 200) {
      navigate("/list");
    }
  };
  return (
    <>
      <h1>お知らせ編集</h1>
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
      {message && <p role="alert">{message}</p>}
      <div>
        <button type="button" onClick={handleUpdate}>
          更新
        </button>
      </div>
      <Link to="/list">一覧に戻る</Link>
    </>
  );
}

export default NoticeEditPage;
