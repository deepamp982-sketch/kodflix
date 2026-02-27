import React, { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import './MovieRow.css';

const MovieRow = ({ title, movies }) => {
    const rowRef = useRef(null);

    if (!movies || movies.length === 0) return null;

    return (
        <div className="movie-row-new">
            <div className="row-header">
                <h2 className="row-title-new">{title}</h2>
            </div>
            <div className="row-scroll">
                <div className="row-inner" ref={rowRef}>
                    {movies.map((movie, idx) => (
                        <MovieCard key={idx} movie={movie} index={idx} />
                    ))}
                </div>
                <div className="row-arrow">
                    <ChevronRight size={32} />
                </div>
            </div>
        </div>
    );
};

export default MovieRow;
