import React from 'react';

function Login() {
  return (
    <div>
      <h2>Login</h2>
      <form>
        <div>
          <label>Username:</label><br />
          <input type="text" name="username" />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label>Password:</label><br />
          <input type="password" name="password" />
        </div>

        <button type="submit" style={{ marginTop: '10px' }}>Login</button>
      </form>
    </div>
  );
}

export default Login;
