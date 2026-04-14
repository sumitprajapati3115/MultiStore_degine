import { useCart } from '../context/CartContext';
import { useToast } from './ToastContext';
import { ShoppingBag, X, Minus, Plus, Trash2, Lock } from 'lucide-react';

export default function CartSidebar() {
  const { cart, updateQty, clearCart, isCartOpen, setIsCartOpen } = useCart();
  const { showToast } = useToast();
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleCheckout = () => {
    showToast('🎉 Order placed successfully! Thank you for shopping at MultiStore.', '#00b894');
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[2000] transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`fixed top-0 right-0 h-full w-full md:w-[440px] bg-bg2 border-l border-glassBorder z-[2001] transition-transform duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-glassBorder flex justify-between items-center">
          <h3 className="font-head text-2xl font-bold flex items-center gap-2"><ShoppingBag className="text-alpha" /> Your Cart</h3>
          <button onClick={() => setIsCartOpen(false)} className="w-10 h-10 flex items-center justify-center bg-glass border border-glassBorder rounded-xl text-textMain hover:bg-alpha/15 hover:border-alpha hover:text-alpha transition-all">
            <X size={20} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-textMuted">
              <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
              <p>Your cart is empty</p>
              <small className="block mt-2 text-sm">Add products to get started!</small>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.key} className="bg-glass border border-glassBorder rounded-[14px] p-4 mb-3.5 flex gap-3.5 items-center animate-[fadeInUp_0.3s_ease]">
                <div className="text-4xl w-[50px] text-center shrink-0">{item.icon}</div>
                <div className="flex-1">
                  <div className="font-semibold text-[0.95rem] mb-1">{item.name}</div>
                  <div className="text-[0.8rem] text-textMuted mb-1">{item.company}</div>
                  <div className="text-[0.8rem] text-textMuted">Size: {item.size}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => updateQty(item.key, -1)} className="w-7 h-7 flex items-center justify-center bg-white/5 border border-glassBorder rounded-lg text-textMain hover:bg-alpha/15 hover:border-alpha hover:text-alpha transition-all"><Minus size={14} /></button>
                    <span className="font-semibold text-[0.95rem] min-w-[24px] text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.key, 1)} className="w-7 h-7 flex items-center justify-center bg-white/5 border border-glassBorder rounded-lg text-textMain hover:bg-alpha/15 hover:border-alpha hover:text-alpha transition-all"><Plus size={14} /></button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-alpha text-base">₹{(item.price * item.qty).toLocaleString()}</div>
                  <div className="text-[0.78rem] text-textMuted mt-1">₹{item.price.toLocaleString()} each</div>
                  <button onClick={() => updateQty(item.key, -item.qty)} className="mt-2 p-1 text-textMuted hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 px-6 border-t border-glassBorder">
            <div className="flex justify-between items-center mb-4">
              <span className="text-textMuted text-[0.95rem]">Total Amount</span>
              <span className="font-head text-2xl font-bold text-alpha">₹{total.toLocaleString()}</span>
            </div>
            <button onClick={handleCheckout} className="w-full bg-gradient-to-br from-alpha to-[#e85520] text-white p-4 rounded-xl font-bold text-base shadow-[0_6px_30px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(255,107,53,0.6)] transition-all flex items-center justify-center gap-2">
              <Lock size={18} /> Secure Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}