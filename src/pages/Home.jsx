import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { api } from '../services/api';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('avengers'); // Default search

    useEffect(() => {
        fetchMovies(searchTerm);
    }, [searchTerm]);

    const fetchMovies = async (query) => {
        if (!query) return;

        setLoading(true);
        setError(null);
        try {
            const response = await api.get('', {
                params: { s: query }
            });

            if (response.data.Response === 'True') {
                setMovies(response.data.Search);
            } else {
                setMovies([]);
                setError(response.data.Error);
            }
        } catch (err) {
            setError('Failed to fetch movies.');
            toast.error('Network error occurred.');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (term) => {
        setSearchTerm(term || 'avengers');
    };

    return (
        <div className="bg-[#141414] min-h-screen pb-20">
            <Navbar onSearch={handleSearch} />

            <div className="pt-24 px-4 md:px-16">
                {searchTerm && <h2 className="text-white text-xl md:text-2xl font-semibold mb-6">Results for "{searchTerm}"</h2>}

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="animate-spin text-red-600 w-12 h-12" />
                    </div>
                ) : error ? (
                    <div className="text-white text-center mt-20">
                        <h3 className="text-2xl">{error}</h3>
                        <p className="text-gray-400 mt-2">Try searching for something else.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {movies.map((movie) => (
                            <MovieCard key={movie.imdbID} movie={movie} />
                        ))}
                    </div>
                )}

                {!loading && !error && movies.length === 0 && (
                    <div className="text-white text-center mt-20">
                        <h3>No movies found.</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
