import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, index }) => {
    // Using a set of curated movie poster images for visual fidelity matching the reference
    const posters = [
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1542204172-3c1f43038a71?q=80&w=400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1616530940355-351fabd9524b?q=80&w=400&auto=format&fit=crop"
    ];

    const posterImg = posters[index % posters.length];

    return (
        <div className="movie-card-portrait">
            <img src={posterImg} alt={movie.Name} className="poster-img" />
            <div className="poster-overlay">
                <h4 className="poster-title">{movie.Name}</h4>
            </div>
        </div>
    );
};

export default MovieCard;
