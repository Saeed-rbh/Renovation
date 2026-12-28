import { Helmet } from 'react-helmet-async';
import SEO from '../components/SEO';
import HomeTour from '../components/HomeTour';
import { HomeIntro, HomeBeforeAfter, HomeProjects, HomeServices, HomeContact } from '../components/HomeSections';
import Operations from '../components/Operations';
import PageTransition from '../components/PageTransition';
import './HomePage.css';

const HomePage = () => {
    return (
        <PageTransition>
            <SEO fullTitle="Homev Construction | Renovation & Construction Contractor in Toronto & the GTA" />
            <Helmet>
                <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,300..700&display=swap" />
            </Helmet>
            <div className="hm">
                <HomeTour />
                <HomeIntro />
                <HomeBeforeAfter />
                <HomeProjects />
                <Operations />
                <HomeServices />
                <HomeContact />
            </div>
        </PageTransition>
    );
};

export default HomePage;
