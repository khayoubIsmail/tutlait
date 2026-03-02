// frontend/src/components/dashboard/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiGrid, FiMic, FiHeadphones, FiHelpCircle, FiMenu } from 'react-icons/fi';
import logo from '../../assets/logo2.png'; // Ton logo

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'Tableau de bord', icon: FiGrid },
    { path: '/text-to-audio', label: 'Texte vers audio', icon: FiMic },
    { path: '/audio-to-text', label: 'Audio vers texte', icon: FiHeadphones },
    { path: '/guide', label: 'Guide', icon: FiHelpCircle },
  ];

  return (
    <>
      {/* Sidebar Desktop */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        {/* Logo + Toggle */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {isOpen && (
            <div className="flex items-center gap-3">
              <img src={logo} alt="Logo" className="w-23 h-23 object-contain" />
              <div>
                {/* <h1 className="font-display text-xl text-primary">ASR Annotation</h1> */}
              </div>
            </div>
          )}
          {!isOpen && (
            <img src={logo} alt="Logo" className="w-10 h-10 mx-auto object-contain" />
          )}
        </div>

        {/* Menu Label */}
        {isOpen && (
          <div className="px-4 pt-6 pb-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Menu</p>
          </div>
        )}

        {/* Navigation */}
        <nav className="mt-2 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-all
                  ${isActive 
                    ? 'bg-blue-50 text-accent font-medium' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Toggle Button (mobile) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-white p-2 rounded-lg shadow-lg"
      >
        <FiMenu className="w-6 h-6" />
      </button>
    </>
  );
};

export default Sidebar;