import React from 'react';
import { Play } from 'lucide-react';
import './Hero.css';

const Hero = ({ movie }) => {
    const displayTitle = movie?.Name || "MONEY HEIST";
    const displayDesc = movie?.wTeaser ? movie.wTeaser.substring(0, 150) + "..." : "PART 4";

    return (
        <div className="hero">
            <div className="hero-background-wrapper">
                <img
                    src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop"
                    alt="Hero Background"
                    className="hero-background"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content">
                <div className="n-series">
                    <span className="n-logo">N</span> SERIES
                </div>
                <h1 className="hero-title-main">MONEY HEIST</h1>
                <p className="hero-subtitle">PART 4</p>

                <div className="hero-meta">
                    <div className="imdb-tag">
                        <span className="imdb-logo">IMDb</span> 8.8/10
                    </div>
                    <div className="streams-tag">2B+ Streams</div>
                </div>

                <div className="hero-buttons">
                    <button className="btn-play-red">
                        Play
                    </button>
                    <button className="btn-trailer">
                        Watch Trailer
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
