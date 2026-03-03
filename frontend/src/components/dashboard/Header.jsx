// // frontend/src/components/dashboard/Header.jsx
// import React, { useState } from 'react';
// import { FiSun, FiMoon, FiChevronDown } from 'react-icons/fi';
// import useAuthStore from '../../store/authStore';
// import { useNavigate } from 'react-router-dom';

// const Header = () => {
//   const { user, logout } = useAuthStore();
//   const navigate = useNavigate();
//   const [darkMode, setDarkMode] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);

//   const handleLogout = async () => {
//     await logout();
//     navigate('/login');
//   };

//   return (
//     <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-30">
//       <div className="flex items-center justify-between">
//         {/* Breadcrumb */}
//         <div className="flex items-center gap-2 text-sm text-gray-500">
//           <span>Accueil</span>
//           <span>/</span>
//           <span className="text-gray-900 font-medium">Tableau de bord</span>
//         </div>

//         {/* Actions */}
//         <div className="flex items-center gap-4">
//           {/* Langue */}
//           <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition">
//             <span className="text-2xl">🇫🇷</span>
//           </button>

//           {/* Dark Mode Toggle */}
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="p-2 rounded-lg hover:bg-gray-100 transition"
//           >
//             {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
//           </button>

//           {/* User Profile Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setDropdownOpen(!dropdownOpen)}
//               className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
//             >
//               <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-semibold">
//                 {user?.prenom?.[0]}{user?.nom?.[0]}
//               </div>
//               <FiChevronDown className="w-4 h-4 text-gray-600" />
//             </button>

//             {/* Dropdown Menu */}
//             {dropdownOpen && (
//               <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
//                 <div className="px-4 py-2 border-b border-gray-100">
//                   <p className="font-medium text-gray-900">{user?.full_name}</p>
//                   <p className="text-sm text-gray-500">{user?.email}</p>
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition"
//                 >
//                   Se déconnecter
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


// frontend/src/components/dashboard/Header.jsx
import React, { useState } from 'react';
import { FiSun, FiMoon, FiChevronDown } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import useThemeStore from '../../store/themeStore';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 sticky top-0 z-30 transition-colors">
      <div className="flex items-center justify-between">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <span>Accueil</span>
          <span>/</span>
          <span className="text-gray-900 dark:text-white font-medium">Tableau de bord</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Langue (à venir) */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <span className="text-2xl">🇫🇷</span>
          </button>

          {/* ✅ DARK MODE TOGGLE */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            title={isDark ? 'Mode clair' : 'Mode sombre'}
          >
            {isDark ? (
              <FiSun className="w-5 h-5 text-yellow-500" />
            ) : (
              <FiMoon className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-semibold">
                {user?.prenom?.[0]}{user?.nom?.[0]}
              </div>
              <FiChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2">
                <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                  <p className="font-medium text-gray-900 dark:text-white">{user?.full_name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                >
                  Se déconnecter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;