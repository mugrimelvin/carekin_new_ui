import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import CustomAlert from '../../components/base/CustomAlert';

const CheckoutPaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderData = location.state || {};
  
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [mpesaNumber, setMpesaNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [cardName, setCardName] = useState('');
  const [processing, setProcessing] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const orderTotal = orderData.total || 3200;

  const handlePayment = () => {
    if (paymentMethod === 'mpesa' && !mpesaNumber) {
      setAlertMessage('Please enter your M-Pesa number');
      setShowAlert(true);
      return;
    }
    
    if (paymentMethod === 'card' && (!cardNumber || !cardExpiry || !cardCVV || !cardName)) {
      setAlertMessage('Please fill in all card details');
      setShowAlert(true);
      return;
    }

    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const orderId = `CK${Math.floor(Math.random() * 100000)}`;
      navigate('/order-confirmation', { 
        state: { 
          orderId,
          orderData,
          paymentMethod 
        } 
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-2.5 flex items-center justify-between"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <button 
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-arrow-left-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>Payment</h1>
        <div className="w-9"></div>
      </div>

      {/* Content */}
      <div className="pt-14 px-4 space-y-4">
        {/* Payment Methods */}
        <div>
          <h2 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Select Payment Method</h2>
          <div className="space-y-2">
            {/* M-Pesa */}
            <button
              onClick={() => setPaymentMethod('mpesa')}
              className="w-full p-3 rounded-xl flex items-center gap-3 cursor-pointer active:scale-95 transition-transform"
              style={{ 
                border: `2px solid ${paymentMethod === 'mpesa' ? '#22C55E' : '#E0E0E0'}`,
                backgroundColor: paymentMethod === 'mpesa' ? '#F0FDF4' : '#FFFFFF'
              }}
            >
              <div 
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                style={{ borderColor: paymentMethod === 'mpesa' ? '#22C55E' : '#E0E0E0' }}
              >
                {paymentMethod === 'mpesa' && (
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#22C55E' }}></div>
                )}
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>M-Pesa</p>
                <p className="text-xs" style={{ color: '#666666' }}>Pay via M-Pesa STK Push</p>
              </div>
              <i className="ri-smartphone-line text-xl" style={{ color: '#22C55E' }}></i>
            </button>

            {/* Card */}
            <button
              onClick={() => setPaymentMethod('card')}
              className="w-full p-3 rounded-xl flex items-center gap-3 cursor-pointer active:scale-95 transition-transform"
              style={{ 
                border: `2px solid ${paymentMethod === 'card' ? '#3B82F6' : '#E0E0E0'}`,
                backgroundColor: paymentMethod === 'card' ? '#EFF6FF' : '#FFFFFF'
              }}
            >
              <div 
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                style={{ borderColor: paymentMethod === 'card' ? '#3B82F6' : '#E0E0E0' }}
              >
                {paymentMethod === 'card' && (
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#3B82F6' }}></div>
                )}
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Credit/Debit Card</p>
                <p className="text-xs" style={{ color: '#666666' }}>Visa, Mastercard accepted</p>
              </div>
              <i className="ri-bank-card-line text-xl" style={{ color: '#3B82F6' }}></i>
            </button>

            {/* Bank Transfer */}
            <button
              onClick={() => setPaymentMethod('bank')}
              className="w-full p-3 rounded-xl flex items-center gap-3 cursor-pointer active:scale-95 transition-transform"
              style={{ 
                border: `2px solid ${paymentMethod === 'bank' ? '#9C27B0' : '#E0E0E0'}`,
                backgroundColor: paymentMethod === 'bank' ? '#F3E5F5' : '#FFFFFF'
              }}
            >
              <div 
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                style={{ borderColor: paymentMethod === 'bank' ? '#9C27B0' : '#E0E0E0' }}
              >
                {paymentMethod === 'bank' && (
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#9C27B0' }}></div>
                )}
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Bank Transfer</p>
                <p className="text-xs" style={{ color: '#666666' }}>Direct bank transfer</p>
              </div>
              <i className="ri-bank-line text-xl" style={{ color: '#9C27B0' }}></i>
            </button>
          </div>
        </div>

        {/* Payment Details */}
        {paymentMethod === 'mpesa' && (
          <div>
            <h2 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>M-Pesa Details</h2>
            <input 
              type="tel"
              placeholder="M-Pesa Number (e.g., 0712345678)"
              value={mpesaNumber}
              onChange={(e) => setMpesaNumber(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl text-sm border"
              style={{ borderColor: '#E0E0E0' }}
            />
            <p className="text-xs mt-2" style={{ color: '#666666' }}>
              You will receive an STK push on your phone to complete the payment
            </p>
          </div>
        )}

        {paymentMethod === 'card' && (
          <div>
            <h2 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Card Details</h2>
            <div className="space-y-3">
              <input 
                type="text"
                placeholder="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                maxLength={19}
                className="w-full px-4 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: '#E0E0E0' }}
              />
              <input 
                type="text"
                placeholder="Cardholder Name"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: '#E0E0E0' }}
              />
              <div className="flex gap-3">
                <input 
                  type="text"
                  placeholder="MM/YY"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  maxLength={5}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm border"
                  style={{ borderColor: '#E0E0E0' }}
                />
                <input 
                  type="text"
                  placeholder="CVV"
                  value={cardCVV}
                  onChange={(e) => setCardCVV(e.target.value)}
                  maxLength={3}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm border"
                  style={{ borderColor: '#E0E0E0' }}
                />
              </div>
            </div>
          </div>
        )}

        {paymentMethod === 'bank' && (
          <div 
            className="bg-blue-50 rounded-xl p-4"
            style={{ borderLeft: '4px solid #3B82F6' }}
          >
            <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>Bank Transfer Instructions</h3>
            <div className="space-y-1 text-xs" style={{ color: '#666666' }}>
              <p><strong>Bank:</strong> Equity Bank</p>
              <p><strong>Account Name:</strong> CareKin Marketplace</p>
              <p><strong>Account Number:</strong> 0123456789</p>
              <p><strong>Reference:</strong> Your Order ID</p>
            </div>
            <p className="text-xs mt-3" style={{ color: '#EF4444' }}>
              Please complete the transfer and upload proof of payment
            </p>
          </div>
        )}

        {/* Order Summary */}
        <div 
          className="bg-white rounded-xl p-4"
          style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
        >
          <h2 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm" style={{ color: '#666666' }}>Subtotal</span>
              <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>KES {(orderTotal - 200).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm" style={{ color: '#666666' }}>Delivery</span>
              <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>KES 200</span>
            </div>
            <div 
              className="border-t pt-2 flex justify-between"
              style={{ borderColor: '#F0F0F0' }}
            >
              <span className="text-base font-bold" style={{ color: '#003F7F' }}>Total</span>
              <span className="text-base font-bold" style={{ color: '#FF1493' }}>KES {orderTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Security Badge */}
        <div className="flex items-center justify-center gap-2 py-2">
          <i className="ri-shield-check-line text-base" style={{ color: '#22C55E' }}></i>
          <span className="text-xs" style={{ color: '#666666' }}>Secure Payment</span>
        </div>
      </div>

      {/* Pay Button */}
      <div 
        className="fixed bottom-0 left-0 right-0 bg-white px-4 py-3"
        style={{ boxShadow: '0 -1px 3px rgba(0,0,0,0.1)' }}
      >
        <button 
          onClick={handlePayment}
          disabled={processing}
          className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
          style={{ 
            backgroundColor: processing ? '#CCCCCC' : '#FF1493',
            opacity: processing ? 0.7 : 1
          }}
        >
          {processing ? (
            <span className="flex items-center justify-center gap-2">
              <i className="ri-loader-4-line animate-spin"></i>
              Processing...
            </span>
          ) : (
            `Pay KES ${orderTotal.toLocaleString()}`
          )}
        </button>
      </div>

      {showAlert && (
        <CustomAlert
          type="warning"
          message={alertMessage}
          onClose={() => setShowAlert(false)}
        />
      )}
    </div>
  );
};

export default CheckoutPaymentPage;
