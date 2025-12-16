import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavLink: React.FC<{ to: string; children: React.ReactNode; className?: string }> = ({ to, children, className }) => {
    const location = useLocation();
    const isActive = location.pathname === to;
    
    const baseStyle = className || "text-sm font-medium hover:text-primary transition-colors text-gray-600 dark:text-gray-300";
    const activeStyle = "text-primary dark:text-primary font-bold";

    return (
        <Link to={to} className={`${baseStyle} ${isActive ? activeStyle : ''}`}>
            {children}
        </Link>
    );
};

const ThemeToggle: React.FC = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Check system preference or previous setting on mount could be added here
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-900 dark:text-white"
            title="Toggle Theme"
        >
            <span className="material-symbols-outlined block dark:hidden">dark_mode</span>
            <span className="material-symbols-outlined hidden dark:block">light_mode</span>
        </button>
    );
};

const MainHeader: React.FC = () => {
    return (
        <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-50 relative">
            <Link to="/" className="flex items-center gap-3">
                <div className="relative w-8 h-8 flex flex-wrap gap-1 opacity-60">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-gray-400 absolute top-0 left-0"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 absolute top-2 left-2"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-600 dark:bg-gray-300 absolute bottom-1 right-1"></div>
                    <div className="w-1 h-1 rounded-full bg-gray-400 dark:bg-gray-500 absolute top-0 right-3"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-gray-400 absolute bottom-3 left-0"></div>
                </div>
                <span className="text-xl font-bold tracking-tight text-black dark:text-white uppercase">MessagingStudio</span>
            </Link>
            <div className="flex items-center gap-4">
                <div className="hidden md:flex gap-6 mr-4">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/about">About Us</NavLink>
                    <NavLink to="/case-studies">Case Studies</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                </div>
                <ThemeToggle />
                <Link to="#" className="px-6 py-2 text-sm font-medium bg-[#0f172a] text-white rounded-full hover:opacity-90 transition shadow-lg shadow-primary/20">
                    Login
                </Link>
            </div>
        </nav>
    );
};

export default MainHeader;