import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight, ArrowRight, ChevronDown, Menu, MoveHorizontal,
  ShieldCheck, X, Check, Phone, Mail, Building2, House, Wrench,
} from "lucide-react";

const hero = "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=88";
const roof = "https://images.unsplash.com/photo-1597047084897-51e81819a499?auto=format&fit=crop&w=1600&q=85";
const home = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85";
const crew = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85";

const nav = [["Services", "services"], ["Our work", "work"], ["The process", "process"], ["About", "about"]];
const services = [
  ["01", "Residential roofing", "Roofing systems shaped around your home, your weather, and the details that matter."],
  ["02", "Commercial roofing", "Practical roofing work for properties where dependable planning keeps business moving."],
  ["03", "Roof repair", "Clear assessment and targeted repairs for leaks, storm wear, and vulnerable roof details."],
  ["04", "Roof replacement", "A carefully managed replacement experience, from the first look to the final clean-up."],
  ["05", "Siding & patios", "Exterior improvements that bring protection and a finished, cohesive look to your property."],
  ["06", "Roof maintenance", "Ongoing care to catch small issues before they become larger decisions."],
];

function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 18); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <a className="wordmark" href="#home" onClick={(e) => { e.preventDefault(); scrollTo("home"); }} aria-label="Reliable Roofing & Sheet Metal home">
      <span className="wordmark-mark"><i /><i /></span><span>RELIABLE<em>ROOFING & SHEET METAL</em></span>
    </a>
    <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav>
    <button className="header-cta" onClick={() => scrollTo("estimate")}>Request an inspection <ArrowDownRight size={17}/></button>
    <button className="menu" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    {open && <div className="mobile-menu">{nav.map(([label, id]) => <a href={`#${id}`} onClick={() => setOpen(false)} key={id}>{label}<ArrowRight size={17}/></a>)}<button onClick={() => { setOpen(false); scrollTo("estimate"); }}>Request an inspection</button></div>}
  </header>;
}

function Hero() { return <section className="hero" id="home">
  <div className="hero-image" style={{ backgroundImage: `url(${hero})` }} />
  <div className="hero-shade"/><div className="draft-grid"/>
  <div className="hero-content">
    <p className="kicker light">Reliable Roofing & Sheet Metal LLC <span/></p>
    <h1><span>BUILT OVER</span><span>WHAT MATTERS.</span></h1>
    <p className="hero-copy">Thoughtful roofing, repair, and exterior work for homes and businesses. Built with a clear process and made to protect what is underneath.</p>
    <div className="hero-actions"><button className="button button-copper" onClick={() => scrollTo("estimate")}>Request an inspection <ArrowRight size={18}/></button><button className="text-button" onClick={() => scrollTo("work")}>See our recent work <ArrowDownRight size={18}/></button></div>
  </div>
  <div className="roofline" aria-hidden="true"><span/><span/><span/></div>
  <div className="hero-note"><span>EST.</span><strong>2005</strong><span>ROOFING / EXTERIORS</span></div>
</section>; }

function TrustStrip() { return <section className="trust-strip" aria-label="Company credentials"><p>WORK BUILT ON RELIABILITY</p><div/><span>Residential</span><span>Commercial</span><span>Repair</span><span>Replacement</span><span>Exterior</span></section>; }

function Intro() { return <section className="intro" id="about"><div><p className="kicker">Who we are</p><h2>A roof is not a surface. It is a <i>system</i> of protection.</h2></div><div className="intro-copy"><p>Reliable Roofing & Sheet Metal LLC is built around the work that protects your property. We bring a straightforward, attentive approach to roofing projects—whether that means a repair, a new roof, or a complete exterior update.</p><button className="underlined" onClick={() => scrollTo("estimate")}>Start a conversation <ArrowRight size={16}/></button></div></section>; }

function Services() { const [active, setActive] = useState(0); return <section className="services" id="services"><div className="section-head"><div><p className="kicker">Services</p><h2>Precision across<br/>every <i>layer.</i></h2></div><p>Explore the roofing and exterior work our team is equipped to deliver.</p></div><div className="service-list">{services.map(([n, title, text], i) => <button className={`service-row ${active === i ? "active" : ""}`} key={title} onClick={() => setActive(i)}><span className="service-num">{n}</span><span className="service-title">{title}</span><span className="service-detail">{text}</span><span className="service-arrow"><ArrowDownRight/></span></button>)}</div></section>; }

function Work() { return <section className="work" id="work"><div className="section-head inverse"><div><p className="kicker">Recent work</p><h2>Made to hold.<br/><i>Designed to belong.</i></h2></div><p>Every property has its own lines, conditions, and demands. Our work responds to all three.</p></div><div className="work-grid"><article className="project project-large"><img src={roof} alt="Roofing work on a residential property"/><div><span>RESIDENTIAL ROOFING</span><h3>Protection with a finished point of view.</h3></div></article><article className="project"><img src={home} alt="Residential exterior"/><div><span>EXTERIOR SYSTEMS</span><h3>Details that complete the structure.</h3></div></article><article className="project project-wide"><img src={crew} alt="Roofing crew working on site"/><div><span>COMMERCIAL ROOFING</span><h3>Work coordinated around your property.</h3></div></article></div><button className="work-link" onClick={() => scrollTo("estimate")}>Tell us about your project <ArrowRight size={18}/></button></section>; }

function BeforeAfter() { const ref = useRef(null); const [split, setSplit] = useState(52); const move = (e) => { const r = ref.current.getBoundingClientRect(); setSplit(Math.min(92, Math.max(8, ((e.touches?.[0]?.clientX ?? e.clientX) - r.left) / r.width * 100))); }; return <section className="comparison"><div><p className="kicker">A clearer path forward</p><h2>See the difference a considered exterior can make.</h2><p className="muted">The right solution begins with understanding the existing condition—not pushing a predetermined answer.</p></div><div className="compare" ref={ref} onMouseMove={(e) => e.buttons && move(e)} onTouchMove={move} onClick={move} role="slider" aria-label="Image comparison" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(split)} tabIndex="0" onKeyDown={(e) => { if(e.key === "ArrowLeft") setSplit(s => Math.max(0,s-4)); if(e.key === "ArrowRight") setSplit(s => Math.min(100,s+4)); }}><img src={roof} alt="Completed roof work"/><div className="compare-before" style={{width:`${split}%`}}><img src={crew} alt="Roofing work in progress"/><span>IN PROGRESS</span></div><div className="compare-line" style={{left:`${split}%`}}><span><MoveHorizontal size={20}/></span></div><b>COMPLETED</b></div></section>; }

function Process() { return <section className="process" id="process"><p className="kicker">How we work</p><div className="process-head"><h2>A process you can <i>see</i> coming together.</h2><p>Clear communication is a material part of good roofing work. Here is how a project moves from concern to confidence.</p></div><div className="steps">{[["01","Inspect","We begin with the property, the condition, and the questions you need answered."],["02","Recommend","You get a clear direction based on what the roof actually needs."],["03","Build","Work is organized with attention to your property and the details overhead."],["04","Review","We close with a final walkthrough so the finished work is understood."]].map(([n,t,d])=><article key={n}><span>{n}</span><div className="step-rule"/><h3>{t}</h3><p>{d}</p></article>)}</div></section>; }

function Estimate() { const [sent, setSent] = useState(false); return <section className="estimate" id="estimate"><div className="estimate-copy"><p className="kicker light">Begin with an inspection</p><h2>Your property deserves a roof <i>built to last.</i></h2><p>Tell us a little about the project. A member of the Reliable Roofing team will follow up to discuss the right next step.</p><div className="contact-details"><span><Phone size={16}/> Call our office</span><span><Mail size={16}/> Send project details</span></div></div><form onSubmit={(e)=>{e.preventDefault();setSent(true)}}>{sent ? <div className="success"><Check size={28}/><h3>Thank you.</h3><p>Your request has been noted. We’ll be in touch soon.</p></div> : <><label>What can we help with?<select required defaultValue=""><option value="" disabled>Select a service</option><option>Residential roofing</option><option>Commercial roofing</option><option>Roof repair</option><option>Roof replacement</option><option>Siding or patio</option></select></label><div className="form-pair"><label>Your name<input required placeholder="Name"/></label><label>Phone number<input required type="tel" placeholder="Phone"/></label></div><label>Email address<input required type="email" placeholder="you@example.com"/></label><label>Tell us about the property<textarea rows="3" placeholder="What are you noticing?"/></label><button className="button button-copper" type="submit">Request an inspection <ArrowRight size={18}/></button><small>This form is a request for contact, not a commitment.</small></>}</form></section>; }

function Footer(){return <footer><div className="footer-top"><a className="wordmark footer-mark" href="#home"><span className="wordmark-mark"><i/><i/></span><span>RELIABLE<em>ROOFING & SHEET METAL</em></span></a><p>Roofing and exterior work for the things you care about most.</p><a href="#estimate" className="footer-go">REQUEST AN INSPECTION <ArrowDownRight/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Reliable Roofing & Sheet Metal LLC</span><span>Residential · Commercial · Repair · Replacement</span></div></footer>}

export default function App(){return <><Header/><main><Hero/><TrustStrip/><Intro/><Services/><Work/><BeforeAfter/><Process/><Estimate/></main><Footer/><div className="mobile-action"><a href="#estimate">Request inspection <ArrowRight size={17}/></a></div></>}
