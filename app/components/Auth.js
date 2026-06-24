'use client';

import { useState } from 'react';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const name = email ? email.split('@')[0] : 'User';
    onLogin(name);
  };

  return (
    <div className="auth-container">
      <h1>🔐 Welcome · <span className="elaf">ELAF</span></h1>
      <p>👋 Welcome to CyberHub · ELAF. Please login or sign up to continue.</p>
      <div className="auth-tabs">
        <button 
          className={isLogin ? 'active' : ''} 
          onClick={() => setIsLogin(true)}
        >
          Login
        </button>
        <button 
          className={!isLogin ? 'active' : ''} 
          onClick={() => setIsLogin(false)}
        >
          Sign Up
        </button>
      </div>
      <form onSubmit={handleSubmit} className="auth-form">
        {!isLogin && (
          <input type="text" name="name" placeholder="Full Name" required />
        )}
        <input type="email" name="email" placeholder="Email" required />
        <input type="password" name="password" placeholder="Password" required minLength="4" />
        <button type="submit">{isLogin ? 'Login' : 'Create Account'}</button>
        <p className="demo-text">Demo: any email/password works</p>
      </form>
    </div>
  );
}
