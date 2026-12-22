import React, { useState, useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { doc, getDoc, updateDoc, increment, collection, getDocs } from '../backend'; // Added collection, getDocs
import { db } from '../backend';
import { slugify } from '../utils/helpers'; // Added slugify
import { ArrowLeft, CheckCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import './ServiceDetailsPage.css';
import Loading from '../components/Loading';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import { isPrerender, SITE_URL } from '../data/business';
import { serviceExtras } from '../data/serviceExtras';
import { publishedGuides } from '../data/guides';

const ServiceDetailsPage = () => {
    const { id } = useParams();
    const [service, setService] = useState(null);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Service and Scroll to top
    useEffect(() => {
        window.scrollTo(0, 0);

        const fetchService = async () => {
            try {
                // 1. Try by ID
                const docRef = doc(db, "services", id);
                const docSnap = await getDoc(docRef);

                let foundService = null;
                let foundId = id;

                if (docSnap.exists()) {
                    foundService = docSnap.data();
                } else {
                    // 2. Fallback: Slug lookup
                    const querySnapshot = await getDocs(collection(db, "services"));
                    const match = querySnapshot.docs.find(doc => slugify(doc.data().title) === id);
                    if (match) {
                        foundService = match.data();
                        foundId = match.id;
                    }
                }

                if (foundService) {
                    // Increment View Count (Session based)
                    const viewedKey = `viewed_service_${foundId}`;
                    if (!isPrerender && !sessionStorage.getItem(viewedKey)) {
                        // Must update the REAL doc ref, not the one based on slug (id)
                        const realDocRef = doc(db, "services", foundId);
                        updateDoc(realDocRef, { views: increment(1) }).catch(e => console.error("View inc failed", e));
                        sessionStorage.setItem(viewedKey, 'true');
                    }
                    setService({ id: foundId, ...foundService });
                }
            } catch (error) {
                console.error("Error fetching service:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchService();
    }, [id]);

    const slug = service ? slugify(service.title) : '';

    // Past projects that show this kind of work. The page is complete without
    // them, so a failed request just leaves the section out.
    useEffect(() => {
        setProjects([]);
        const wanted = serviceExtras[slug]?.projects || [];
        if (!wanted.length) return;
        let active = true;
        getDocs(collection(db, "projects")).then(snap => {
            if (!active) return;
            const bySlug = new Map(snap.docs.map(d => [slugify(d.data().title), d.data()]));
            setProjects(wanted.filter(s => bySlug.has(s)).map(s => ({ slug: s, ...bySlug.get(s) })));
        }).catch(error => console.error("Error fetching related projects:", error));
        return () => { active = false; };
    }, [slug]);

    if (loading) return <Loading fullScreen />;

    if (!service) {
        return <Navigate to="/services" replace />;
    }

    // Descriptions can hold several paragraphs separated by blank lines; the
    // first one doubles as the meta description.
    const paragraphs = (service.description || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    const summary = paragraphs[0] || '';

    const extras = serviceExtras[slug] || {};
    const name = extras.name || service.title;
    const faq = extras.faq || [];
    const visibleGuides = publishedGuides();
    const guides = (extras.guides || []).map(s => visibleGuides.find(g => g.slug === s)).filter(Boolean);
    const url = `${SITE_URL}/services/${slug}`;
    const structured = [
        {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${url}#service`,
            name,
            serviceType: name,
            description: summary,
            url,
            provider: { '@id': `${SITE_URL}/#business` },
            areaServed: [
                { '@type': 'City', name: 'Toronto' },
                { '@type': 'AdministrativeArea', name: 'Greater Toronto Area' },
            ],
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
                { '@type': 'ListItem', position: 3, name, item: url },
            ],
        },
        faq.length > 0 && {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ].filter(Boolean);
    // Admin-edited text goes into this script tag, so "<" must not close it.
    const structuredJson = JSON.stringify(structured).replace(/</g, '\\u003c');

    return (
        <PageTransition>
            <SEO
                title={extras.name ? `${name} in Toronto & the GTA` : `${service.title} Services in Toronto & the GTA`}
                description={summary ? `${summary.substring(0, 155).trim()}${summary.length > 155 ? '…' : ''}` : `${service.title} by Homev Construction, serving Toronto and the GTA.`}
                path={`/services/${slug}`}
                image={service.image}
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredJson }} />
            <div className="service-details-page">
                <div className="service-hero" style={{
                    backgroundImage: `linear-gradient(rgba(65,31,15,0.55), rgba(65,31,15,0.8)), url(${service.image})`
                }}>
                    <div className="container">
                        <Link to="/services" className="back-link">
                            <ArrowLeft size={20} /> Back to Services
                        </Link>
                        <h1 className="service-hero-title">{name}</h1>
                    </div>
                </div>

                <div className="container">
                    <div style={{ marginTop: '20px' }}>
                        <Breadcrumbs items={[
                            { label: 'Services', path: '/services' },
                            { label: service.title }
                        ]} />
                    </div>
                    <div className="service-content-grid">
                        <div className="service-info glass-panel">
                            <h2>Service Description</h2>
                            {paragraphs.map((text, index) => <p key={index}>{text}</p>)}
                        </div>

                        {service.features?.length > 0 && (
                            <div className="service-features section">
                                <h2 className="section-subtitle">Key Features</h2>
                                <div className="features-grid">
                                    {service.features.map((feature, index) => (
                                        <div key={index} className="feature-item glass-panel">
                                            <CheckCircle size={24} className="feature-icon" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {projects.length > 0 && (
                            <section className="service-extra">
                                <h2>Projects with this work</h2>
                                <div className="service-card-grid">
                                    {projects.map(p => (
                                        <Link key={p.slug} to={`/projects/${p.slug}`} className="service-card-link">
                                            {p.mainImage && <img src={p.mainImage} alt={`${p.title}, ${p.location} renovation by Homev Construction`} loading="lazy" />}
                                            <span className="service-card-text">
                                                <strong>{p.title}</strong>
                                                <span>{p.location}</span>
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {faq.length > 0 && (
                            <section className="service-extra">
                                <h2>Frequently asked questions</h2>
                                {faq.map(f => (
                                    <details key={f.q}>
                                        <summary>{f.q}</summary>
                                        <p>{f.a}</p>
                                    </details>
                                ))}
                            </section>
                        )}

                        {guides.length > 0 && (
                            <section className="service-extra">
                                <h2>Helpful guides</h2>
                                <ul className="service-guides">
                                    {guides.map(g => <li key={g.slug}><Link to={`/guides/${g.slug}`}>{g.title}</Link></li>)}
                                </ul>
                            </section>
                        )}
                    </div>

                    <div className="text-center" style={{ marginTop: '60px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--text-light)' }}>Ready to start your project?</h3>
                        <Link to="/about" className="btn btn-primary">
                            Contact Us Today
                        </Link>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default ServiceDetailsPage;
