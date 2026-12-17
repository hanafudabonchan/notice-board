import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

function NoticeListPage() {
  const [notices, setNotices] = useState([]);
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/notices").then(async (response) => {
      if (response.status === 401) {
        navigate("/login");
        return;
      }
      const data = await response.json();
      setNotices(data);
    });
  }, [navigate]);
  const handleDelete = async (id) => {
    const response = await fetch(`/api/notices/${id}`, {
      method: "DELETE",
    });
    if (response.status === 200) {
      setNotices(notices.filter((notice) => notice.noticeId !== id));
    }
  };

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    localStorage.removeItem("role");
    navigate("/login");
  };
  return (
    <>
      <h1>お知らせ一覧</h1>
      <button type="button" onClick={handleLogout}>
        ログアウト
      </button>
      {role === "ADMIN" && <Link to="/new">お知らせ投稿</Link>}{" "}
      {notices.map((notice) => (
        <div key={notice.noticeId} className="notice">
          <h2>{notice.title}</h2>
          <p>{notice.body}</p>
          <p>投稿日：{notice.createdAt.slice(0, 10)}</p>
          {role === "ADMIN" && (
            <>
              <Link to={`/edit/${notice.noticeId}`}>編集</Link>
              <button
                type="button"
                onClick={() => handleDelete(notice.noticeId)}
              >
                削除
              </button>
            </>
          )}
        </div>
      ))}
    </>
  );
}
export default NoticeListPage;
