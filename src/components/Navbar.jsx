import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, LogOut, User, Home, Tv, Film, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import useDebounce from '../hooks/useDebounce';

const Navbar = ({ onSearch, onCategorySelect }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('home');
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (onSearch) {
            onSearch(debouncedSearchTerm);
        }
    }, [debouncedSearchTerm, onSearch]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        if (onCategorySelect) {
            onCategorySelect(category);
        }
        navigate('/');
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="px-4 md:px-16 py-4 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link to="/">
                        <h1 className="text-red-600 text-3xl font-bold uppercase tracking-widest cursor-pointer" onClick={() => handleCategoryClick('home')}>NETFLIX</h1>
                    </Link>
                    <div className="hidden md:flex gap-4 text-sm text-gray-300">
                        <button onClick={() => handleCategoryClick('home')} className={`flex items-center gap-1 ${activeCategory === 'home' ? 'text-white font-bold' : 'hover:text-white'} transition`}>
                            <Home size={16} /> Home
                        </button>
                        <button onClick={() => handleCategoryClick('series')} className={`flex items-center gap-1 ${activeCategory === 'series' ? 'text-white font-bold' : 'hover:text-white'} transition`}>
                            <Tv size={16} /> Series
                        </button>
                        <button onClick={() => handleCategoryClick('movie')} className={`flex items-center gap-1 ${activeCategory === 'movie' ? 'text-white font-bold' : 'hover:text-white'} transition`}>
                            <Film size={16} /> Films
                        </button>
                        <button onClick={() => handleCategoryClick('new')} className={`flex items-center gap-1 ${activeCategory === 'new' ? 'text-white font-bold' : 'hover:text-white'} transition`}>
                            <TrendingUp size={16} /> New & Popular
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative flex items-center bg-black/40 border border-white/30 rounded-full px-3 py-1 focus-within:border-white focus-within:bg-black/60 transition-all">
                        <Search size={20} className="text-gray-400" />
                        <input
                            type="text"
                            placeholder="Titles, people, genres"
                            className="bg-transparent border-none focus:outline-none text-white text-sm ml-2 w-32 md:w-64 placeholder-gray-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2 group relative cursor-pointer">
                        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold">
                            {user?.fullName ? user.fullName[0].toUpperCase() : <User size={16} />}
                        </div>
                        <div className="hidden group-hover:block absolute top-10 right-0 bg-black/90 border border-gray-700 rounded p-4 w-48 shadow-lg">
                            <p className="text-white text-sm mb-2">Hello, {user?.fullName}</p>
                            <div className="h-[1px] bg-gray-700 my-2"></div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-gray-300 hover:text-white text-sm w-full"
                            >
                                <LogOut size={16} />
                                Sign out of Netflix
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
