// // frontend/src/components/dashboard/StatsCard.jsx
// import React from 'react';

// const StatsCard = ({ title, value, icon: Icon, color = 'blue' }) => {

//   const colorClasses = {
//     blue: 'bg-blue-50 text-blue-600',
//     green: 'bg-green-50 text-green-600',
//   };

//   // Formatage intelligent des durées
//   const formatDuration = (val) => {
//     if (typeof val === 'string' && val.includes('h')) {
//       const hours = parseFloat(val);

//       if (hours < 1) {
//         // Moins d'une heure → afficher en minutes/secondes
//         const minutes = Math.floor(hours * 60);
//         const seconds = Math.floor((hours * 3600) % 60);
//         return seconds > 0
//           ? `${minutes} min ${seconds} s`
//           : `${minutes} min`;
//       }

//       // 1 heure ou plus → garder le format original
//       return val;
//     }

//     return val;
//   };

//   return (
//     <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//       <div className="flex items-start justify-between">
//         <div>
//           <p className="text-sm text-gray-500 mb-1">{title}</p>
//           <p className="text-3xl font-bold text-gray-900">
//             {formatDuration(value)}
//           </p>
//         </div>
//         <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
//           <Icon className="w-6 h-6" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StatsCard;

// frontend/src/components/dashboard/StatsCard.jsx
import React from 'react';

const StatsCard = ({ title, value, icon: Icon, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
  };

  // ✅ FONCTION POUR FORMATER LA DURÉE
  const formatValue = (val) => {
    // Si c'est le titre "DURÉE TOTALE", formater en temps
    if (title === 'DURÉE TOTALE' && typeof val === 'number') {
      const hours = Math.floor(val / 3600);
      const minutes = Math.floor((val % 3600) / 60);
      const seconds = Math.floor(val % 60);

      if (hours > 0) {
        return `${hours} h ${minutes} min`;
      } else if (minutes > 0) {
        return `${minutes} min ${seconds} s`;
      } else {
        return `${seconds} s`;
      }
    }

    // Sinon, retourner la valeur telle quelle
    return val;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatValue(value)}
          </p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;