
import React, { useState } from 'react';
import { ShoppingCart, Download, ShieldCheck, X } from 'lucide-react';
import { Book } from '../types';

const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Prophetic Flow',
    description: 'A comprehensive guide to understanding and operating in the prophetic realm.',
    price: 15.99,
    coverUrl: 'https://picsum.photos/id/119/800/1200',
    isDigital: true
  },
  {
    id: '2',
    title: 'Rivers of Life',
    description: 'Discover how to drink from the presence of God and maintain spiritual vibrancy.',
    price: 12.50,
    coverUrl: 'https://picsum.photos/id/160/800/1200',
    isDigital: true
  },
  {
    id: '3',
    title: 'Dominion Over Darkness',
    description: 'Equipping the believer for spiritual warfare and absolute victory.',
    price: 19.99,
    coverUrl: 'https://picsum.photos/id/175/800/1200',
    isDigital: true
  }
];

const Store: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'payment' | 'success'>('details');

  const handleCheckout = () => {
    setCheckoutStep('payment');
    setTimeout(() => {
      setCheckoutStep('success');
    }, 2000);
  };

  return (
    <div className="pt-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Store & Resources</span>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Equip Your Spirit</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Deepen your walk with Christ through these inspired digital resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MOCK_BOOKS.map((book) => (
            <div key={book.id} className="flex flex-col">
              <div className="aspect-[3/4] mb-8 relative group overflow-hidden rounded-2xl shadow-xl">
                <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => setSelectedBook(book)}
                    className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform"
                  >
                    Quick View
                  </button>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">{book.title}</h3>
              <p className="text-slate-500 mb-4 line-clamp-2">{book.description}</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">${book.price.toFixed(2)}</span>
                <button 
                  onClick={() => setSelectedBook(book)}
                  className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" /> Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Modal */}
      {selectedBook && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => { setSelectedBook(null); setCheckoutStep('details'); }}></div>
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl relative z-10 overflow-hidden">
            <button className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900" onClick={() => { setSelectedBook(null); setCheckoutStep('details'); }}>
              <X className="w-6 h-6" />
            </button>

            {checkoutStep === 'details' && (
              <div className="flex flex-col md:flex-row p-8 gap-8">
                <div className="w-full md:w-1/2 aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                  <img src={selectedBook.coverUrl} className="w-full h-full object-cover" alt={selectedBook.title} />
                </div>
                <div className="w-full md:w-1/2">
                  <h3 className="text-3xl font-bold mb-4">{selectedBook.title}</h3>
                  <div className="flex items-center space-x-2 text-amber-600 font-bold text-lg mb-6">
                    <Download className="w-5 h-5" />
                    <span>Digital Download (PDF)</span>
                  </div>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {selectedBook.description}
                  </p>
                  <div className="text-3xl font-bold text-slate-900 mb-8">${selectedBook.price.toFixed(2)}</div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
                  >
                    Proceed to Payment
                  </button>
                </div>
              </div>
            )}

            {checkoutStep === 'payment' && (
              <div className="p-12 text-center py-32">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-8"></div>
                <h3 className="text-2xl font-bold">Processing Secure Payment...</h3>
                <p className="text-slate-500 mt-2">Please do not close this window.</p>
              </div>
            )}

            {checkoutStep === 'success' && (
              <div className="p-12 text-center py-20">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <ShieldCheck className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Payment Successful!</h3>
                <p className="text-slate-600 mb-10 max-w-sm mx-auto">
                  Your book "{selectedBook.title}" is ready for download. A link has also been sent to your email.
                </p>
                <button 
                  className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold flex items-center mx-auto hover:bg-slate-800 transition-colors"
                  onClick={() => { setSelectedBook(null); setCheckoutStep('details'); }}
                >
                  <Download className="w-5 h-5 mr-3" /> Download Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Store;
