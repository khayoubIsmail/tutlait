// // frontend/src/components/dashboard/StatsCard.jsx
// import React from 'react';

// const StatsCard = ({ title, value, icon: Icon, color = 'blue' }) => {
//   const colorClasses = {
//     blue: 'bg-blue-50 text-blue-600',
//     green: 'bg-green-50 text-green-600',
//   };

//   return (
//     <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//       <div className="flex items-start justify-between">
//         <div>
//           <p className="text-sm text-gray-500 mb-1">{title}</p>
//           <p className="text-3xl font-bold text-gray-900">{value}</p>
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
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
  };

  // Formatage intelligent des durées
  const formatDuration = (val) => {
    if (typeof val === 'string' && val.includes('h')) {
      const hours = parseFloat(val);

      if (hours < 1) {
        // Moins d'une heure → afficher en minutes/secondes
        const minutes = Math.floor(hours * 60);
        const seconds = Math.floor((hours * 3600) % 60);
        return seconds > 0
          ? `${minutes} min ${seconds} s`
          : `${minutes} min`;
      }

      // 1 heure ou plus → garder le format original
      return val;
    }

    return val;
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">
            {formatDuration(value)}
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