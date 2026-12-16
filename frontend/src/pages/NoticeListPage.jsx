import { useEffect, useState } from "react";
import { Link } from "react-router";

function NoticeListPage() {
  const [notices, setNotices] = useState([]);
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetch("/api/notices")
      .then((response) => response.json())
      .then((data) => setNotices(data));
  }, []);
  const handleDelete = async (id) => {
    const response = await fetch(`/api/notices/${id}`, {
      method: "DELETE",
    });
    if (response.status === 200) {
      setNotices(notices.filter((notice) => notice.noticeId !== id));
    }
  };
  return (
    <>
      <h1>お知らせ一覧</h1>
      {role === "ADMIN" && <Link to="/new">お知らせ投稿</Link>}{" "}
      {notices.map((notice) => (
        <div key={notice.noticeId}>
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
