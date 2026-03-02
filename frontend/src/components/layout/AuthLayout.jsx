// export default AuthLayout;


// // frontend/src/components/layout/AuthLayout.jsx
// import React from 'react';
// import logo from '../../assets/logo.png';  // ← IMPORTE TON LOGO
// import { FiMic } from 'react-icons/fi';

// const AuthLayout = ({ children, title, subtitle }) => {
//   return (
//     <div className="min-h-screen flex">
//       {/* PANNEAU GAUCHE */}
//       <div className="hidden lg:flex lg:w-2/5 bg-primary relative overflow-hidden">
//         {/* Forme diagonale bleue claire */}
//         <div className="absolute top-0 right-0 w-64 h-full bg-sky-500 transform skew-x-[-15deg] translate-x-32"></div>

//         {/* Contenu centré */}
//         <div className="relative z-10 flex flex-col items-center justify-center w-full px-12 text-white">
//           {/* Logo et titre */}
//           <div className="text-center mb-8">
//             {/* REMPLACE LE CODE DU LOGO ICI */}
//             <div className="flex items-center justify-center mb-4">
//               <img 
//                 src={logo} 
//                 // alt="ASR Annotation Logo" 
//                 className="w-72 h-72 object-contain"  // Ajuste la taille selon ton logo
//               />
//             </div>

//             {/* <h1 className="font-display text-4xl mb-2">ASR Annotation</h1> */}

//             {/* Slogan */}
//             <p className="text-xl text-center leading-relaxed max-w-md">
//               Chaque annotation compte, chaque voix a son importance.
//             </p>

//           </div>

//         </div>
//       </div>

//       {/* PANNEAU DROIT (reste identique) */}
//       <div className="flex-1 flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
//         <div className="w-full max-w-2xl">
//           <div className="text-center mb-8">
//             <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
//             {subtitle && <p className="text-gray-600">{subtitle}</p>}
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-8">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthLayout;

// frontend/src/components/layout/AuthLayout.jsx
// frontend/src/components/layout/AuthLayout.jsx
import React from 'react';
import logo from '../../assets/logo.png';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* PANNEAU GAUCHE */}
      <div className="hidden lg:flex lg:w-2/5 bg-primary relative overflow-hidden">
        
        {/* Forme diagonale */}
        <div className="absolute top-0 right-0 w-64 h-full bg-sky-500 transform skew-x-[-15deg] translate-x-32"></div>

        {/* Contenu centré */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full px-12 text-white">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <img 
                src={logo}
                alt="Logo"
                className="w-72 h-72 object-contain"
              />
            </div>

            <p className="text-xl text-center leading-relaxed max-w-md">
              Chaque annotation compte, chaque voix a son importance.
            </p>
          </div>
        </div>
      </div>

      {/* PANNEAU DROIT */}
      <div className="flex-1 flex flex-col transition-all duration-300">

        {/* Zone principale comme Dashboard */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
          
          <div className="w-full max-w-2xl">
            
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {title}
              </h2>
              {subtitle && (
                <p className="text-gray-600">{subtitle}</p>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              {children}
            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

export default AuthLayout;