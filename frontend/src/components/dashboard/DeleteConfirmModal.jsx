// // frontend/src/components/dashboard/DeleteConfirmModal.jsx
// import React, { useState } from 'react';
// import { FiAlertTriangle } from 'react-icons/fi';
// import Button from '../common/Button';
// import Select from '../common/Select';

// const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, loading }) => {
//   const [reason, setReason] = useState('');
//   const [details, setDetails] = useState('');

//   if (!isOpen) return null;

//   const handleConfirm = () => {
//     if (!reason) {
//       alert('Veuillez sélectionner une raison');
//       return;
//     }
//     onConfirm(reason, details);
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl max-w-md w-full p-6">
//         <div className="flex flex-col items-center text-center">
//           <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
//             <FiAlertTriangle className="w-8 h-8 text-red-600" />
//           </div>

//           <h3 className="text-xl font-bold text-gray-900 mb-2">
//             Demander la suppression ?
//           </h3>

//           <p className="text-gray-600 mb-6">
//             Veuillez indiquer la raison de suppression. Votre demande sera examinée par un administrateur.
//           </p>

//           {/* Raison */}
//           <Select
//             label="Raison de suppression"
//             name="reason"
//             value={reason}
//             onChange={(e) => setReason(e.target.value)}
//             options={[
//               { value: 'confidential', label: 'Informations confidentielles' },
//               { value: 'error', label: 'Annotation incorrecte' }
//             ]}
//             required
//           />

//           {/* Détails optionnels */}
//           <div className="w-full mt-4">
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Détails (optionnel)
//             </label>
//             <textarea
//               value={details}
//               onChange={(e) => setDetails(e.target.value)}
//               placeholder="Ajoutez des détails si nécessaire..."
//               className="w-full px-3 py-2 border rounded-lg resize-none"
//               rows={3}
//             />
//           </div>

//           <div className="flex gap-3 w-full mt-6">
//             <Button
//               type="button"
//               variant="secondary"
//               onClick={onClose}
//               fullWidth
//             >
//               Annuler
//             </Button>
//             <Button
//               type="button"
//               onClick={handleConfirm}
//               loading={loading}
//               fullWidth
//               className="bg-red-600 hover:bg-red-700"
//             >
//               Envoyer la demande
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DeleteConfirmModal;

// frontend/src/components/dashboard/DeleteConfirmModal.jsx
import React, { useState } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import Button from '../common/Button';
import Select from '../common/Select';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, loading }) => {
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (!reason) {
      alert('Veuillez sélectionner une raison');
      return;
    }
    onConfirm(reason, details);  // ✅ PASSER reason ET details
  };

  const handleClose = () => {
    setReason('');
    setDetails('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
            <FiAlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Demander la suppression ?
          </h3>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Veuillez indiquer la raison de suppression. Votre demande sera examinée par un administrateur.
          </p>

          {/* Raison */}
          <div className="w-full mb-4">
            <Select
              label="Raison de suppression"
              name="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              options={[
                { value: 'confidential', label: 'Informations confidentielles' },
                { value: 'error', label: 'Annotation incorrecte' }
              ]}
              placeholder="Sélectionner"
              required
            />
          </div>

          {/* Détails optionnels */}
          <div className="w-full mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-left">
              Détails (optionnel)
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Ajoutez des détails si nécessaire..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                       focus:outline-none focus:ring-2 focus:ring-accent resize-none"
              rows={3}
            />
          </div>

          <div className="flex gap-3 w-full">
            <Button
              type="button"
              variant="secondary"
              onClick={handleClose}
              fullWidth
              disabled={loading}
            >
              Annuler
            </Button>
            <Button
              type="button"
              onClick={handleConfirm}
              loading={loading}
              fullWidth
              className="bg-red-600 hover:bg-red-700"
            >
              Envoyer la demande
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;