import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CollectionGrid.css';

// Assets
import benchCasual from '../assets/grip_bench_casual.jpg';
import comfortTech from '../assets/grip_casual.jpg';
import studioGrip from '../assets/grip_yoga.jpg';
import performanceAthletics from '../assets/grip_running.jpg';

const CollectionGrid = () => {
    const navigate = useNavigate();

    return (
        <section className="collection-grid-section container">
            <div className="collection-header">
                <h2 className="collection-title">EXPLORE THE LINEUP</h2>
                <p className="collection-subtitle">
                    Engineered grip traction for studio, sport, and everyday stability
                </p>
            </div>

            <div className="bento-grid">
                {/* Large Left Image - Lifestyle */}
                <div
                    className="bento-item large-left"
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate('/products')}
                    onKeyDown={(e) => e.key === 'Enter' && navigate('/products')}
                >
                    <img src={benchCasual} alt="Highgrip Lifestyle & Daily Grip Socks" />
                    <div className="bento-overlay">
                        <span className="bento-tag">Lifestyle &amp; Daily</span>
                    </div>
                </div>

                {/* Top Right - Comfort Tech */}
                <div
                    className="bento-item top-right"
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate('/category/Compression Sleeves')}
                    onKeyDown={(e) => e.key === 'Enter' && navigate('/category/Compression Sleeves')}
                >
                    <img src={comfortTech} alt="Highgrip Comfort Technology Socks" />
                    <div className="bento-overlay">
                        <span className="bento-category">PREMIUM<br />COMFORT TECH</span>
                    </div>
                </div>

                {/* Mid Right - Studio Focus */}
                <div
                    className="bento-item mid-right"
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate('/category/Yoga Socks')}
                    onKeyDown={(e) => e.key === 'Enter' && navigate('/category/Yoga Socks')}
                >
                    <img src={studioGrip} alt="Highgrip Studio & Pilates Grip Socks" />
                    <div className="bento-overlay">
                        <span className="bento-category">STUDIO &amp;<br />PILATES</span>
                    </div>
                </div>

                {/* Bottom Wide - Performance Athletics */}
                <div
                    className="bento-item bottom-wide"
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate('/category/Ankle Grip Socks')}
                    onKeyDown={(e) => e.key === 'Enter' && navigate('/category/Ankle Grip Socks')}
                >
                    <img src={performanceAthletics} alt="Highgrip Athletic Performance Socks" />
                    <div className="bento-overlay">
                        <span className="bento-tag">Athletic Performance</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CollectionGrid;
