import React from 'react';
import { X } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, onConfirmPayment, paymentDetails }) => {
  if (!isOpen) return null;

  const { product, formData } = paymentDetails;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-popup">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur rounded-full text-slate-500 hover:bg-white hover:text-slate-900 transition-all"
        >
          <X size={20} />
        </button>
        
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Instruksi Pembayaran</h3>

          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-blue-700 font-medium">Total Pembayaran:</p>
            <p className="text-2xl font-bold text-blue-800">Rp {product.price}</p>
          </div>

          <div className="space-y-6">
            {/* Bank Transfer */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">Bank Transfer</h4>
              <p className="text-sm text-gray-600">BCA: <span className="font-medium text-gray-900">066155920</span></p>
              <p className="text-sm text-gray-600">A.N. <span className="font-medium text-gray-900">Mohammad Iqbal Alhafizh</span></p>
            </div>

            {/* QRIS */}
            <div className="border border-gray-200 rounded-lg p-4 text-center">
              <h4 className="font-semibold text-gray-800 mb-2">Pembayaran Instan / QRIS</h4>
              <img 
                src="/images/qris-smi.jpeg" // Placeholder for QRIS image
                alt="QRIS Code" 
                className="mx-auto w-48 h-48 object-contain mt-4 mb-6" 
              />
              <p className="text-xs text-gray-500 mt-4">
                Silakan lakukan pembayaran ke nomor rekening di atas Atau Lakukan Pembayaran 
                Secara Instan dengan Scan Code QR tersebut. Setelah transfer, klik tombol di 
                bawah untuk konfirmasi. Admin akan memverifikasi dalam 1x24 jam.
              </p>
            </div>
          </div>

          <button
            onClick={() => onConfirmPayment(formData, product)}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors mt-8"
          >
            Saya Sudah Bayar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
