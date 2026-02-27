import React from 'react';
import { Search, Home, Clapperboard, Monitor, TrendingUp, Plus, Shuffle } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="sidebar">
            <div className="sidebar-top">
                <h1 className="sidebar-logo">N</h1>
            </div>
            <div className="sidebar-menu">
                <div className="sidebar-icon active"><Search size={22} /></div>
                <div className="sidebar-icon"><Home size={22} /></div>
                <div className="sidebar-icon"><Clapperboard size={22} /></div>
                <div className="sidebar-icon"><Monitor size={22} /></div>
                <div className="sidebar-icon"><TrendingUp size={22} /></div>
                <div className="sidebar-icon"><Plus size={22} /></div>
                <div className="sidebar-icon"><Shuffle size={22} /></div>
            </div>
        </nav>
    );
};

export default Navbar;
