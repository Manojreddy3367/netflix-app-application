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
    const [searchTerm, setSearchTerm] = useState('avengers');
    const [typeFilter, setTypeFilter] = useState('');
    const [yearFilter, setYearFilter] = useState('');

    useEffect(() => {
        fetchMovies(searchTerm, typeFilter, yearFilter);
    }, [searchTerm, typeFilter, yearFilter]);

    const fetchMovies = async (query, type = '', year = '') => {
        setLoading(true);
        setError(null);
        try {
            let combinedMovies = [];

            // Check if we are in the "default" view (initially 'avengers' or explicitly reset)
            const isDefaultHome = query === 'avengers' && !type && !year;

            if (isDefaultHome) {
                // A diverse list of queries to simulate a full catalog
                const randomQueries = [
                    'marvel', 'dc', 'star wars', 'harry potter',
                    'lord of the rings', 'matrix', 'john wick', 'fast and furious',
                    'jurassic', 'mission impossible', 'transformers', 'pirates',
                    'inception', 'avatar', 'titanic', 'godfather', 'dark knight'
                ];

                // Shuffle and pick 4 random topics to fetch
                const selectedQueries = randomQueries.sort(() => 0.5 - Math.random()).slice(0, 4);

                const promises = selectedQueries.map(q => api.get('', { params: { s: q } }));
                const results = await Promise.all(promises);

                results.forEach(res => {
                    if (res.data.Response === 'True') {
                        combinedMovies = [...combinedMovies, ...res.data.Search];
                    }
                });

                // Shuffle the combined results for a dynamic feel
                combinedMovies.sort(() => Math.random() - 0.5);
            } else {
                // Normal search behavior
                const params = { s: query };
                if (type) params.type = type;
                if (year) params.y = year;

                const response = await api.get('', { params });
                if (response.data.Response === 'True') {
                    combinedMovies = response.data.Search;
                } else {
                    if (response.data.Error !== 'Movie not found!') {
                        setError(response.data.Error);
                    }
                }
            }

            // Remove duplicates based on imdbID
            const uniqueMovies = Array.from(new Map(combinedMovies.map(m => [m.imdbID, m])).values());

            if (uniqueMovies.length > 0) {
                setMovies(uniqueMovies);
            } else {
                setMovies([]);
                if (!error && !isDefaultHome) setError('No movies found.');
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
        setTypeFilter('');
        setYearFilter('');
    };

    const handleCategorySelect = (category) => {
        if (category === 'home') {
            setSearchTerm('avengers');
            setTypeFilter('');
            setYearFilter('');
        } else if (category === 'series') {
            setSearchTerm('series');
            setTypeFilter('series');
            setYearFilter('');
        } else if (category === 'movie') {
            setSearchTerm('movies');
            setTypeFilter('movie');
            setYearFilter('');
        } else if (category === 'new') {
            setSearchTerm('2024');
            setTypeFilter('');
            setYearFilter('2024');
        }
    };

    return (
        <div className="bg-[#141414] min-h-screen pb-20">
            <Navbar onSearch={handleSearch} onCategorySelect={handleCategorySelect} />

            <div className="pt-24 px-4 md:px-16">
                {searchTerm === 'avengers' && !typeFilter ? (
                    <h2 className="text-white text-xl md:text-2xl font-semibold mb-6">Trending Now</h2>
                ) : (
                    searchTerm && <h2 className="text-white text-xl md:text-2xl font-semibold mb-6">Results for "{searchTerm}"</h2>
                )}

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
