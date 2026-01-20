interface CancelAppointmentModalProps {
  onConfirm: () => void;
  onClose: () => void;
}

const CancelAppointmentModal = ({ onConfirm, onClose }: CancelAppointmentModalProps) => {
  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose}></div>
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FFEBEE' }}>
            <i className="ri-error-warning-line text-3xl" style={{ color: '#F44336' }}></i>
          </div>
          <h3 className="text-xl font-bold mb-2" style={{ color: '#003F7F' }}>
            Cancel Appointment?
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Are you sure you want to cancel this appointment? This action cannot be undone.
          </p>
        </div>
        <div className="space-y-3">
          <button
            onClick={onConfirm}
            className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ backgroundColor: '#F44336' }}
          >
            Yes, Cancel
          </button>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-full text-sm font-semibold border cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ borderColor: '#E0E0E0', color: '#666666', backgroundColor: 'transparent' }}
          >
            No, Keep It
          </button>
        </div>
      </div>
    </>
  );
};

export default CancelAppointmentModal;
