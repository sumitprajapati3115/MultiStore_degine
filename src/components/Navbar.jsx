import { useState, useEffect } from 'react';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar({ onHomeClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart, setIsCartOpen } = useCart();

  // Calculate total items in cart
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Companies', href: '#companies' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-40 transition-all duration-300 border-b ${
        isScrolled 
          ? 'py-2 bg-bg/95 backdrop-blur-xl border-glassBorder shadow-lg' 
          : 'py-4 bg-bg/80 backdrop-blur-md border-glassBorder'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        
        {/* Logo */}
        <a 
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onHomeClick();
          }}
          className="font-head text-2xl font-black bg-gradient-to-r from-alpha via-fresh to-green bg-clip-text text-transparent tracking-wide cursor-pointer"
        >
          Multi<span className="italic">Store</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  onClick={() => onHomeClick()} // Reset product view if clicking a link
                  className="relative text-textMuted font-medium px-3 py-2 text-sm tracking-wide transition-colors hover:text-textMain group"
                >
                  {link.name}
                  {/* Underline Animation */}
                  <span className="absolute bottom-0 left-1/2 right-1/2 h-[2px] bg-gradient-to-r from-alpha to-fresh rounded-full transition-all duration-300 group-hover:left-3 group-hover:right-3"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons (Cart & Login) */}
        <div className="hidden lg:flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative p-2.5 bg-glass rounded-xl border border-glassBorder text-textMain hover:bg-alpha/15 hover:border-alpha hover:text-alpha transition-all duration-300"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-alpha text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-lg">
                {cartCount}
              </span>
            )}
          </button>
          
          <button className="flex items-center gap-2 bg-gradient-to-r from-alpha to-[#e85520] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-[0_4px_20px_rgba(255,107,53,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,107,53,0.5)]">
            <User size={18} />
            Login
          </button>
        </div>

        {/* Mobile Menu Toggle & Mobile Cart */}
        <div className="flex lg:hidden items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative p-2 bg-glass rounded-lg border border-glassBorder text-textMain"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-alpha text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-textMain focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div 
        className={`lg:hidden absolute top-full left-0 w-full bg-bg2 border-b border-glassBorder transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-80 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col items-center gap-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onHomeClick();
                }}
                className="text-textMuted hover:text-alpha font-medium transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <button className="flex items-center gap-2 mt-2 bg-gradient-to-r from-alpha to-[#e85520] text-white px-6 py-2 rounded-xl font-semibold text-sm">
              <User size={18} />
              Login
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}