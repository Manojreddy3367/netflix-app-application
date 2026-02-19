import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { ArrowLeft, Star, Calendar, Clock, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';

const MovieDetails = () => {
    const { imdbID } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const response = await api.get('', {
                    params: { i: imdbID, plot: 'full' }
                });
                setMovie(response.data);
            } catch (error) {
                console.error('Failed to fetch details', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [imdbID]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#141414] flex justify-center items-center">
                <Loader2 className="animate-spin text-red-600 w-12 h-12" />
            </div>
        );
    }

    if (!movie) return null;

    return (
        <div className="min-h-screen bg-[#141414] text-white">
            <Navbar />

            <div className="pt-24 px-4 md:px-16 pb-16">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
                >
                    <ArrowLeft size={20} /> Back
                </button>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Poster */}
                    <div className="w-full md:w-1/3 max-w-sm mx-auto md:mx-0">
                        <img
                            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
                            alt={movie.Title}
                            className="w-full rounded-lg shadow-2xl"
                        />
                    </div>

                    {/* Details */}
                    <div className="w-full md:w-2/3">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">{movie.Title}</h1>

                        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 mb-6">
                            <div className="flex items-center gap-1">
                                <Star className="text-yellow-500 fill-current" size={16} />
                                <span className="text-white font-bold text-lg">{movie.imdbRating}</span>/10
                            </div>
                            <div className="flex items-center gap-1">
                                <Calendar size={16} />
                                <span>{movie.Year}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock size={16} />
                                <span>{movie.Runtime}</span>
                            </div>
                            <div className="border border-gray-600 px-2 rounded text-xs uppercase">
                                {movie.Type}
                            </div>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-gray-400 font-bold uppercase mb-2">Genre</h3>
                            <div className="flex flex-wrap gap-2">
                                {movie.Genre.split(', ').map((g) => (
                                    <span key={g} className="bg-zinc-800 px-3 py-1 rounded-full text-sm">
                                        {g}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-gray-400 font-bold uppercase mb-2">Plot</h3>
                            <p className="text-gray-300 leading-relaxed text-lg max-w-3xl">
                                {movie.Plot}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-gray-400 font-bold uppercase mb-2">Director</h3>
                                <p className="text-white">{movie.Director}</p>
                            </div>
                            <div>
                                <h3 className="text-gray-400 font-bold uppercase mb-2">Cast</h3>
                                <p className="text-white">{movie.Actors}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
