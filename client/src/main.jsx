import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#282328',
                color: '#FFFDF9',
                borderRadius: '12px',
                padding: '14px 20px',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              },
              success: {
                iconTheme: {
                  primary: '#C7A46A',
                  secondary: '#FFFDF9',
                },
              },
              error: {
                iconTheme: {
                  primary: '#702C46',
                  secondary: '#FFFDF9',
                },
              },
            }}
          />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
