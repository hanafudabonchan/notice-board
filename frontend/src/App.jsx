import { Routes, Route } from "react-router";
import LoginPage from "./pages/LoginPage.jsx";
import NoticeListPage from "./pages/NoticeListPage.jsx";
import NoticeCreatePage from "./pages/NoticeCreatePage.jsx";
import NoticeEditPage from "./pages/NoticeEditPage.jsx";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/list" element={<NoticeListPage />} />
      <Route path="/new" element={<NoticeCreatePage />} />
      <Route path="/edit/:id" element={<NoticeEditPage />} />
    </Routes>
  );
}
export default App;
