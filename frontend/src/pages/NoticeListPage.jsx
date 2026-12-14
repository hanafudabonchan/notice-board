import { useEffect, useState } from "react";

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
