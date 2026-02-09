import CTASection from '../components/CTASection.jsx';
import FAQSection from '../components/FAQSection.jsx';
import Hero from '../components/Hero.jsx';
import InfoSection from '../components/InfoSection.jsx';
import MicrobladingSlider from '../components/MicrobladingSlider.jsx';
import Footer from '../components/Footer.jsx';

export default function HomeScreen() {
    return (
        <div className='homeScreen-container'>
            <Hero />
            <MicrobladingSlider />
            <InfoSection />
            <FAQSection />
            <CTASection />
            <Footer />
        </div>
    );
}