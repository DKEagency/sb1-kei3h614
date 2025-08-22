import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ isMenuOpen, toggleMenu }) => {
  return (
    <header className="bg-poker-dark shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <Logo className="h-10 w-auto" />
            <span className="ml-2 text-xl font-bold text-poker-white">PokerCoach<span className="text-poker-red">Pro</span></span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Accueil
            </NavLink>
            <NavLink to="/coaching" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Coaching
            </NavLink>
            <NavLink to="/vlog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Vlog
            </NavLink>
            <NavLink to="/blog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Blog
            </NavLink>
            <NavLink to="/deals" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Bons Plans
            </NavLink>
            <Link to="/booking" className="btn-primary text-sm py-2 px-4">
              Réserver
            </Link>
            <button className="text-poker-white hover:text-poker-red transition-colors">
              <User size={24} />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-poker-white" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={toggleMenu}>
              Accueil
            </NavLink>
            <NavLink to="/coaching" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={toggleMenu}>
              Coaching
            </NavLink>
            <NavLink to="/vlog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={toggleMenu}>
              Vlog
            </NavLink>
            <NavLink to="/blog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={toggleMenu}>
              Blog
            </NavLink>
            <NavLink to="/deals" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={toggleMenu}>
              Bons Plans
            </NavLink>
            <Link to="/booking" className="btn-primary text-center" onClick={toggleMenu}>
              Réserver
            </Link>
            <Link to="/login" className="flex items-center text-poker-white hover:text-poker-red transition-colors" onClick={toggleMenu}>
              <User size={20} className="mr-2" />
              <span>Espace Membre</span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;