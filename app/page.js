"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight, BellRing, Check, ChevronDown, CirclePlay, Clock3,
  Fuel, Gauge, Headphones, History, LockKeyhole, MapPin, Menu,
  Navigation, Phone, Route, Satellite, ShieldCheck, Smartphone,
  Sparkles, Star, X, Zap
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Navigation, n: "01", title: "লাইভ ট্র্যাকিং", text: "গাড়ির নির্ভুল অবস্থান, গতি ও দিক দেখুন রিয়েল-টাইমে—দেশের যেকোনো জায়গা থেকে।", color: "lime" },
  { icon: LockKeyhole, n: "02", title: "ইঞ্জিন কন্ট্রোল", text: "চুরির আশঙ্কায় অ্যাপ বা SMS থেকে নিরাপদে গাড়ির ইঞ্জিন লক করুন এক ট্যাপে।", color: "orange" },
  { icon: Route, n: "03", title: "রুট হিস্ট্রি", text: "আগের যাত্রার রুট, স্টপেজ, সময় ও দূরত্ব প্লেব্যাক করে বিস্তারিত দেখুন।", color: "blue" },
  { icon: BellRing, n: "04", title: "ইনস্ট্যান্ট অ্যালার্ট", text: "ইঞ্জিন অন-অফ, ওভারস্পিড, পাওয়ার কাট ও জিও-ফেন্স অ্যালার্ট মুহূর্তেই পান।", color: "pink" },
  { icon: Gauge, n: "05", title: "স্পিড মনিটরিং", text: "সর্বোচ্চ গতি সেট করুন, চালকের আচরণ পর্যবেক্ষণ করুন এবং দুর্ঘটনার ঝুঁকি কমান।", color: "violet" },
  { icon: MapPin, n: "06", title: "জিও-ফেন্স", text: "আপনার নিরাপদ এলাকা নির্ধারণ করুন। গাড়ি সীমা পার হলেই সঙ্গে সঙ্গে জানুন।", color: "cyan" },
];

const plans = [
  { name: "Non-Voice GPS", subtitle: "ব্যক্তিগত গাড়ির জন্য", old: "৳৪,০০০", price: "৳৩,৫০০", monthly: "৳৩০০ / মাস", features: ["লাইভ GPS ট্র্যাকিং", "ইঞ্জিন লক / আনলক", "রুট ও মাইলেজ রিপোর্ট", "ইনস্ট্যান্ট অ্যালার্ট"], popular: false },
  { name: "Voice GPS", subtitle: "পূর্ণ নিরাপত্তা ও ভয়েস", old: "৳৪,৫০০", price: "৳৪,০০০", monthly: "৳৩৫০ / মাস", features: ["Non-Voice-এর সব সুবিধা", "রিমোট ভয়েস মনিটরিং", "উন্নত সিকিউরিটি অ্যালার্ট", "অগ্রাধিকার সাপোর্ট"], popular: true },
];

function Logo() {
  return <a href="#home" className="logo" aria-label="Sultan Tracker home"><span className="logo-mark"><Navigation size={20} fill="currentColor" /></span><span><b>SULTAN</b><small>TRACKER</small></span></a>;
}

function MapVisual() {
  return (
    <div className="map-card" aria-label="Live tracking dashboard preview">
      <div className="map-grid" />
      <svg className="roads" viewBox="0 0 700 520" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 410 C110 290 155 370 260 270 S420 140 720 60" />
        <path d="M20 70 C160 160 220 90 340 190 S560 360 720 315" />
        <path d="M80 530 C180 390 300 455 390 325 S505 80 585 -20" />
        <path className="route-line" d="M55 390 C155 310 195 350 270 274 S405 165 520 140" />
      </svg>
      <span className="map-label l1">MIRPUR</span><span className="map-label l2">GULSHAN</span><span className="map-label l3">TEJGAON</span>
      <div className="live-pill"><i /> LIVE NOW</div>
      <div className="car-pin"><span><Navigation size={19} fill="currentColor" /></span><i className="pulse p1" /><i className="pulse p2" /></div>
      <div className="vehicle-card">
        <div className="vehicle-head"><span className="car-icon">🚙</span><div><b>Dhaka Metro-GA 21-4587</b><small><i /> Moving now</small></div><button>•••</button></div>
        <div className="vehicle-stats"><div><small>বর্তমান গতি</small><strong>48 <em>km/h</em></strong></div><div><small>ইঞ্জিন</small><strong className="on">ON</strong></div><div><small>আজকের দূরত্ব</small><strong>38.2 <em>km</em></strong></div></div>
        <div className="location-row"><MapPin size={14} /><span>কাজী নজরুল ইসলাম এভিনিউ, ঢাকা</span><small>এখন</small></div>
      </div>
      <div className="safe-bubble"><ShieldCheck size={16} /><span><b>সবকিছু নিরাপদ</b><small>সিস্টেম স্বাভাবিক আছে</small></span></div>
      <div className="map-controls"><button>+</button><button>−</button></div>
    </div>
  );
}

export default function Home() {
  const root = useRef(null);
  const [menu, setMenu] = useState(false);
  const [faq, setFaq] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", { y: 35, opacity: 0, duration: .8, stagger: .11, ease: "power3.out" });
      gsap.from(".map-card", { x: 55, opacity: 0, scale: .96, duration: 1.1, delay: .25, ease: "power3.out" });
      gsap.to(".car-pin", { motionPath: false, y: -9, duration: 1.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.utils.toArray(".reveal").forEach((el) => gsap.from(el, {
        y: 45, opacity: 0, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true }
      }));
      gsap.utils.toArray(".feature-card").forEach((el, i) => gsap.from(el, {
        y: 40, opacity: 0, duration: .65, delay: (i % 3) * .08,
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      }));
    }, root);
    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => { document.querySelector(id)?.scrollIntoView({ behavior: "smooth" }); setMenu(false); };

  return (
    <main ref={root}>
      <div className="announcement"><span><Sparkles size={14} /> সীমিত সময়ের বিশেষ অফার</span> — GPS ডিভাইসে সর্বোচ্চ <b>৳৫০০ ছাড়!</b><button onClick={() => scrollTo("#pricing")}>অফার দেখুন <ArrowRight size={14} /></button></div>
      <nav>
        <Logo />
        <div className={`nav-links ${menu ? "open" : ""}`}>
          <a href="#home">হোম</a><a href="#features">ফিচার</a><a href="#how">কীভাবে কাজ করে</a><a href="#pricing">প্যাকেজ</a><a href="#reviews">রিভিউ</a>
          <a className="mobile-call" href="tel:01409962099"><Phone size={16} /> 01409-962099</a>
        </div>
        <div className="nav-actions"><a className="phone" href="tel:01409962099"><Phone size={17} /><span><small>হেল্পলাইন</small>01409-962099</span></a><button className="btn btn-dark" onClick={() => scrollTo("#pricing")}>এখনই অর্ডার করুন <ArrowRight size={16} /></button></div>
        <button className="menu-btn" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><span><Satellite size={15} /> BTRC অনুমোদিত</span><i /> বাংলাদেশের স্মার্ট GPS সলিউশন</div>
          <h1>আপনার গাড়ি,<br /><em>আপনার নজরে।</em><br />সবসময়।</h1>
          <p>লাইভ লোকেশন থেকে রিমোট ইঞ্জিন কন্ট্রোল—আপনার গাড়ির নিরাপত্তা ও নিয়ন্ত্রণ এখন হাতের মুঠোয়।</p>
          <div className="hero-buttons"><button className="btn btn-primary" onClick={() => scrollTo("#pricing")}>আমার গাড়ি সুরক্ষিত করুন <ArrowRight size={18} /></button><button className="watch-btn" onClick={() => scrollTo("#how")}><CirclePlay size={38} /><span><b>দেখুন কীভাবে কাজ করে</b><small>মাত্র ১ মিনিটে</small></span></button></div>
          <div className="trust-row"><div className="avatars"><span>R</span><span>A</span><span>S</span><span>+5K</span></div><div><div className="stars"><Star /><Star /><Star /><Star /><Star /><b>4.9</b></div><small>৫,০০০+ সন্তুষ্ট গাড়ির মালিক</small></div></div>
        </div>
        <div className="hero-visual"><MapVisual /></div>
      </section>

      <section className="signal-strip"><p>সুলতান ট্র্যাকারের সাথে</p><div><span><b>5K+</b><small>সুরক্ষিত গাড়ি</small></span><i /><span><b>64</b><small>জেলায় সার্ভিস</small></span><i /><span><b>99.9%</b><small>সিস্টেম আপটাইম</small></span><i /><span><b>24/7</b><small>কাস্টমার সাপোর্ট</small></span></div></section>

      <section className="features section" id="features">
        <div className="section-head reveal"><div><span className="kicker">POWERFUL FEATURES</span><h2>শুধু ট্র্যাকিং নয়,<br /><em>সম্পূর্ণ নিয়ন্ত্রণ।</em></h2></div><p>আপনার গাড়ি, পরিবার ও ব্যবসাকে নিরাপদ রাখতে প্রয়োজনীয় সব স্মার্ট ফিচার—একটি সহজ অ্যাপে।</p></div>
        <div className="feature-grid">{features.map((f) => <article className={`feature-card ${f.color}`} key={f.n}><span className="feature-num">{f.n}</span><div className="feature-icon"><f.icon /></div><h3>{f.title}</h3><p>{f.text}</p><a href="#pricing">আরও জানুন <ArrowRight size={15} /></a></article>)}</div>
      </section>

      <section className="control section" id="how">
        <div className="phone-stage reveal">
          <div className="orbit o1" /><div className="orbit o2" />
          <div className="phone-shell"><div className="notch" /><div className="app-top"><Logo /><BellRing size={18} /></div><p>শুভ সকাল, <b>রিফাত</b></p><div className="mini-map"><div className="map-grid" /><svg viewBox="0 0 300 225"><path d="M-20 190 C55 140 80 180 130 115 S225 90 320 30"/><path className="route-line" d="M20 175 C75 140 100 154 132 115 S205 94 260 60"/></svg><div className="mini-pin"><Navigation size={14} fill="currentColor" /></div></div><div className="app-vehicle"><span>🚙</span><div><b>Dhaka Metro-GA 21-4587</b><small><i /> Moving · 48 km/h</small></div></div><div className="quick-actions"><span><LockKeyhole />Engine</span><span><History />History</span><span><MapPin />Geo-fence</span></div></div>
          <div className="float-alert"><span><BellRing size={18} /></span><div><b>ইঞ্জিন চালু হয়েছে</b><small>Dhaka Metro-GA 21-4587 · এখন</small></div></div>
          <div className="float-speed"><Gauge /><span><b>48</b><small>km/h</small></span></div>
        </div>
        <div className="control-copy reveal"><span className="kicker">ONE APP. TOTAL CONTROL.</span><h2>আপনার গাড়ির কন্ট্রোল রুম, <em>আপনার পকেটে।</em></h2><p>সুলতান ট্র্যাকার অ্যাপের মাধ্যমে যেকোনো সময়, যেকোনো জায়গা থেকে গাড়ির প্রতিটি মুভমেন্ট দেখুন ও নিয়ন্ত্রণ করুন।</p><ul><li><span><Zap /></span><div><b>সেকেন্ডে লাইভ আপডেট</b><small>নির্ভুল লোকেশন ও গতি দেখুন রিয়েল-টাইমে।</small></div></li><li><span><ShieldCheck /></span><div><b>এক ট্যাপে সুরক্ষা</b><small>জরুরি সময়ে রিমোটলি ইঞ্জিন লক করুন।</small></div></li><li><span><Smartphone /></span><div><b>সব গাড়ি, এক অ্যাপে</b><small>ব্যক্তিগত গাড়ি বা পুরো ফ্লিট সহজে ম্যানেজ করুন।</small></div></li></ul><a className="text-link" href="#pricing">অ্যাপটি এক্সপ্লোর করুন <ArrowRight /></a></div>
      </section>

      <section className="pricing section" id="pricing">
        <div className="pricing-head reveal"><span className="kicker">SIMPLE PRICING</span><h2>নিরাপত্তার মূল্য <em>চিন্তার চেয়েও কম।</em></h2><p>কোনো লুকানো চার্জ নেই। আপনার প্রয়োজন অনুযায়ী সঠিক প্যাকেজটি বেছে নিন।</p></div>
        <div className="plan-grid">{plans.map((p) => <article className={`plan ${p.popular ? "popular" : ""}`} key={p.name}>{p.popular && <div className="popular-tag"><Star size={14} fill="currentColor" /> সবচেয়ে জনপ্রিয়</div>}<div className="plan-top"><div><h3>{p.name}</h3><p>{p.subtitle}</p></div><div className="device"><Satellite /></div></div><div className="price"><s>{p.old}</s><strong>{p.price}</strong><span>ডিভাইস + ইন্সটলেশন</span></div><div className="monthly"><span>মাসিক সার্ভিস চার্জ</span><b>{p.monthly}</b></div><ul>{p.features.map((x) => <li key={x}><Check />{x}</li>)}</ul><a className={`btn ${p.popular ? "btn-primary" : "btn-outline"}`} href="tel:01409962099">এই প্যাকেজটি নিন <ArrowRight size={17} /></a></article>)}</div>
        <p className="plan-note"><ShieldCheck /> প্রতিটি প্যাকেজে ১ বছরের ডিভাইস ওয়ারেন্টি ও ইনস্টলেশন সহায়তা অন্তর্ভুক্ত</p>
      </section>

      <section className="reviews section" id="reviews">
        <div className="review-card reveal"><div className="quote">“</div><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>“গাড়ি কোথায় আছে তা এখন মুহূর্তেই দেখতে পাই। সবচেয়ে ভালো লেগেছে ইঞ্জিন অফ করার ফিচার আর সুলতান টিমের দ্রুত সাপোর্ট।”</blockquote><div className="reviewer"><span>MB</span><div><b>মোঃ বাশার</b><small>ব্যক্তিগত গাড়ির মালিক, ঢাকা</small></div><i><ShieldCheck /> Verified customer</i></div></div>
      </section>

      <section className="faq section">
        <div className="faq-title reveal"><span className="kicker">COMMON QUESTIONS</span><h2>জানতে চান <em>আরও কিছু?</em></h2><p>আপনার প্রশ্নের উত্তর এখানে না থাকলে আমাদের কল করুন—আমরা ২৪/৭ পাশে আছি।</p><a href="tel:01409962099"><Phone /> 01409-962099</a></div>
        <div className="faq-list reveal">{[
          ["ইন্সটল করতে কত সময় লাগে?", "আমাদের প্রশিক্ষিত টেকনিশিয়ান সাধারণত ২০–৩০ মিনিটের মধ্যেই নির্ভুলভাবে ডিভাইস ইন্সটল করে দেন।"],
          ["ঢাকার বাইরে কি সার্ভিস পাওয়া যায়?", "হ্যাঁ, বাংলাদেশের ৬৪ জেলাতেই আমাদের সার্ভিস ও ইনস্টলেশন সহায়তা পাওয়া যায়।"],
          ["ইন্টারনেট বন্ধ থাকলে ট্র্যাকার কাজ করবে?", "ডিভাইস নিজস্ব মোবাইল নেটওয়ার্ক ব্যবহার করে। ফোনে ইন্টারনেট ফিরলেই সর্বশেষ ডেটা দেখতে পারবেন।"],
          ["এক অ্যাপে কি একাধিক গাড়ি দেখা যায়?", "অবশ্যই। একই অ্যাকাউন্ট থেকে একাধিক গাড়ি বা পুরো ফ্লিট ট্র্যাক ও ম্যানেজ করা যায়।"]
        ].map((x, i) => <div className={`faq-item ${faq === i ? "active" : ""}`} key={x[0]} onClick={() => setFaq(faq === i ? -1 : i)}><button><span>{x[0]}</span><ChevronDown /></button><div><p>{x[1]}</p></div></div>)}</div>
      </section>

      <section className="cta reveal"><div><span className="kicker">YOUR CAR DESERVES BETTER</span><h2>গাড়ির নিরাপত্তা নিয়ে<br />আর কোনো <em>ঝুঁকি নয়।</em></h2><p>আজই সুলতান ট্র্যাকার ইন্সটল করুন এবং থাকুন নিশ্চিন্ত—যেখানেই থাকুন।</p><div><a className="btn btn-light" href="tel:01409962099">এখনই অর্ডার করুন <ArrowRight /></a><a className="cta-phone" href="tel:01409962099"><Phone /><span><small>সরাসরি কল করুন</small>01409-962099</span></a></div></div><div className="cta-radar"><div className="radar r1" /><div className="radar r2" /><div className="radar r3" /><span><Navigation fill="currentColor" /></span></div></section>

      <footer><div className="footer-main"><div className="footer-brand"><Logo /><p>বাংলাদেশের বিশ্বস্ত GPS ভেহিকেল ট্র্যাকিং ও নিরাপত্তা সলিউশন। আপনার গাড়ি, সবসময় আপনার নজরে।</p><span><ShieldCheck /> BTRC অনুমোদিত প্রতিষ্ঠান</span></div><div><b>দ্রুত লিংক</b><a href="#features">ফিচারসমূহ</a><a href="#pricing">প্যাকেজ ও মূল্য</a><a href="#how">কীভাবে কাজ করে</a><a href="#reviews">কাস্টমার রিভিউ</a></div><div><b>সাপোর্ট</b><a href="#faq">সাধারণ জিজ্ঞাসা</a><a href="tel:01409962099">ইন্সটলেশন সহায়তা</a><a href="mailto:admin@forbit.tech">প্রাইভেসি পলিসি</a><a href="mailto:admin@forbit.tech">যোগাযোগ</a></div><div className="footer-contact"><b>যোগাযোগ</b><a href="tel:01409962099"><Phone /> 01409-962099</a><a href="mailto:admin@forbit.tech">admin@forbit.tech</a><p>মিরপুর-১, ঢাকা-১২১৬<br />বাংলাদেশ</p></div></div><div className="footer-bottom"><span>© 2026 Sultan Tracker. সর্বস্বত্ব সংরক্ষিত।</span><span>নিরাপদ থাকুন • নিয়ন্ত্রণে থাকুন</span></div></footer>
    </main>
  );
}
