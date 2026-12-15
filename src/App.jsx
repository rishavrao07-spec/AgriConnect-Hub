import React, { useEffect, useState } from 'react';
import Login, { Dashboard } from './components/Login.jsx';
import Resources from './components/Resources.jsx';
import QuickFeatures from './components/QuickFeatures.jsx';
import { About, Services, Updates, Contact } from './components/InfoSections.jsx';
import {
  Leaf, Menu, X, ArrowRight, UserRound
} from 'lucide-react';

function Navbar({ signedIn }) {
  const [open, setOpen] = useState(false);
  const links = ['Home', 'About', 'Services', 'Resources', 'News', 'Contact'];
  return <header className="navbar">
    <a className="brand" href="#home" aria-label="AgriConnect Hub home"><span className="brand-mark"><Leaf size={30}/></span><span><b>AgriConnect</b><small>Grow Better. Live Better.</small></span></a>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>
      {links.map(link => <a key={link} href={'#'+link.toLowerCase()} onClick={() => setOpen(false)}>{link}</a>)}
      <a className="nav-cta" href={signedIn ? "#dashboard" : "#login"} onClick={() => setOpen(false)}><UserRound size={17}/> {signedIn ? "My account" : "Farmer Login"}</a>
    </nav>
  </header>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-overlay"></div>
    <div className="hero-content">
      <span className="eyebrow"><Leaf size={16}/> SMART FARMING <span>•</span> SUSTAINABLE FUTURE</span>
      <h1>Modern Agriculture<br/>for a <em>Greener Tomorrow</em></h1>
      <p>Empowering farmers with practical knowledge, innovative technology<br className="desktop"/> and smart solutions for healthier harvests.</p>
      <div className="hero-actions"><a className="btn primary" href="#services">Explore Solutions <ArrowRight size={18}/></a><a className="btn ghost" href="#about">Discover AgriConnect</a></div>
    </div>
    <div className="hero-note"><span className="dot"></span> Knowledge • Community • Growth</div>
  </section>;
}

function Join() {
  const [email,setEmail]=useState('');
  const [message,setMessage]=useState('');
  function submit(e){e.preventDefault();setMessage(`Thanks! Demo signup completed for ${email}. No email has been sent.`);setEmail('');}
  return <section className="join section" id="join"><div><span className="section-kicker">JOIN THE COMMUNITY</span><h2>Let’s grow <span>together.</span></h2><p>Try the demonstration signup for farming updates and new resources.</p></div><form onSubmit={submit}><label htmlFor="email">Email address</label><div className="join-form"><input id="email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><button className="btn primary" type="submit">Join us <ArrowRight size={17}/></button></div>{message&&<small className="success">{message}</small>}<small>Demo only. No mailing list or email delivery is connected.</small></form></section>;
}

function Footer() {
  return <footer><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Leaf/></span><span><b>AgriConnect</b><small>Grow Better. Live Better.</small></span></a><p>Connecting farmers with knowledge, practical tools<br/>and a more sustainable future.</p><div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="#resources">Resources</a><a href="#news">News</a><a href="#contact">Contact</a><a href="mailto:agroconnect@gmail.com">agroconnect@gmail.com</a><a href="tel:+918888888888">+91 8888888888</a></div></div><div className="copyright">© {new Date().getFullYear()} AgriConnect Hub. Demo website • Built for the farming community.</div></footer>;
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash || '#home');
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const update = () => setRoute(window.location.hash || '#home');
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => {
    if (route === '#login' || route === '#dashboard') {
      window.scrollTo(0, 0);
      document.title = (route === '#dashboard' && signedIn ? 'Dashboard' : 'Login') + ' | AgriConnect Hub';
    } else {
      document.title = 'AgriConnect Hub | Grow Better';
      const target = route.startsWith('#guide-') ? 'resources' : route.slice(1);
      const frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
  }, [route, signedIn]);
  function login() { setSignedIn(true); window.location.hash = 'dashboard'; }
  function logout() { setSignedIn(false); window.location.hash = 'login'; }
  const isPortal = route === '#login' || route === '#dashboard';
  return <><Navbar signedIn={signedIn}/>{isPortal ? (signedIn ? <Dashboard onLogout={logout}/> : <Login onLogin={login}/>) : <main><Hero/><div className="content-wrap"><QuickFeatures/><About/><Services/><Resources/><Updates/><Join/><Contact/></div></main>}<Footer/></>;
}