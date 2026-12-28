import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { startTour } from '../utils/homeTour';
import { tourCaptions } from '../data/home';

const HomeTour = () => {
    const film = useRef(null);
    const canvas = useRef(null);

    useEffect(() => startTour(film.current, canvas.current), []);

    return (
        <section className="hm-film" id="home-tour" ref={film} aria-label="A tour through a modern home">
            <div className="hm-stage">
                <canvas ref={canvas} role="img" aria-label="A modern house at dusk, then its living room, kitchen and bathroom" />
                <div className="hm-shade" />
                <div className="hm-veil" />
                <h1 className="hm-title">
                    <span>HOMEV</span>{' '}
                    <small>Renovation and construction across Toronto and the GTA</small>
                </h1>
                {tourCaptions.map(c => (
                    <div className="hm-cap" key={c.title}><h2>{c.title}</h2><p>{c.text}</p></div>
                ))}
                <div className="hm-note">Inspiration images</div>
                <div className="hm-bar"><i /></div>
                <div className="hm-end">
                    <h2>Now, your home.</h2>
                    <div>
                        <a className="hm-btn" href="#talk">Book a consultation</a>
                        <Link className="hm-btn hm-line" to="/projects">See our own work</Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeTour;
