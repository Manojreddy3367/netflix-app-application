import React from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    return (
        <div className="group bg-[#141414] relative h-[12vw] min-h-[140px] cursor-pointer transition-all duration-300 hover:z-50 hover:scale-110">
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                alt={movie.Title}
                className="w-full h-full object-cover rounded-md shadow-md group-hover:shadow-xl transition-all duration-300"
            />

            {/* Hover Overlay */}
            <div className="opacity-0 group-hover:opacity-100 absolute inset-0 bg-black/60 flex flex-col justify-end p-4 transition-opacity duration-300 rounded-md">
                <div className="flex gap-2 mb-2">
                    <button className="bg-white text-black rounded-full p-1 hover:bg-gray-200 transition">
                        <Play size={10} fill="black" />
                    </button>
                    <button className="border border-gray-400 text-white rounded-full p-1 hover:border-white transition">
                        <Plus size={10} />
                    </button>
                    <button className="border border-gray-400 text-white rounded-full p-1 hover:border-white transition">
                        <ThumbsUp size={10} />
                    </button>
                </div>

                <div className="text-white text-xs font-bold mb-1">
                    <span className="text-green-500 mr-2">98% Match</span>
                    <span className="border border-gray-500 px-1 text-[10px]">{movie.Type === 'movie' ? 'Movie' : 'TV'}</span>
                    <span className="ml-2">{movie.Year}</span>
                </div>

                <h3 className="text-white text-xs font-semibold truncate">{movie.Title}</h3>

                <Link to={`/movie/${movie.imdbID}`} className="absolute inset-0 z-0"></Link>
            </div>
        </div>
    );
};

export default MovieCard;
