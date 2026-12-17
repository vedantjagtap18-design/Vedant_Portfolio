import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import {
    ArrowUpRight,
    ArrowRight,
    BriefcaseBusiness,
    Menu,
    X,
    Mail,
    Instagram,
    Linkedin,
    Download,
    Sparkles,
    Award,
    Users,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Sun,
    Moon,
    Copy,
    Check,
} from 'lucide-react';
import './style.css';
import { poetry } from './poetryData';

const A = '/assets/';

function App() {
    const [split, setSplit] = useState(50);
    const [dragging, setDragging] = useState(false);
    const [world, setWorld] = useState('home');
    const [mobileMenu, setMobileMenu] = useState(false);
    const [exploreOpen, setExploreOpen] = useState(false);
    const [modal, setModal] = useState(null); // 'about' | 'contact' | null
    const [nightMode, setNightMode] = useState(false);
    const [copied, setCopied] = useState(false);

    const stageRef = useRef(null);
    const exploreRef = useRef(null);
    const dragState = useRef({ active: false, startX: 0, moved: false });

    const go = useCallback((w, hash) => {
        setWorld(w);
        setMobileMenu(false);
        setExploreOpen(false);
        setModal(null);
        if (w === 'home') {
            setSplit(50);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (hash) {
            setTimeout(() => {
                const el = document.querySelector(hash);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 80);
        }
    }, []);

    const updateSplitFromClientX = useCallback((clientX) => {
        const el = stageRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setSplit(Math.max(0, Math.min(100, pct)));
    }, []);

    useEffect(() => {
        const handlePointerMove = (e) => {
            if (!dragState.current.active) return;
            if (Math.abs(e.clientX - dragState.current.startX) > 3) {
                dragState.current.moved = true;
            }
            updateSplitFromClientX(e.clientX);
        };

        const handlePointerUp = () => {
            if (!dragState.current.active) return;
            dragState.current.active = false;
            setDragging(false);
        };

        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', handlePointerUp);
        window.addEventListener('pointercancel', handlePointerUp);
        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
            window.removeEventListener('pointercancel', handlePointerUp);
        };
    }, [updateSplitFromClientX]);

    useEffect(() => {
        const handleOutside = (e) => {
            if (exploreRef.current && !exploreRef.current.contains(e.target)) {
                setExploreOpen(false);
            }
        };
        const handleKey = (e) => {
            if (e.key === 'Escape') {
                setExploreOpen(false);
                setModal(null);
                setMobileMenu(false);
            }
        };
        document.addEventListener('mousedown', handleOutside);
        document.addEventListener('keydown', handleKey);
        return () => {
            document.removeEventListener('mousedown', handleOutside);
            document.removeEventListener('keydown', handleKey);
        };
    }, []);

    const startHandleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        dragState.current = { active: true, startX: e.clientX, moved: false };
        setDragging(true);
    };

    const startStageDrag = (e) => {
        // Never hijack clicks on buttons, links, navigation, or modals
        if (
            e.target.closest(
                'button, a, .hero-header, .hero-bottom, .explore-dropdown, .hero-modal'
            )
        ) {
            return;
        }
        dragState.current = { active: true, startX: e.clientX, moved: false };
        setDragging(true);
    };

    const handleKeySlider = (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setSplit((s) => Math.max(0, s - 5));
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            setSplit((s) => Math.min(100, s + 5));
        } else if (e.key === 'Home') {
            e.preventDefault();
            setSplit(50);
        }
    };

    const copyEmail = () => {
        navigator.clipboard?.writeText('vedantjagtap18@gmail.com');
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    const links =
        world === 'logic'
            ? [
                ['Overview', '#overview'],
                ['Marketing & PR', '#marketing'],
                ['Experience', '#experience'],
                ['Skills', '#skills'],
                ['Projects', '#projects'],
                ['Achievements', '#achievements'],
            ]
            : [
                ['Theatre', '#theatre'],
                ['Writing', '#writing'],
                ['Poetry', '#poetry'],
                ['About', '#about'],
            ];

    if (world === 'home') {
        const logicHidden = split <= 3;
        const artHidden = split >= 97;
        const handleVisualLeft = Math.max(2.2, Math.min(97.8, split));

        return (
            <div className={`app home ${nightMode ? 'night-mode' : ''}`}>
                <main
                    ref={stageRef}
                    className={`hero-split ${dragging ? 'is-dragging' : ''}`}
                    onPointerDown={startStageDrag}
                >
                    {/* Top Navigation Overlay */}
                    <header className="hero-header">
                        <button
                            type="button"
                            className="hero-brand"
                            onClick={() => go('home')}
                        >
                            <span className="brand-mono">VJ</span>
                            <span className="brand-sep" aria-hidden="true" />
                            <span className="brand-name">Vedant Jagtap</span>
                        </button>

                        <nav className={`hero-nav ${mobileMenu ? 'open' : ''}`}>
                            <button
                                type="button"
                                className="nav-item active"
                                onClick={() => go('home')}
                            >
                                Home
                            </button>
                            <button
                                type="button"
                                className="nav-item"
                                onClick={() => {
                                    setMobileMenu(false);
                                    setExploreOpen(false);
                                    setModal('about');
                                }}
                            >
                                About
                            </button>

                            <div className="explore-wrap" ref={exploreRef}>
                                <button
                                    type="button"
                                    className="nav-item has-caret"
                                    aria-expanded={exploreOpen}
                                    onClick={() => setExploreOpen((v) => !v)}
                                >
                                    Explore <ChevronDown size={14} />
                                </button>
                                {exploreOpen && (
                                    <div className="explore-dropdown" role="menu">
                                        <button
                                            type="button"
                                            className="dropdown-option"
                                            onClick={() => go('logic')}
                                        >
                                            <strong>The Logic</strong>
                                            <span>Business · Marketing · Technology</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="dropdown-option"
                                            onClick={() => go('art')}
                                        >
                                            <strong>The Art</strong>
                                            <span>Theatre · Poetry · Writing</span>
                                        </button>
                                    </div>
                                )}
                            </div>

                            <button
                                type="button"
                                className="nav-item"
                                onClick={() => {
                                    setMobileMenu(false);
                                    setExploreOpen(false);
                                    setModal('contact');
                                }}
                            >
                                Contact
                            </button>

                            <button
                                type="button"
                                className="theme-btn"
                                aria-label={
                                    nightMode ? 'Switch to daylight look' : 'Switch to evening look'
                                }
                                onClick={() => setNightMode((v) => !v)}
                            >
                                {nightMode ? <Moon size={18} /> : <Sun size={18} />}
                            </button>
                        </nav>

                        <div className="hero-mobile-actions">
                            <button
                                type="button"
                                className="theme-btn"
                                aria-label="Toggle theme"
                                onClick={() => setNightMode((v) => !v)}
                            >
                                {nightMode ? <Moon size={18} /> : <Sun size={18} />}
                            </button>
                            <button
                                type="button"
                                className="hero-menu-btn"
                                aria-label="Toggle menu"
                                onClick={() => setMobileMenu((v) => !v)}
                            >
                                {mobileMenu ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </header>

                    {/* Logic Side Panel (Left) */}
                    <section
                        className="hero-panel hero-logic"
                        style={{
                            clipPath: `inset(0 ${100 - split}% 0 0)`,
                            pointerEvents: logicHidden ? 'none' : 'auto',
                        }}
                        aria-hidden={logicHidden}
                    >
                        <img
                            className="hero-artwork"
                            src={A + 'hero-logic.jpg'}
                            alt="Vedant Jagtap — The Logic"
                            draggable="false"
                        />
                        <div className="hero-copy hero-copy-logic">
                            <span className="hero-kicker">THE</span>
                            <h1>Logic.</h1>
                            <p className="hero-pillars">
                                Business <span aria-hidden="true">•</span> Marketing{' '}
                                <span aria-hidden="true">•</span> Technology
                            </p>
                            <p className="hero-desc">
                                Building ideas, analysing possibilities, and creating impact.
                            </p>
                            <button
                                type="button"
                                className="explore-btn explore-logic"
                                onPointerDown={(e) => e.stopPropagation()}
                                onClick={() => go('logic')}
                            >
                                Explore Professional Side <ArrowRight size={15} />
                            </button>
                        </div>
                    </section>

                    {/* Art Side Panel (Right) */}
                    <section
                        className="hero-panel hero-art"
                        style={{
                            clipPath: `inset(0 0 0 ${split}%)`,
                            pointerEvents: artHidden ? 'none' : 'auto',
                        }}
                        aria-hidden={artHidden}
                    >
                        <img
                            className="hero-artwork"
                            src={A + 'hero-art.jpg'}
                            alt="Vedant Jagtap — The Art"
                            draggable="false"
                        />
                        <div className="hero-copy hero-copy-art">
                            <span className="hero-kicker">THE</span>
                            <h1>Art.</h1>
                            <p className="hero-pillars">
                                Theatre <span aria-hidden="true">•</span> Poetry{' '}
                                <span aria-hidden="true">•</span> Writing
                            </p>
                            <p className="hero-desc">
                                Finding stories, expressing emotions, and living through art.
                            </p>
                            <button
                                type="button"
                                className="explore-btn explore-art"
                                onPointerDown={(e) => e.stopPropagation()}
                                onClick={() => go('art')}
                            >
                                Explore Creative Side <ArrowRight size={15} />
                            </button>
                        </div>
                    </section>

                    {/* Center Vertical Divider & Drag Handle */}
                    <div
                        className="hero-divider"
                        style={{ left: `${handleVisualLeft}%` }}
                    >
                        <button
                            type="button"
                            role="slider"
                            aria-label="Drag to compare Logic and Art sides"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(split)}
                            className="divider-knob"
                            onPointerDown={startHandleDrag}
                            onDoubleClick={() => setSplit(50)}
                            onKeyDown={handleKeySlider}
                        >
                            <ChevronLeft size={14} strokeWidth={2.2} />
                            <ChevronRight size={14} strokeWidth={2.2} />
                        </button>
                    </div>

                    {/* Bottom Status & Social Bar */}
                    <footer className="hero-bottom">
                        <div className="bottom-tagline">
                            <span className="hairline short" aria-hidden="true" />
                            <span>Where logic meets creativity.</span>
                        </div>

                        <div className="bottom-drag">
                            <span className="hairline flex" aria-hidden="true" />
                            <span className="mouse-icon" aria-hidden="true">
                                <span className="mouse-wheel" />
                            </span>
                            <span>Drag to explore</span>
                            <span className="hairline flex" aria-hidden="true" />
                        </div>

                        <div className="bottom-socials">
                            <a
                                href="https://www.linkedin.com/in/vedant-jagtap-9115a630a"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={17} />
                            </a>
                            <a
                                href="https://instagram.com/vedant_.jagtap"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                            >
                                <Instagram size={17} />
                            </a>
                            <a href="mailto:vedantjagtap18@gmail.com" aria-label="Email">
                                <Mail size={17} />
                            </a>
                        </div>
                    </footer>

                    {/* Quick About / Contact Modal */}
                    {modal && (
                        <div
                            className="hero-modal-backdrop"
                            onClick={() => setModal(null)}
                        >
                            <div
                                className="hero-modal"
                                role="dialog"
                                aria-modal="true"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    className="modal-close"
                                    aria-label="Close"
                                    onClick={() => setModal(null)}
                                >
                                    <X size={18} />
                                </button>

                                {modal === 'about' ? (
                                    <>
                                        <span className="eyebrow">ONE PERSON · TWO PERSPECTIVES</span>
                                        <h2>Vedant Jagtap</h2>
                                        <p>
                                            I have always been drawn to the space between an idea and what it can become. One side of me enjoys understanding how things work — connecting people, communication and structured thinking to move a responsibility forward. The other finds its voice through theatre, writing and poetry. I enjoy asking questions, learning by doing and taking ownership of the details that turn a plan into a meaningful experience. This portfolio brings those two perspectives together: the way I think, the way I work, and the way I express what matters to me.
                                        </p>
                                        <p>
                                            I do not see Logic and Art as opposites. Both ask for observation, patience, imagination and the willingness to keep refining an idea. They are simply two ways I approach the world.
                                        </p>
                                        <div className="modal-actions">
                                            <button
                                                type="button"
                                                className="explore-btn explore-logic"
                                                onClick={() => go('logic')}
                                            >
                                                Explore Logic <ArrowRight size={14} />
                                            </button>
                                            <button
                                                type="button"
                                                className="explore-btn explore-art"
                                                onClick={() => go('art')}
                                            >
                                                Explore Art <ArrowRight size={14} />
                                            </button>
                                            <a
                                                className="modal-text-link"
                                                href={A + 'resume.pdf'}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <Download size={14} /> Resume PDF
                                            </a>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
                                        <h2>Let's make it happen.</h2>
                                        <p>
                                            Open to opportunities across business analysis,
                                            marketing, PR, and creative collaborations.
                                        </p>
                                        <div className="contact-box">
                                            <a
                                                href="mailto:vedantjagtap18@gmail.com"
                                                className="modal-email"
                                            >
                                                vedantjagtap18@gmail.com
                                                <ArrowUpRight size={15} />
                                            </a>
                                            <button
                                                type="button"
                                                className="copy-btn"
                                                onClick={copyEmail}
                                            >
                                                {copied ? <Check size={14} /> : <Copy size={14} />}
                                                {copied ? 'Copied' : 'Copy'}
                                            </button>
                                        </div>
                                        <div className="modal-actions">
                                            <a
                                                className="modal-text-link"
                                                href="https://www.linkedin.com/in/vedant-jagtap-9115a630a"
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                LinkedIn <ArrowUpRight size={14} />
                                            </a>
                                            <a
                                                className="modal-text-link"
                                                href="https://instagram.com/vedant_.jagtap"
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Instagram <ArrowUpRight size={14} />
                                            </a>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        );
    }

    return (
        <div className={`app ${world}`}>
            <header className="topbar">
                <button className="wordmark" onClick={() => go('home')}>
                    VJ<span>.</span>
                </button>
                <div className="topright">
                    <span className="availability">
                        <i /> OPEN TO OPPORTUNITIES
                    </span>
                    <button
                        className="switch"
                        onClick={() => go(world === 'logic' ? 'art' : 'logic')}
                    >
                        Switch to {world === 'logic' ? 'Art' : 'Logic'} <ArrowUpRight size={15} />
                    </button>
                    <button
                        className="menuBtn"
                        onClick={() => setMobileMenu(!mobileMenu)}
                        aria-label="Toggle navigation"
                    >
                        {mobileMenu ? <X /> : <Menu />}
                    </button>
                </div>
            </header>

            <nav className={`subnav ${mobileMenu ? 'open' : ''}`}>
                <div className="nav-label">{world === 'logic' ? 'THE LOGIC' : 'THE ART'}</div>
                {links.map(([t, h]) => (
                    <a key={t} href={h} onClick={() => setMobileMenu(false)}>
                        {t}
                    </a>
                ))}
                <a href="#contact" onClick={() => setMobileMenu(false)}>
                    Contact ↗
                </a>
            </nav>

            {world === 'logic' ? <Logic go={go} /> : <Art go={go} />}

            <footer className="site-footer">
                <span>© 2026 VEDANT JAGTAP</span>
                <span>BUILT AROUND TWO SIDES OF ONE STORY.</span>
                <div>
                    <a
                        href="https://www.linkedin.com/in/vedant-jagtap-9115a630a"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Linkedin size={16} />
                    </a>
                    <a
                        href="https://instagram.com/vedant_.jagtap"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Instagram size={16} />
                    </a>
                    <a href="mailto:vedantjagtap18@gmail.com">
                        <Mail size={16} />
                    </a>
                </div>
            </footer>
        </div>
    );
}

function Contact() {
    return (
        <section id="contact" className="contact">
            <div>
                <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
                <h2>
                    Let's make
                    <br />
                    <em>it happen.</em>
                </h2>
            </div>
            <a className="contact-link" href="mailto:vedantjagtap18@gmail.com">
                vedantjagtap18@gmail.com <ArrowUpRight />
            </a>
        </section>
    );
}

function SectionHead({ kicker, title, desc }) {
    return (
        <div className="section-head">
            <span className="eyebrow">{kicker}</span>
            <h2>{title}</h2>
            {desc && <p>{desc}</p>}
        </div>
    );
}

function Logic() {
    return (
        <main className="content logic-content">
            <section id="overview" className="world-hero">
                <div>
                    <span className="eyebrow">THE LOGIC / 01</span>
                    <h1>
                        BUILT ON
                        <br />
                        <em>CURIOSITY.</em>
                    </h1>
                    <p className="hero-sub">
                        I turn ideas into action, and responsibility into results.
                    </p>
                    <p className="body-copy">
                        Results-driven Information Technology undergraduate at I²IT Pune (CGPA 9.14)
                        combining marketing, public relations, and stakeholder communication with
                        hands-on experience in Process Mining, Business Process Analysis, SQL,
                        Python, and Power BI dashboard development. I enjoy taking ownership,
                        leading cross-functional teams, and translating complex ideas into
                        measurable business outcomes.
                    </p>
                    <div className="hero-meta-row">
                        <span>B.E. Information Technology · I²IT Pune</span>
                        <span>CGPA 9.14</span>
                        <span>Pune, Maharashtra</span>
                    </div>
                    <div className="hero-actions">
                        <a
                            className="button dark-button"
                            href={A + 'resume.pdf'}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Download size={16} /> View resume
                        </a>
                        <a
                            className="text-link"
                            href="https://www.linkedin.com/in/vedant-jagtap-9115a630a"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn <ArrowUpRight size={15} />
                        </a>
                        <a className="text-link" href="tel:+919158733678">
                            +91 9158733678
                        </a>
                    </div>
                </div>
                <div className="portrait-wrap">
                    <img src={A + 'vedant.webp'} alt="Vedant Jagtap" />
                    <span className="portrait-caption">
                        VEDANT JAGTAP / B.E. IT (CGPA 9.14) · MARKETING, PR & ANALYTICS
                    </span>
                </div>
            </section>

            <section id="marketing" className="section-block">
                <SectionHead
                    kicker="02 / WHAT I BRING"
                    title="Marketing, PR & leadership"
                    desc="Leading campus-wide communication strategies, large-scale events, and cross-functional teams."
                />
                <div className="feature-grid feature-grid-4">
                    <article className="feature-card">
                        <span>01</span>
                        <Users />
                        <h3>GDG Campus · PR & Promotions Lead</h3>
                        <p>
                            Managed public relations, communication strategy, and event execution to
                            drive student engagement initiatives across campus, including promoting
                            Know Your Domain.
                        </p>
                    </article>
                    <article className="feature-card">
                        <span>02</span>
                        <Sparkles />
                        <h3>I²IT Pune · Cultural Head</h3>
                        <p>
                            Led college-level cultural events end-to-end, managing promotions,
                            cross-functional team coordination, and stakeholder communication for
                            large-scale student engagement.
                        </p>
                    </article>
                    <article className="feature-card">
                        <span>03</span>
                        <BriefcaseBusiness />
                        <h3>ITSA · Marketing Team Member</h3>
                        <p>
                            Contributed to audience engagement, creative communication, and campaign
                            execution to amplify departmental initiatives and student participation.
                        </p>
                    </article>
                    <article className="feature-card">
                        <span>04</span>
                        <Award />
                        <h3>University Football Team · Captain</h3>
                        <p>
                            Captained the university football team in competitive tournaments,
                            fostering teamwork, clear communication, discipline, and performance
                            under pressure.
                        </p>
                    </article>
                </div>
            </section>

            <section id="experience" className="section-block muted-section">
                <SectionHead
                    kicker="03 / EXPERIENCE & EDUCATION"
                    title="Learning by doing"
                    desc="Combining hands-on process intelligence experience with a strong engineering foundation."
                />
                <div className="timeline">
                    <div className="timeline-item">
                        <span className="timeline-date">JAN — MAR 2026</span>
                        <div>
                            <h3>Business Analyst Intern · Celonis</h3>
                            <ul className="detail-list">
                                <li>
                                    Completed a rigorous 10-week virtual internship focused on
                                    Process Mining and Business Process Analysis, applying
                                    industry-standard methodologies to real-world process data.
                                </li>
                                <li>
                                    Analyzed end-to-end process data across multiple workflows to
                                    identify bottlenecks, inefficiencies, and optimization
                                    opportunities, improving process transparency.
                                </li>
                                <li>
                                    Evaluated workflow performance using Celonis process mining
                                    software and generated data-driven insights that informed
                                    operational improvement recommendations.
                                </li>
                                <li>
                                    Strengthened analytical thinking and data-driven
                                    decision-making skills through hands-on application of process
                                    intelligence techniques.
                                </li>
                            </ul>
                            <span className="tag">10-week virtual internship · Process Intelligence</span>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <span className="timeline-date">UNDERGRADUATE · B.E.</span>
                        <div>
                            <h3>
                                International Institute of Information Technology (I²IT), Pune
                            </h3>
                            <p>
                                Bachelor of Engineering (B.E.), Information Technology ·{' '}
                                <strong>CGPA: 9.14</strong>
                            </p>
                            <span className="tag">Information Technology · CGPA 9.14</span>
                        </div>
                    </div>
                </div>
            </section>

            <section id="skills" className="section-block">
                <SectionHead
                    kicker="04 / CAPABILITIES"
                    title="Technical & professional skills"
                    desc="Analytical depth paired with stakeholder-facing communication and leadership."
                />
                <div className="feature-grid">
                    <article className="feature-card skill-card">
                        <span>01</span>
                        <h3>Data Analytics</h3>
                        <div className="skill-pills">
                            {[
                                'Power BI',
                                'SQL',
                                'Python',
                                'Excel',
                                'Data Visualization',
                                'KPI Tracking',
                                'Dashboard Development',
                                'DAX',
                                'Power Query',
                            ].map((s) => (
                                <span key={s}>{s}</span>
                            ))}
                        </div>
                    </article>
                    <article className="feature-card skill-card">
                        <span>02</span>
                        <h3>Process & Business Analysis</h3>
                        <div className="skill-pills">
                            {[
                                'Process Mining',
                                'Celonis',
                                'Workflow Analysis',
                                'Process Optimization',
                                'Root Cause Analysis',
                                'Business Process Improvement',
                            ].map((s) => (
                                <span key={s}>{s}</span>
                            ))}
                        </div>
                    </article>
                    <article className="feature-card skill-card">
                        <span>03</span>
                        <h3>PR, Communication & Leadership</h3>
                        <div className="skill-pills">
                            {[
                                'Communication',
                                'Presentation',
                                'Leadership',
                                'Public Relations',
                                'Event Management',
                                'Team Coordination',
                                'Stakeholder Management',
                                'Problem Solving',
                            ].map((s) => (
                                <span key={s}>{s}</span>
                            ))}
                        </div>
                    </article>
                </div>
            </section>

            <section id="projects" className="section-block muted-section">
                <SectionHead
                    kicker="05 / SELECTED WORK"
                    title="Projects & case studies"
                    desc="Translating event logs, SQL datasets, and KPI tracking into actionable operational and revenue insights."
                />
                <article className="project-card">
                    <div className="project-index">PROJECT 01 / PROCESS MINING · CELONIS</div>
                    <div>
                        <h3>
                            Defence Logistics
                            <br />
                            <em>Process Optimization</em>
                        </h3>
                        <ul className="detail-list detail-list-dark">
                            <li>
                                Built a custom logistics event-log dataset from publicly available
                                defence logistics data and leveraged Celonis to analyze process
                                workflows across multiple operational stages.
                            </li>
                            <li>
                                Identified process bottlenecks, delays, variations, and rework
                                loops through detailed event-log analysis, applying root cause
                                analysis and process visualization techniques.
                            </li>
                            <li>
                                Recommended data-driven optimization strategies that improved
                                efficiency and resource utilization across the logistics workflow.
                            </li>
                        </ul>
                        <div className="flowline">
                            {[
                                'Request',
                                'Approval',
                                'Dispatch',
                                'Delivery',
                                'Deployment',
                                'Maintenance',
                            ].map((x, i) => (
                                <React.Fragment key={x}>
                                    <span>{x}</span>
                                    {i < 5 && <b>→</b>}
                                </React.Fragment>
                            ))}
                        </div>
                        <div className="insight-row">
                            <div>
                                <strong>~2.5 days</strong>
                                <small>Maintenance bottleneck observed</small>
                            </div>
                            <div>
                                <strong>2 loops</strong>
                                <small>Rework patterns identified</small>
                            </div>
                            <div>
                                <strong>PQL</strong>
                                <small>Throughput & root cause analysis</small>
                            </div>
                        </div>
                        <div className="tags">
                            <span>Celonis</span>
                            <span>PQL</span>
                            <span>Excel</span>
                            <span>Root Cause Analysis</span>
                            <span>Process Explorer</span>
                        </div>
                    </div>
                </article>
                <article className="project-card project-card-light">
                    <div className="project-index">PROJECT 02 / BUSINESS INTELLIGENCE · POWER BI</div>
                    <div>
                        <h3>
                            Adventure Works
                            <br />
                            <em>Sales Analysis</em>
                        </h3>
                        <ul className="detail-list">
                            <li>
                                Developed an end-to-end sales analytics solution using SQL and Excel
                                datasets, covering data extraction through dashboard delivery.
                            </li>
                            <li>
                                Performed data cleaning, transformation, and KPI analysis to
                                identify sales trends, customer behavior patterns, and revenue
                                growth opportunities.
                            </li>
                            <li>
                                Created interactive dashboards using Power BI, Power Query, and DAX
                                to enable real-time KPI monitoring and support strategic business
                                insights.
                            </li>
                        </ul>
                        <div className="insight-row insight-row-light">
                            <div>
                                <strong>SQL + Excel</strong>
                                <small>End-to-end data extraction</small>
                            </div>
                            <div>
                                <strong>Power Query</strong>
                                <small>Cleaning & transformation</small>
                            </div>
                            <div>
                                <strong>DAX</strong>
                                <small>Real-time KPI monitoring</small>
                            </div>
                        </div>
                        <div className="tags">
                            <span>Power BI</span>
                            <span>SQL</span>
                            <span>Excel</span>
                            <span>Power Query</span>
                            <span>DAX</span>
                            <span>KPI Tracking</span>
                        </div>
                    </div>
                </article>
            </section>

            <section id="achievements" className="section-block">
                <SectionHead
                    kicker="06 / RECOGNITION"
                    title="Achievements & certifications"
                    desc="Recognized across process intelligence, collegiate athletics, cultural leadership, and theatre."
                />
                <div className="achievement-grid">
                    <div className="achievement">
                        <Award />
                        <div>
                            <h3>Academic Process Mining Fundamentals</h3>
                            <p>Celonis Academy Certification · Issued 20 March 2026</p>
                            <a
                                href={A + 'celonis-certificate.webp'}
                                target="_blank"
                                rel="noreferrer"
                            >
                                View certificate <ArrowUpRight size={14} />
                            </a>
                        </div>
                    </div>
                    <div className="achievement">
                        <Award />
                        <div>
                            <h3>Special Award for Excellence in Sports & Cultural Activities</h3>
                            <p>
                                Awarded in 2026 for balanced leadership across athletics and campus
                                culture; previously honored with the Best Boy Student Award (2019).
                            </p>
                        </div>
                    </div>
                    <div className="achievement">
                        <Award />
                        <div>
                            <h3>District, Zonal & Inter-University Football</h3>
                            <p>
                                Represented Pune District & Zonal U-21 Champions (2025) and SPPU
                                Inter-University U-21 Runner-up (2025) while serving as University
                                Football Team Captain.
                            </p>
                        </div>
                    </div>
                    <div className="achievement">
                        <Award />
                        <div>
                            <h3>Theatre, Scriptwriting & Storytelling</h3>
                            <p>
                                Lead Actor at the State-Level Purushottam Karandak Theatre
                                Competition; independent actor, scriptwriter, and poet with strong
                                creative communication skills.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-strip">
                <span className="eyebrow">A NOTE ON HOW I WORK</span>
                <p>
                    I give my full effort to the responsibilities I take on. I don't give up easily,
                    and I believe ownership means looking after the details, keeping things moving
                    and delivering a meaningful outcome.
                </p>
            </section>
            <Contact />
        </main>
    );
}


function PoetryArchive() {
    const categories = [
        'All writings',
        'Love & Unspoken Feelings',
        'Life & Self-Discovery',
        'Relationships & Belonging',
        'Society, Perspectives & Spirituality',
        'Memories & Unfinished Conversations',
    ];
    const [activeCategory, setActiveCategory] = useState('All writings');
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState(null);
    const [sortNewest, setSortNewest] = useState(false);
    const [readingVersion, setReadingVersion] = useState('original');

    useEffect(() => { setReadingVersion('original'); }, [selected?.id]);

    const filtered = poetry.filter((item) => {
        const matchesCategory = activeCategory === 'All writings' || item.category === activeCategory;
        const needle = query.trim().toLocaleLowerCase();
        const matchesSearch = !needle || `${item.title} ${item.text}`.toLocaleLowerCase().includes(needle);
        return matchesCategory && matchesSearch;
    });
    const visible = sortNewest ? [...filtered].reverse() : filtered;

    useEffect(() => {
        if (!selected) return;
        const onKey = (event) => {
            if (event.key === 'Escape') setSelected(null);
        };
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [selected]);

    return (
        <section id="poetry" className="lines-archive">
            <div className="archive-grain" aria-hidden="true" />
            <div className="archive-inner">
                <header className="archive-masthead">
                    <div className="archive-overline"><span>03 / THE POETRY ARCHIVE</span><i>✳</i><span>AN OPEN COLLECTION</span></div>
                    <div className="archive-title-row">
                        <div>
                            <h2>Lines<span>from</span>heart<span className="archive-period">.</span></h2>
                            <p className="archive-subtitle">A little universe of words, kept here for whoever needs them.</p>
                        </div>
                        <div className="archive-stamp"><span>THE PERSONAL</span><b>VERSE</b><span>COLLECTION</span><i>VJ · EST. IN WORDS</i></div>
                    </div>
                    <div className="archive-rule"><span>✦</span></div>
                    <div className="archive-intro-grid">
                        <p className="archive-intro-quote">“Some feelings don't ask to be explained.<br/><em>They only ask to be felt.</em>”</p>
                        <p className="archive-intro-note">Poems, shayari, fragments and unfinished thoughts. Written in different languages, across different seasons — each one left as it first arrived.</p>
                    </div>
                </header>

                <div className="archive-toolbar">
                    <div className="archive-count"><strong>{poetry.length.toString().padStart(2, '0')}</strong><span>PIECES OF WRITING</span></div>
                    <label className="archive-search">
                        <SearchIcon />
                        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a title, a thought, a feeling…" aria-label="Search poems"/>
                        {query && <button onClick={() => setQuery('')} aria-label="Clear search">×</button>}
                    </label>
                </div>

                <div className="archive-category-wrap">
                    <div className="archive-category-label">EXPLORE BY FEELING <span>—</span></div>
                    <div className="archive-categories">
                        {categories.map((category, index) => (
                            <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>
                                {index === 0 ? 'Everything' : category}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="archive-results-head">
                    <div><span className="archive-kicker">THE COLLECTION</span><h3>{activeCategory === 'All writings' ? 'Every page has a pulse.' : activeCategory}</h3></div>
                    <button className="archive-sort" onClick={() => setSortNewest((v) => !v)}>{sortNewest ? 'Original order ↑' : 'Reverse order ↓'} <span>↕</span></button>
                </div>

                {visible.length ? (
                    <div className="archive-grid">
                        {visible.map((item, index) => (
                            <button className={`archive-card ${index % 7 === 2 ? 'archive-card-tall' : ''}`} key={item.id} onClick={() => setSelected(item)}>
                                <span className="archive-card-top"><span>{String(item.id).padStart(2, '0')} / {item.category}</span><b>↗</b></span>
                                <span className="archive-card-title">{item.title}</span>
                                <span className="archive-card-excerpt">{item.text.replace(/\s+/g, ' ').slice(0, 155)}{item.text.length > 155 ? '…' : ''}</span>
                                <span className="archive-card-bottom"><span>READ THE PIECE</span><i>✳</i></span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="archive-empty"><span>✳</span><h3>No words found here.</h3><p>Try another phrase or choose a different feeling.</p><button onClick={() => {setQuery(''); setActiveCategory('All writings');}}>Clear filters</button></div>
                )}
                <footer className="archive-footer-note"><span>LINESFROMHEART · VJ</span><p>Read slowly. Take what you need. Leave the rest here.</p><span>ENDLESSLY IN PROGRESS ✳</span></footer>
            </div>

            {selected && (
                <div className="poem-reader-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
                    <article className="poem-reader">
                        <div className="poem-reader-top"><span>LINESFROMHEART <i>✳</i> {String(selected.id).padStart(2, '0')} / {poetry.length}</span><button onClick={() => setSelected(null)} aria-label="Close poem">CLOSE ×</button></div>
                        <div className="poem-reader-body">
                            <span className="poem-reader-category">{selected.category}</span>
                            <h2>{selected.title}</h2>
                            <div className="poem-reader-rule">✦</div>
                            {selected.versions && (
                                <div className="poem-version-switch" aria-label="Choose poem language">
                                    <button className={readingVersion === 'original' ? 'active' : ''} onClick={() => setReadingVersion('original')}>Original</button>
                                    {selected.versions.marathi && <button className={readingVersion === 'marathi' ? 'active' : ''} onClick={() => setReadingVersion('marathi')}>मराठी</button>}
                                    {selected.versions.english && <button className={readingVersion === 'english' ? 'active' : ''} onClick={() => setReadingVersion('english')}>English translation</button>}
                                </div>
                            )}
                            <div className="poem-reader-text">{(readingVersion === 'original' ? selected.text : selected.versions?.[readingVersion] || selected.text).split(/\r?\n/).map((line, index) => <React.Fragment key={index}>{line || '\u00a0'}<br/></React.Fragment>)}</div>
                            <div className="poem-reader-signoff">— Linesfromheart <span>(VJ)</span></div>
                        </div>
                        <div className="poem-reader-bottom"><span>AN ORIGINAL PIECE · WORDING PRESERVED</span><button onClick={() => {const index = poetry.findIndex((p) => p.id === selected.id); setSelected(poetry[(index + 1) % poetry.length]);}}>NEXT PIECE ↗</button></div>
                    </article>
                </div>
            )}
        </section>
    );
}

function SearchIcon() {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>;
}

function Art() {
    return (
        <main className="content art-content">
            <section className="art-hero">
                <div className="art-hero-copy">
                    <span className="eyebrow">THE ART / 02</span>
                    <h1>
                        SOMEWHERE BETWEEN
                        <br />
                        <em>THE STAGE AND THE PAGE.</em>
                    </h1>
                    <p className="art-hero-lead">
                        On stage I become the story, in verse I breathe its soul.
                    </p>
                    <div className="art-hero-motifs">
                        <span>Theatre &amp; Direction</span>
                        <i aria-hidden="true">✦</i>
                        <span>Screenwriting</span>
                        <i aria-hidden="true">✦</i>
                        <span>Linesfromheart</span>
                    </div>
                </div>
            </section>

            <section id="theatre" className="section-block">
                <SectionHead
                    kicker="01 / THE STAGE"
                    title="Theatre & performance"
                    desc="Different roles, different responsibilities — every production leaves a story behind."
                />
                <div className="theatre-intro">
                    <p className="theatre-intro-lead">A stage is never just a stage. It is a space where a character gets a voice, a team gives an idea its shape, and a moment becomes a memory.</p>
                    <p>My theatre journey has taken me through acting, direction and the responsibility that exists behind a performance. Each production has asked something different of me — to step into a character, understand a story, work with people and respect every detail that helps a performance come together.</p>
                    <span className="theatre-note">SELECTED PRODUCTIONS <i>✳</i> ACTING · DIRECTION · COLLABORATION</span>
                </div>
                <div className="theatre-grid">
                    <article className="theatre-card theatre-card-featured">
                        <div className="theatre-image-wrap"><img src={A + 'chorila-poster.webp'} alt="Chorila Gelay theatre poster" /><span className="image-index">01 / THE PERFORMANCE</span></div>
                        <div className="theatre-copy">
                            <span className="tag">LEAD ACTOR · INVITED PRODUCTION · 2024</span>
                            <h3>Chorila Gelay</h3>
                            <p className="theatre-deck">A village, its people, and a mystery that refuses to stay buried.</p>
                            <p>Set against the familiar rhythms of village life, <em>Chorila Gelay</em> explores corruption and the unease that follows when the village deities are discovered to be missing. As the story unfolds, the community is forced to confront what has been taken from it — and what that loss means to everyone.</p>
                            <p>As a lead actor, I was part of bringing this story from the written world to a live audience. The production was an invited performance in 2024, and remains an important part of my experience on stage.</p>
                            <div className="theatre-credit"><b>MY PART</b><span>Lead acting · Character performance · Ensemble work</span></div>
                            <img className="secondary-photo" src={A + 'chorila-team.webp'} alt="Chorila Gelay team photograph" />
                            <small className="photo-caption">THE PEOPLE BEHIND THE PERFORMANCE</small>
                        </div>
                    </article>
                    <article className="theatre-card">
                        <div className="theatre-image-wrap"><img src={A + 'behind-the-puppet.webp'} alt="Behind the Puppet stage photograph" /><span className="image-index">02 / THE ROLE</span></div>
                        <div className="theatre-copy">
                            <span className="tag">LEAD ROLE · THEATRE</span>
                            <h3>Behind the Puppet</h3>
                            <p className="theatre-deck">A performance connected to the fascinating world of puppetry and ventriloquism.</p>
                            <p>This production holds a personal connection through my father and his association with ventriloquism. That connection made the experience especially meaningful: it brought together the world of performance and a subject that already carried a story beyond the stage.</p>
                            <p>Taking on the lead role meant becoming part of the production's central performance and helping its story reach the audience. It is one of the experiences that continues to shape my interest in character, timing and the many ways a performer can hold attention.</p>
                            <div className="theatre-credit"><b>MY PART</b><span>Lead role · Stage performance</span></div>
                        </div>
                    </article>
                    <article className="theatre-card theatre-card-wide">
                        <div className="theatre-image-wrap"><img src={A + 'gat-mat.webp'} alt="Gat-Mat theatre poster" /><span className="image-index">03 / DIRECTION & PRODUCTION</span></div>
                        <div className="theatre-copy">
                            <span className="tag">DIRECTOR · TOP 9 · PURUSHOTTAM KARANDAK 2026</span>
                            <h3>Gat-Mat</h3>
                            <p className="theatre-deck">An unlikely meeting. A cramped situation. A story driven by the unexpected.</p>
                            <p><em>Gat-Mat</em> brings together a thief and a retired Sanskrit teacher, who find themselves stuck in the dicky of a bus. The unusual premise creates the space for an entertaining clash of characters and circumstances.</p>
                            <p>For this production, I took on the role of director and managed the overall execution. That responsibility extended beyond the idea itself: it meant helping bring the production together, keeping its moving parts aligned and taking care of the details required to present it as a complete performance. I also made a brief appearance on stage.</p>
                            <p>The production was selected among the <strong>Top 9 at Purushottam Karandak 2026</strong>. For me, <em>Gat-Mat</em> represents the other side of theatre — not only performing a story, but taking responsibility for shaping the experience as a whole.</p>
                            <div className="theatre-credit"><b>MY PART</b><span>Direction · Overall production management · Brief on-stage appearance</span></div>
                        </div>
                    </article>
                </div>
                <div className="theatre-closing">
                    <span>BEHIND EVERY PERFORMANCE</span>
                    <p>There is a story being told — and a team making it possible.</p>
                </div>
            </section>

            <section id="writing" className="section-block art-muted">
                <SectionHead
                    kicker="02 / THE WRITING DESK"
                    title="Original Screenplays"
                    desc="Original story ideas, complex characters, and cinematic worlds built from the ground up."
                />
                <article className="script-card">
                    <div className="script-cover script-cover-image">
                        <img src={A + 'part-time-ameer-cover.webp'} alt="Part Time Ameer original screenplay cover" />
                    </div>
                    <div className="script-details">
                        <span className="tag">
                            TOP 20 · SHORT CINEMA GHAR ALL-INDIA SCRIPTWRITING COMPETITION
                        </span>
                        <h3>Part Time Ameer</h3>
                        <blockquote className="script-logline">
                            “What does a person who begs dream about? And what happens the moment
                            sudden wealth rewrites his entire reality?”
                        </blockquote>
                        <p>
                            Conceived from my own original story idea and developed into a complete
                            screenplay, <strong>Part Time Ameer</strong> follows a street beggar
                            whose quiet longing collides with unexpected fortune — examining human
                            dignity, fleeting privilege, and the ironies of a life transformed
                            overnight.
                        </p>
                        <p>
                            Among entries submitted nationwide, the script was selected in the{' '}
                            <strong>Top 20</strong> at the{' '}
                            <strong>Short Cinema Ghar All-India Scriptwriting Competition</strong>.
                        </p>
                        <div className="script-meta-grid">
                            <div>
                                <small>CONCEPT</small>
                                <strong>Original Story Idea</strong>
                            </div>
                            <div>
                                <small>RECOGNITION</small>
                                <strong>Top 20 · All-India</strong>
                            </div>
                            <div>
                                <small>PLATFORM</small>
                                <strong>Short Cinema Ghar</strong>
                            </div>
                            <div>
                                <small>STATUS</small>
                                <strong>Completed · Not Yet Filmed</strong>
                            </div>
                        </div>
                        <div className="tags">
                            <span>Original Story Idea</span>
                            <span>Scriptwriter</span>
                            <span>All-India Top 20</span>
                            <span>Short Cinema Ghar</span>
                            <span>Unproduced Screenplay</span>
                        </div>
                    </div>
                </article>
            </section>

            <PoetryArchive />

            <section id="about" className="about-strip art-about">
                <span className="eyebrow">THE PERSON BEHIND THE WORDS</span>
                <div className="art-about-copy">
                    <p>Creativity, for me, is not limited to one form. It can begin with a character I want to understand, a situation that refuses to leave my mind, or a feeling that is easier to express through a few lines than through ordinary conversation. Theatre gives those ideas a voice in front of an audience; writing gives them room to grow; poetry lets them become personal.</p>
                    <p>As an actor, I enjoy stepping into perspectives beyond my own. As a director, I have experienced the responsibility of bringing people and details together to shape a complete performance. As a scriptwriter and poet, I enjoy building something from an observation, a question or an emotion and finding the right words to give it form.</p>
                    <p>This side of my portfolio is a record of that exploration — the productions I have been part of, the stories I have developed and the words I continue to write. Not every idea begins with a finished destination. Some begin as a scene, some as a line, and some simply as a thought worth following.</p>
                </div>
            </section>
            <Contact />
        </main>
    );
}

createRoot(document.getElementById('root')).render(<App />);
