// // frontend/src/components/dashboard/MyAnnotationsTable.jsx
// import React, { useState } from 'react';
// import { FiEdit2, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';

// const MyAnnotationsTable = ({ annotations, onEdit, onDelete }) => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   const totalPages = Math.ceil(annotations.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentData = annotations.slice(startIndex, endIndex);

//   const getBadgeColor = (type) => {
//     return type === 'audio_to_text' 
//       ? 'bg-orange-100 text-orange-800' 
//       : 'bg-red-100 text-red-800';
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-100">
//       <div className="p-6 border-b border-gray-100">
//         <h3 className="text-lg font-semibold text-gray-900">Mes annotations</h3>
//         <p className="text-sm text-gray-500">Retrouvez vos enregistrements récents.</p>
//       </div>

//       {/* Onglets */}
//       <div className="border-b border-gray-100">
//         <div className="px-6">
//           <button className="px-4 py-3 text-sm font-medium text-accent border-b-2 border-accent">
//             Annotations
//           </button>
//         </div>
//       </div>

//       {annotations.length === 0 ? (
//         <div className="p-12 text-center">
//           <p className="text-gray-500">Aucune annotation.</p>
//         </div>
//       ) : (
//         <>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b border-gray-100">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Rang
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     <div className="flex items-center gap-1">
//                       Utilisateur
//                       <FiChevronDown className="w-4 h-4" />
//                     </div>
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Type
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Points
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Durée
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-100">
//                 {currentData.map((annotation, index) => (
//                   <tr key={annotation.id} className="hover:bg-gray-50 transition">
//                     {/* Rang */}
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="text-sm text-gray-900">{startIndex + index + 1}</span>
//                     </td>

//                     {/* Utilisateur */}
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center gap-3">
//                         <div className="flex items-center gap-2">
//                           {/* Icône edit/delete */}
//                           <button
//                             onClick={() => onEdit(annotation)}
//                             className="p-1 text-gray-400 hover:text-accent transition"
//                             title="Modifier"
//                           >
//                             <FiEdit2 className="w-4 h-4" />
//                           </button>
//                           <button
//                             onClick={() => onDelete(annotation)}
//                             className="p-1 text-gray-400 hover:text-red-600 transition"
//                             title="Supprimer"
//                           >
//                             <FiTrash2 className="w-4 h-4" />
//                           </button>
//                         </div>
//                         <p className="text-sm font-medium text-gray-900">
//                           {annotation.user_name}
//                         </p>
//                       </div>
//                     </td>

//                     {/* Type */}
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className={`text-xs px-2 py-1 rounded-full font-medium ${getBadgeColor(annotation.annotation_type)}`}>
//                         {annotation.annotation_type === 'audio_to_text' 
//                           ? 'Contributeur du recherche' 
//                           : 'Contributeur de recherche'}
//                       </span>
//                     </td>

//                     {/* Points */}
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="text-sm font-semibold text-gray-900">
//                         {Math.floor(annotation.time_spent * 10)}
//                       </span>
//                     </td>

//                     {/* Durée */}
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="text-sm text-gray-600">
//                         {Math.floor(annotation.time_spent / 60)} h {Math.floor(annotation.time_spent % 60)} min
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Footer avec pagination */}
//           <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
//             <div className="text-sm text-gray-500">
//               Total : {annotations.length}
//             </div>

//             <div className="flex items-center gap-4">
//               {/* Boutons pagination */}
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
//                   disabled={currentPage === 1}
//                   className="px-3 py-1 text-sm rounded border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   Précédent
//                 </button>
//                 <span className="px-3 py-1 text-sm">
//                   Page {currentPage} / {totalPages}
//                 </span>
//                 <button
//                   onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
//                   disabled={currentPage === totalPages}
//                   className="px-3 py-1 text-sm rounded border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   Suivant
//                 </button>
//               </div>

//               {/* Sélecteur items par page */}
//               <div className="flex items-center gap-2 text-sm">
//                 <span className="text-gray-500">Par page :</span>
//                 <select
//                   value={itemsPerPage}
//                   onChange={(e) => {
//                     setItemsPerPage(Number(e.target.value));
//                     setCurrentPage(1);
//                   }}
//                   className="border border-gray-300 rounded px-2 py-1"
//                 >
//                   <option value={10}>10</option>
//                   <option value={20}>20</option>
//                   <option value={50}>50</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default MyAnnotationsTable;




// frontend/src/components/dashboard/MyAnnotationsTable.jsx
import React, { useState } from 'react';
import { FiEdit2, FiTrash2, FiChevronDown } from 'react-icons/fi';

const MyAnnotationsTable = ({ annotations, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const totalPages = Math.ceil(annotations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = annotations.slice(startIndex, endIndex);

  const getBadgeColor = (type) => {
    return type === 'audio_to_text'
      ? 'bg-orange-100 text-orange-800'
      : 'bg-red-100 text-red-800';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Mes annotations</h3>
        <p className="text-sm text-gray-500">Retrouvez vos enregistrements récents.</p>
      </div>

      {/* Onglets */}
      <div className="border-b border-gray-100">
        <div className="px-6">
          <button className="px-4 py-3 text-sm font-medium text-accent border-b-2 border-accent">
            Annotations
          </button>
        </div>
      </div>

      {annotations.length === 0 ? (
        <div className="p-12 text-center">
          <p className="text-gray-500">Aucune annotation.</p>
        </div>
      ) : (
        <>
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
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Type
                  </th>
                  {/* ✅ AJOUT TEXTE */}
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Texte Annoté
                  </th>
                  {/* ✅ AJOUT AUDIO */}
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Audio
                  </th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Points
                  </th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Durée
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {currentData.map((annotation, index) => {

                  // ✅ LOGIQUE TEXTE
                  const texte = annotation.annotation_type === 'audio_to_text'
                    ? annotation.annotated_text
                    : annotation.text_sample?.content;

                  // ✅ LOGIQUE AUDIO
                  const audioPath = annotation.annotation_type === 'audio_to_text'
                    ? annotation.audio_sample?.file_path
                    : annotation.annotated_audio;

                  return (
                    <tr key={annotation.id} className="hover:bg-gray-50 transition">

                      {/* Rang */}
                      <td className="px-6 py-4">
                        {startIndex + index + 1}
                      </td>

                      {/* Utilisateur + Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex gap-2">
                            {/* <button
                              onClick={() => onEdit(annotation)}
                              className="p-1 text-gray-400 hover:text-accent"
                            >
                              <FiEdit2 className="w-4 h-4" />
                            </button> */}
                            <button
                              onClick={() => onDelete(annotation)}
                              className="p-1 text-gray-400 hover:text-red-600"
                            >
                              <FiTrash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="text-sm font-medium text-gray-900">
                            {annotation.user_name}
                          </span>
                        </div>
                      </td>

                      {/* Type */}
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${getBadgeColor(annotation.annotation_type)}`}>
                          {annotation.annotation_type_display}
                        </span>
                      </td>

                      {/* ✅ Texte Annoté */}
                      <td className="px-6 py-4">
                        <div dir="rtl" className="text-right max-w-xs truncate">
                          {texte || '-'}
                        </div>
                      </td>

                      {/* ✅ Audio */}
                      <td className="px-6 py-4">
                        {audioPath ? (
                          <a
                            href={`http://127.0.0.1:8000${audioPath}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:underline flex items-center gap-1"
                          >
                            🔊 Écouter
                          </a>
                        ) : '-'}
                      </td>

                      {/* Points */}
                      <td className="px-6 py-4">
                        {Math.floor(annotation.time_spent * 10)}
                      </td>

                      {/* Durée */}
                      <td className="px-6 py-4">
                        {Math.floor(annotation.time_spent / 60)} h {Math.floor(annotation.time_spent % 60)} min
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination originale intacte */}
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Total : {annotations.length}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm rounded border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                >
                  Précédent
                </button>

                <span className="px-3 py-1 text-sm">
                  Page {currentPage} / {totalPages}
                </span>

                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 text-sm rounded border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                >
                  Suivant
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">Par page :</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="border border-gray-300 rounded px-2 py-1"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MyAnnotationsTable;