import React, { use, useState } from "react";
import "./App.css";

function AuthForm() {
  const [isLogin, setLogin] = useState(false);

  return (
    <div className="container">
      <div className="form-container">
        <div className="form-toggle">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setLogin(false)}
          >
            Sign Up
          </button>
        </div>
        {isLogin ? (
          <>
            <div className="form">
              <h2>Login Form</h2>
              <input type="email" placeholder="Enter Email" />
              <input type="password" placeholder="Enter Password" />
              <a href="#">Forgot Password?</a>
              <button>Login</button>
              <p>
                Not a Member?
                <a href="#" onClick={() => setLogin(false)}>
                  Sign Up
                </a>
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="form">
              <h2>Sign Form</h2>
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <input type="password" placeholder="confirm Password" />
              <button>Sign Up</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AuthForm;
