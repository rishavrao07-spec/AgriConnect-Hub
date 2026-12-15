import React, { useState } from 'react';
import { Leaf, Mail, LockKeyhole, Eye, EyeOff, ArrowRight, ArrowLeft, Sprout, LogOut } from 'lucide-react';

export const DEMO_EMAIL = 'farmer@example.com';
const DEMO_PASSWORD = 'Agri1234';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  function handleSubmit(event) {
    event.preventDefault();
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setError('Email or password is incorrect. Try the demo credentials below.');
      return;
    }
    onLogin();
  }
  return <main className="auth-layout">
    <aside className="auth-visual"><div><span className="eyebrow"><Leaf size={17}/> AGRICONNECT HUB</span><h1>Grow better.<br/>Together.</h1><p>Discover farming knowledge, practical resources and a greener future.</p></div></aside>
    <section className="auth-panel" aria-labelledby="login-heading">
      <div className="auth-card">
        <a className="auth-back" href="#home"><ArrowLeft size={17}/> Back to home</a>
        <div className="auth-logo"><Sprout size={30}/></div>
        <span className="section-kicker">FARMER PORTAL</span>
        <h2 id="login-heading">Welcome back</h2>
        <p>Sign in to your AgriConnect account.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="login-email">Email address</label>
          <div className="auth-input"><Mail size={19} aria-hidden="true"/><input id="login-email" name="email" type="email" autoComplete="username" required placeholder="Enter your email" value={email} onChange={e=>{setEmail(e.target.value);setError('');}}/></div>
          <label htmlFor="login-password">Password</label>
          <div className="auth-input"><LockKeyhole size={19} aria-hidden="true"/><input id="login-password" name="password" type={visible?'text':'password'} autoComplete="current-password" required minLength={8} placeholder="Enter your password" value={password} onChange={e=>{setPassword(e.target.value);setError('');}}/><button className="password-toggle" type="button" aria-label={visible?'Hide password':'Show password'} onClick={()=>setVisible(v=>!v)}>{visible?<EyeOff size={19}/>:<Eye size={19}/>}</button></div>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="btn primary auth-submit" type="submit">Sign in <ArrowRight size={19}/></button>
        </form>
        <div className="demo-notice"><strong>Try the demo account</strong><p>Email: {DEMO_EMAIL}<br/>Password: {DEMO_PASSWORD}</p><button type="button" className="demo-fill" onClick={()=>{setEmail(DEMO_EMAIL);setPassword(DEMO_PASSWORD);setError('');}}>Fill demo credentials</button><small>Frontend demonstration only. Do not enter real credentials.</small></div>
      </div>
    </section>
  </main>;
}

export function Dashboard({ onLogout }) {
  return <main className="dashboard-page"><section className="dashboard-card"><div className="auth-logo"><Sprout size={32}/></div><span className="section-kicker">FARMER DASHBOARD</span><h1>Welcome, Farmer!</h1><p>You are signed in to the demo account: <strong>{DEMO_EMAIL}</strong>.</p><p>Explore the resources and services available on AgriConnect Hub.</p><div className="dashboard-actions"><a className="btn primary" href="#resources">Farming resources <ArrowRight size={18}/></a><a className="btn dashboard-secondary" href="#services">Explore services</a><button className="btn dashboard-secondary" onClick={onLogout}><LogOut size={18}/> Logout</button></div><small>This is a demonstration dashboard, not a secure authenticated area.</small></section></main>;
}
