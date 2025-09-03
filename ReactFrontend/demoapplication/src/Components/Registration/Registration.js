import React from 'react';

function Registration() {
  return (
    <div>
      <h2>Register</h2>
      <form>
        <div>
          <label>Username:</label><br />
          <input type="text" name="username" />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label>Email:</label><br />
          <input type="email" name="email" />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label>Password:</label><br />
          <input type="password" name="password" />
        </div>
        </form>
    
    </div> 
  );
}

export default Registration;
