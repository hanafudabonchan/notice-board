import { useState } from "react";
import { useNavigate } from "react-router";

function LoginPage() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const handleLogin = async () => {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ loginId, password }),
    });
    if (response.status === 200) {
      const data = await response.json();
      localStorage.setItem("role", data.role);
      navigate("/list");
    }
    if (response.status === 401) {
      setErrorMessage("ログインIDまたはパスワードが違います ");
    }
  };
  return (
    <>
      <h1>ログイン</h1>
      <label>
        ログインID
        <br />
        <input value={loginId} onChange={(e) => setLoginId(e.target.value)} />
      </label>
      <label>
        パスワード
        <br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <p>{errorMessage}</p>
      <div>
        <button type="button" onClick={handleLogin}>
          ログイン
        </button>
      </div>
    </>
  );
}

export default LoginPage;
