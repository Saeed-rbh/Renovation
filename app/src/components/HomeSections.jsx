import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects, homeServices } from '../data/home';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '../data/business';

const INTRO = 'You deal with one team from the first visit to the last coat of paint. Kitchens, bathrooms, basements, structural work and full home renovations.';

// The words light up one by one as the paragraph scrolls into view.
export const HomeIntro = () => {
    const text = useRef(null);

    useEffect(() => {
        const spans = [...text.current.children];
        const light = () => {
            const r = text.current.getBoundingClientRect();
            const q = (innerHeight * .85 - r.top) / (r.height + innerHeight * .3) * spans.length;
            spans.forEach((s, i) => { s.style.opacity = Math.min(1, Math.max(0, q - i)) * .58 + .42; });
        };
        light();
        addEventListener('scroll', light, { passive: true });
        return () => removeEventListener('scroll', light);
    }, []);

    return (
        <section className="hm-band"><div className="hm-wrap">
            <p className="hm-words" ref={text}>{INTRO.split(' ').flatMap((w, i) => [<span key={i}>{w}</span>, ' '])}</p>
        </div></section>
    );
};

export const HomeBeforeAfter = () => {
    const [x, setX] = useState(50);
    return (
        <section className="hm-band"><div className="hm-wrap">
            <h2>From our own job sites</h2>
            <div className="hm-feat">
                <div className="hm-pair" style={{ '--x': `${x}%` }}>
                    <img loading="lazy" src="/home/k0.jpg" alt="Original 1950s kitchen with wood cabinets" />
                    <img loading="lazy" src="/home/k1.jpg" alt="The new kitchen with a waterfall island" />
                    <i /><span>Before</span><span>After</span>
                    <input type="range" min="0" max="100" value={x} onChange={e => setX(e.target.value)} aria-label="Kitchen: reveal before or after" />
                </div>
                <div>
                    <h3>A 1950s house, opened up</h3>
                    <p>Load-bearing walls came out and LVL beams went in. The kitchen was extended, and the basement became a separate unit with its own kitchen and bathroom.</p>
                    <Link className="hm-btn" to="/projects/602-appleby-line">See the full project</Link>
                </div>
            </div>
        </div></section>
    );
};

export const HomeProjects = () => (
    <section className="hm-band hm-light" id="projects"><div className="hm-wrap">
        <h2>Homes we have renovated</h2>
        <div className="hm-cards">
            {featuredProjects.map(p => (
                <Link to={`/projects/${p.slug}`} key={p.slug}>
                    <img loading="lazy" src={`/home/${p.image}.jpg`} alt={p.alt} />
                    <span><b>{p.name}</b>{p.city}</span>
                </Link>
            ))}
        </div>
        <Link className="hm-btn hm-dark" to="/projects">View all projects</Link>
    </div></section>
);

export const HomeServices = () => (
    <section className="hm-band" id="services"><div className="hm-wrap">
        <h2>What we take on</h2>
        <ul className="hm-list">
            {homeServices.map(([name, slug]) => <li key={slug}><Link to={`/services/${slug}`}>{name}</Link></li>)}
        </ul>
    </div></section>
);

export const HomeContact = () => (
    <section className="hm-band hm-talk" id="talk"><div className="hm-wrap">
        <h2>Tell us about your home</h2>
        <p className="hm-lead">Call or write to book a consultation, or get a starting figure from the online estimator.</p>
        <div className="hm-act">
            <a className="hm-btn" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <a className="hm-btn hm-line" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <Link className="hm-btn hm-line" to="/about">Send a message</Link>
            <Link className="hm-btn hm-line" to="/estimator">Open the estimator</Link>
        </div>
    </div></section>
);
