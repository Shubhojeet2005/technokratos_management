import { useState } from 'react';
import PayPalButton from './components/PayPalButton';
import './App.css'; // Make sure your styles are imported

export default function TShirtPage() {
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const tshirtPrice = "25"; // Set your price here

  const handlePaymentSuccess = (details) => {
    console.log('Payment completed:', details);
    setPaymentCompleted(true);
    // Here you would typically send the transaction details to your backend
  };

  const handlePaymentError = (err) => {
    console.error('Payment error:', err);
    alert('Payment failed. Please try again.');
  };

  return (
    <div className='cover'>
    <div className="tshirt-container">
      <h2>Technokratos T-Shirt</h2>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWdjzXUTotqhzBPLEOfpJNm96pjbsFTaBc3w&s" 
        alt="Technokratos T-Shirt" 
        className="tshirt-image"
      />
      <p className="price">Price: ${tshirtPrice}</p>
      
      {!paymentCompleted ? (
        <div className="payment-container">
          <PayPalButton 
            amount={tshirtPrice}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
          />
        </div>
      ) : (
        <div className="success-message">
          <h3>Thank you for your purchase!</h3>
          <p>Your order is being processed.</p>
        </div>
      )}
    </div>
    </div>
  );
}