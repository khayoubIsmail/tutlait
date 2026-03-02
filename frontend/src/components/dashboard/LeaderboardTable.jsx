// // frontend/src/components/dashboard/LeaderboardTable.jsx
// import React, { useState } from 'react';
// import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

// const LeaderboardTable = ({ leaderboard, currentUserId }) => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   const totalPages = Math.ceil(leaderboard.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentData = leaderboard.slice(startIndex, endIndex);

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-100">
//       <div className="p-6 border-b border-gray-100">
//         <h3 className="text-lg font-semibold text-gray-900">Classement</h3>
//         <p className="text-sm text-gray-500">Classement par points.</p>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gray-50 border-b border-gray-100">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Rang
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Utilisateur
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Points
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Durée
//               </th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-100">
//             {currentData.map((user) => {
//               const isCurrentUser = user.user_id === currentUserId;

//               return (
//                 <tr
//                   key={user.user_id}
//                   className={`${
//                     isCurrentUser ? 'bg-yellow-50' : 'hover:bg-gray-50'
//                   } transition`}
//                 >
//                   {/* Rang */}
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <div className="flex items-center gap-2">
//                       <span className={`text-2xl ${user.rank <= 3 ? '' : 'hidden'}`}>
//                         {user.rank === 1 && '🥇'}
//                         {user.rank === 2 && '🥈'}
//                         {user.rank === 3 && '🥉'}
//                       </span>
//                       <span className="text-sm font-medium text-gray-900">{user.rank}</span>
//                     </div>
//                   </td>

//                   {/* Utilisateur */}
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <div className="flex items-center gap-3">
//                       <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-sm font-semibold">
//                         {user.full_name?.split(' ').map(n => n[0]).join('')}
//                       </div>
//                       <div>
//                         <p className="text-sm font-medium text-gray-900">
//                           {user.full_name}
//                           {isCurrentUser && (
//                             <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
//                               Vous
//                             </span>
//                           )}
//                         </p>
//                       </div>
//                     </div>
//                   </td>

//                   {/* Points */}
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm font-semibold text-gray-900">
//                       {user.total_annotations * 100}
//                     </span>
//                   </td>

//                   {/* Durée */}
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm text-gray-600">
//                       {user.total_time_hours} h {((user.total_time_hours % 1) * 60).toFixed(0)} min
//                     </span>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
//         <p className="text-sm text-gray-500">
//           Page {currentPage} / {totalPages}
//         </p>
//         <div className="flex gap-2">
//           <button
//             onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
//             disabled={currentPage === 1}
//             className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
//           >
//             <FiChevronLeft className="w-5 h-5" />
//           </button>
//           <button
//             onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
//             disabled={currentPage === totalPages}
//             className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
//           >
//             <FiChevronRight className="w-5 h-5" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LeaderboardTable;



// frontend/src/components/dashboard/LeaderboardTable.jsx
import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const LeaderboardTable = ({ leaderboard, currentUserId }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(leaderboard.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = leaderboard.slice(startIndex, endIndex);

  // ✅ Formatage intelligent des durées (comme StatsCard)
  const formatDuration = (hours) => {
    if (!hours || hours === 0) return '0 min';

    if (hours < 1) {
      const minutes = Math.floor(hours * 60);
      const seconds = Math.floor((hours * 3600) % 60);
      return seconds > 0
        ? `${minutes} min ${seconds} s`
        : `${minutes} min`;
    }

    const wholeHours = Math.floor(hours);
    const minutes = Math.floor((hours % 1) * 60);

    return minutes > 0
      ? `${wholeHours} h ${minutes} min`
      : `${wholeHours} h`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Classement</h3>
        {/* <p className="text-sm text-gray-500">Classement par points.</p> */}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                Rang
              </th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                Utilisateur
              </th>
              {/* <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                Points
              </th> */}
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                Durée
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {currentData.map((user) => {
              const isCurrentUser = user.user_id === currentUserId;

              return (
                <tr
                  key={user.user_id}
                  className={`${//-
                    isCurrentUser ? 'bg-yellow-50' : 'hover:bg-gray-50'
                  } transition`}
                >
                  {/* Rang */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl ${user.rank <= 3 ? '' : 'hidden'}`}>
                        {user.rank === 1 && '🥇'}
                        {user.rank === 2 && '🥈'}
                        {user.rank === 3 && '🥉'}
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        {user.rank}
                      </span>
                    </div>
                  </td>

                  {/* Utilisateur */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-sm font-semibold">
                        {user.full_name?.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {user.full_name}
                          {isCurrentUser && (
                            <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                              Vous
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Points */}
                  {/* <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-gray-900">
                      {user.total_annotations * 100}
                    </span>
                  </td> */}

                  {/* ✅ Durée formatée intelligemment */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">
                      {formatDuration(user.total_time_hours)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Page {currentPage} / {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 transition"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 transition"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardTable;