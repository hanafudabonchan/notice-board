import { useEffect, useState } from "react";
import { Link } from "react-router";

function NoticeListPage() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetch("/api/notices")
      .then((response) => response.json())
      .then((data) => setNotices(data));
  }, []);
  return (
    <>
      <h1>お知らせ一覧</h1>
      <Link to="/new">お知らせ投稿</Link>
      {notices.map((notice) => (
        <div key={notice.noticeId}>
          <h2>{notice.title}</h2>
          <p>{notice.body}</p>
          <p>投稿日：{notice.createdAt.slice(0, 10)}</p>
        </div>
      ))}
    </>
  );
}
export default NoticeListPage;
