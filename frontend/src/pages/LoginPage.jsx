import { useState } from "react";

function LoginPage() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = () => {
    console.log(loginId, password);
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
      <div>
        <button type="button" onClick={handleLogin}>
          ログイン
        </button>
      </div>
    </>
  );
}

export default LoginPage;
