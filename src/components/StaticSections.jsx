import { useState } from 'react';
import Reveal from './Reveal';
import { useToast } from './ToastContext';
import { Edit2, Trash2 } from 'lucide-react';
// ─── HERO SECTION ────────────────────────────────────────────────────────
export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-bg">
      <div className="hero-canvas absolute inset-0"></div>
      <div className="absolute w-[400px] h-[400px] bg-alpha/10 rounded-full blur-[80px] animate-float top-[10%] -left-[10%]"></div>
      <div className="absolute w-[350px] h-[350px] bg-green/10 rounded-full blur-[80px] animate-float bottom-[10%] -right-[5%]" style={{ animationDelay: '-3s' }}></div>
      <div className="absolute w-[300px] h-[300px] bg-fresh/10 rounded-full blur-[80px] animate-float top-[50%] left-[60%]" style={{ animationDelay: '-1.5s' }}></div>
      
      <div className="container relative z-10 text-center px-4">
        <div className="inline-flex items-center gap-2 bg-glass border border-glassBorder px-5 py-2 rounded-full text-[0.85rem] text-textMuted mb-7 backdrop-blur-md animate-[fadeInDown_0.8s_ease_both]">
          <span className="w-2 h-2 rounded-full bg-fresh animate-pulse-glow"></span>
          5 Premium Brands · 50+ Products
        </div>
        <h1 className="font-head text-[clamp(2.5rem,7vw,5.5rem)] font-black leading-[1.1] mb-6 animate-[fadeInUp_0.8s_0.2s_ease_both]">
          <span className="bg-gradient-to-br from-white to-alpha bg-clip-text text-transparent">Shop the Best</span><br />
          <span className="bg-gradient-to-br from-fresh to-green bg-clip-text text-transparent">Multi-Brand Store</span>
        </h1>
        <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-textMuted max-w-[600px] mx-auto mb-10 leading-[1.7] animate-[fadeInUp_0.8s_0.4s_ease_both]">
          Discover premium products from Alpha Oil, FreshCare, GreenLife, RoyalFood & MaxTrade — all in one stunning marketplace.
        </p>
        <div className="flex gap-4 justify-center flex-wrap animate-[fadeInUp_0.8s_0.6s_ease_both]">
          <a href="#companies" className="bg-gradient-to-br from-alpha to-alphaDark text-white px-9 py-4 rounded-xl font-bold flex items-center gap-2.5 transition-all shadow-[0_6px_30px_rgba(255,107,53,0.4)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(255,107,53,0.6)]">
            <i className="fas fa-rocket"></i> Explore Products
          </a>
          <a href="#about" className="bg-glass border border-glassBorder text-textMain px-9 py-4 rounded-xl font-semibold flex items-center gap-2.5 transition-all backdrop-blur-md hover:bg-white/10 hover:border-white/25 hover:-translate-y-1">
            <i className="fas fa-info-circle"></i> Learn More
          </a>
        </div>
        <div className="flex justify-center gap-12 flex-wrap mt-[70px] animate-[fadeInUp_0.8s_0.8s_ease_both]">
          <div className="text-center"><div className="font-head text-4xl font-black bg-gradient-to-br from-alpha to-fresh bg-clip-text text-transparent">10+</div><div className="text-[0.85rem] text-textMuted mt-1 tracking-[1px] uppercase">Companies</div></div>
          <div className="text-center"><div className="font-head text-4xl font-black bg-gradient-to-br from-alpha to-fresh bg-clip-text text-transparent">500+</div><div className="text-[0.85rem] text-textMuted mt-1 tracking-[1px] uppercase">Products</div></div>
          <div className="text-center"><div className="font-head text-4xl font-black bg-gradient-to-br from-alpha to-fresh bg-clip-text text-transparent">10K+</div><div className="text-[0.85rem] text-textMuted mt-1 tracking-[1px] uppercase">Customers</div></div>
          <div className="text-center"><div className="font-head text-4xl font-black bg-gradient-to-br from-alpha to-fresh bg-clip-text text-transparent">4.9★</div><div className="text-[0.85rem] text-textMuted mt-1 tracking-[1px] uppercase">Rating</div></div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-textMuted text-[0.8rem] animate-bounce-slow z-10">
        <div className="w-[1px] h-[50px] bg-gradient-to-b from-transparent to-textMuted"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}

// ─── HOME SEARCH (UPDATED WITH LIVE DROPDOWN) ───────────────────────────
export function HomeSearchSection({ onCompanySelect, companies = [] }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    const q = e.target.value;
    setQuery(q);
    
    if (!q.trim()) {
      setResults([]);
      return;
    }

    const matched = [];
    companies.forEach(c => {
      c.products_list.forEach(p => {
        // Name, description ya company name match kare
        if (
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.desc.toLowerCase().includes(q.toLowerCase()) ||
          c.name.toLowerCase().includes(q.toLowerCase())
        ) {
          matched.push({ p, c });
        }
      });
    });
    setResults(matched);
  };

  return (
    <div id="home-search-section" className="bg-bg3 py-[60px]">
      <div className="container mx-auto px-4">
        <Reveal className="bg-glass border border-glassBorder rounded-[20px] p-10 text-center backdrop-blur-md max-w-3xl mx-auto">
          <h4 className="font-head text-[1.8rem] font-black mb-3">
  Search Across <span className="bg-gradient-to-br from-alpha to-fresh bg-clip-text text-transparent">All Companies</span>
</h4>
          <p className="text-textMuted mb-6">Find any product instantly from all brands</p>
          
          <div className="relative w-full max-w-[600px] mx-auto z-50">
            <i className="fas fa-search absolute left-5 top-[28px] -translate-y-1/2 text-textMuted"></i>
            <input 
              type="text" 
              placeholder="Search products, brands, categories…" 
              value={query}
              onChange={handleSearch}
              className="w-full bg-bg border border-glassBorder rounded-[14px] py-4 pl-12 pr-5 text-textMain outline-none focus:border-alpha transition-colors shadow-inner"
            />

            {/* LIVE SEARCH RESULTS DROPDOWN */}
            {query.trim() && (
              <div className="absolute top-full left-0 right-0 mt-3 bg-bg2/95 backdrop-blur-xl border border-glassBorder rounded-[14px] shadow-[0_20px_60px_rgba(0,0,0,0.6)] max-h-[350px] overflow-y-auto custom-scrollbar text-left animate-[fadeInDown_0.3s_ease]">
                {results.length === 0 ? (
                  <div className="p-6 text-center text-textMuted">
                    <div className="text-3xl mb-2 opacity-50">🔍</div>
                    No products found for "{query}"
                  </div>
                ) : (
                  results.map((item, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        onCompanySelect(item.c);
                        setQuery('');
                        setResults([]);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex items-center gap-4 p-4 border-b border-glassBorder hover:bg-white/10 cursor-pointer transition-colors last:border-b-0"
                    >
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 shadow-lg" style={{ background: item.c.grad }}>
                        {item.p.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-[0.95rem] text-white">{item.p.name}</div>
                        <div className="text-[0.8rem] text-textMuted flex items-center gap-2 mt-1">
                          <span style={{ color: item.c.color }}>{item.c.name}</span> 
                          <span>•</span> 
                          <span>{Object.keys(item.p.sizes).length} Sizes Available</span>
                        </div>
                      </div>
                      <div className="font-head font-bold text-lg" style={{ color: item.c.color }}>
                        ₹{Object.values(item.p.sizes)[0]?.toLocaleString()}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
          
        </Reveal>
      </div>
    </div>
  );
}

// ─── COMPANIES GRID (Updated with Edit/Delete) ───────────────────────────
export function CompaniesSection({ companies, onSelect, onAddCompany, onEditCompany, onDeleteCompany }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCompId, setEditingCompId] = useState(null);
  const [newComp, setNewComp] = useState({ name: '', desc: '' });

  const openEditModal = (comp) => {
    setEditingCompId(comp.id);
    setNewComp({ name: comp.name, desc: comp.desc });
    setShowAddModal(true);
  };

  const handleAddNew = (e) => {
    e.preventDefault();
    if(!newComp.name) return;
    
    if (editingCompId) {
      const existing = companies.find(c => c.id === editingCompId);
      onEditCompany({ ...existing, name: newComp.name, desc: newComp.desc });
    } else {
      const newCompanyObj = {
        id: 'c-' + Date.now(),
        name: newComp.name,
        desc: newComp.desc || 'A brand new premium company added to our store.',
        icon: '🏢', color: '#a29bfe', colorDark: '#6c5ce7', grad: 'linear-gradient(135deg,#a29bfe,#6c5ce7)',
        shadow: 'rgba(108,92,231,0.3)', products: 0, founded: new Date().getFullYear().toString(), products_list: []
      };
      onAddCompany(newCompanyObj);
    }
    setShowAddModal(false);
    setEditingCompId(null);
    setNewComp({ name: '', desc: '' });
  };

  return (
    <section id="companies" className="bg-bg2 py-[100px]">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 text-[0.8rem] font-semibold tracking-[3px] uppercase text-alpha mb-4 before:content-[''] before:h-px before:bg-gradient-to-r before:from-transparent before:to-alpha before:w-[30px] after:content-[''] after:h-px after:bg-gradient-to-l after:from-transparent after:to-alpha after:w-[30px]">Our Partners</div>
          <h2 className="font-head text-[clamp(2rem,4vw,3rem)] font-black mb-4">All Premium <span className="bg-gradient-to-br from-alpha to-fresh bg-clip-text text-transparent">Companies</span></h2>
          <p className="text-textMuted max-w-[600px] mx-auto text-[1.05rem]">Click any company to explore their exclusive product catalog</p>
        </Reveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map(c => (
            <Reveal key={c.id} className="h-full relative group">
              {/* EDIT / DELETE HOVER BUTTONS */}
              <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button onClick={(e) => { e.stopPropagation(); openEditModal(c); }} className="w-8 h-8 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-white hover:bg-alpha backdrop-blur-md transition-colors"><Edit2 size={14}/></button>
                <button onClick={(e) => { e.stopPropagation(); if(window.confirm('Are you sure you want to delete this company?')) onDeleteCompany(c.id); }} className="w-8 h-8 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-white hover:bg-red-500 backdrop-blur-md transition-colors"><Trash2 size={14}/></button>
              </div>

              <div 
                onClick={() => { onSelect(c); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-glass border border-glassBorder rounded-[18px] p-9 text-center cursor-pointer transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] backdrop-blur-md h-full relative overflow-hidden group-hover:-translate-y-3"
                style={{ '--tw-border-opacity': 1, borderColor: 'rgba(255,255,255,0.1)' }}
              >
                <div className="absolute inset-0 border rounded-[18px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-[0_20px_60px_rgba(0,0,0,0.5)]" style={{ borderColor: c.color }}></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.06] transition-opacity pointer-events-none" style={{ background: c.grad }}></div>
                
                <div className="w-[90px] h-[90px] rounded-full mx-auto mb-5 flex items-center justify-center text-[2.2rem] shadow-lg transition-transform duration-400 group-hover:scale-110 group-hover:rotate-6 relative z-10" style={{ background: c.grad, boxShadow: `0 8px 30px ${c.shadow}` }}>{c.icon}</div>
                <h3 className="font-head text-[1.4rem] font-bold mb-2.5 relative z-10" style={{ color: c.color }}>{c.name}</h3>
                <p className="text-textMuted text-[0.9rem] leading-[1.6] mb-6 relative z-10">{c.desc}</p>
                <div className="flex justify-center gap-4 mb-6 relative z-10">
                  <span className="text-[0.8rem] text-textMuted"><i className="fas fa-box mr-1" style={{ color: c.color }}></i>{c.products_list.length} Products</span>
                  <span className="text-[0.8rem] text-textMuted"><i className="fas fa-calendar mr-1" style={{ color: c.color }}></i>Est. {c.founded}</span>
                </div>
                <button className="w-full border-none text-white py-[11px] px-7 rounded-xl font-semibold text-[0.9rem] transition-all shadow-lg group-hover:-translate-y-0.5 relative z-10" style={{ background: c.grad, boxShadow: `0 4px 20px ${c.shadow}` }}>
                  View Products <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </Reveal>
          ))}

          {/* Add New Company Card */}
          <Reveal className="h-full">
            <div 
              onClick={() => { setEditingCompId(null); setNewComp({ name: '', desc: '' }); setShowAddModal(true); }}
              className="border-2 border-dashed border-glassBorder rounded-[18px] p-9 text-center cursor-pointer transition-all duration-300 hover:border-alpha hover:bg-white/5 h-full flex flex-col items-center justify-center min-h-[350px]"
            >
              <div className="w-[80px] h-[80px] rounded-full bg-white/5 flex items-center justify-center text-[2rem] text-textMuted mb-4"><i className="fas fa-plus"></i></div>
              <h3 className="font-head text-[1.4rem] font-bold text-textMain">Add Company</h3>
              <p className="text-textMuted text-[0.9rem] mt-2">Create a new brand</p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Add / Edit Company Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[3000] bg-black/80 backdrop-blur-md flex items-center justify-center p-5" onClick={(e) => { if (e.target === e.currentTarget) setShowAddModal(false); }}>
          <div className="bg-bg2 border border-glassBorder rounded-[24px] w-full max-w-[500px] p-8 animate-[modalIn_0.3s_ease]">
            <h3 className="font-head text-[1.8rem] font-black mb-6 text-white">{editingCompId ? 'Edit Company' : 'Add New Company'}</h3>
            <form onSubmit={handleAddNew}>
              <div className="mb-4">
                <label className="block text-[0.85rem] font-semibold text-textMuted mb-2">Company Name</label>
                <input type="text" required value={newComp.name} onChange={e => setNewComp({...newComp, name: e.target.value})} className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 text-textMain outline-none focus:border-alpha" placeholder="e.g., Ocean Blue" />
              </div>
              <div className="mb-6">
                <label className="block text-[0.85rem] font-semibold text-textMuted mb-2">Description</label>
                <textarea rows="3" value={newComp.desc} onChange={e => setNewComp({...newComp, desc: e.target.value})} className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 text-textMain outline-none focus:border-alpha resize-none" placeholder="Company description..."></textarea>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 bg-glass border border-glassBorder text-textMain p-3 rounded-xl font-semibold hover:bg-white/10">Cancel</button>
                <button type="submit" className="flex-1 bg-gradient-to-br from-alpha to-alphaDark text-white border-none p-3 rounded-xl font-semibold">{editingCompId ? 'Update Company' : 'Add Company'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}// ─── WHY CHOOSE US ───────────────────────────────────────────────────────
export function WhyChooseUs() {
  const benefits = [
    { icon: '🚀', title: 'Fast Delivery', desc: 'Lightning-fast shipping to your doorstep within 24–48 hours across all major cities.' },
    { icon: '💎', title: 'Premium Quality', desc: 'Every product is sourced from trusted premium brands with strict quality standards.' },
    { icon: '🔐', title: 'Secure Payments', desc: 'End-to-end encrypted checkout with 256-bit SSL security for all transactions.' },
    { icon: '🔄', title: 'Easy Returns', desc: 'Hassle-free 30-day return policy. No questions asked, full refund guaranteed.' },
    { icon: '🎯', title: 'Multiple Brands', desc: 'Shop premium companies in one place — compare and choose the best for you.' },
    { icon: '💬', title: '24/7 Support', desc: 'Our expert team is available round the clock to resolve any issue instantly.' },
    { icon: '💰', title: 'Best Prices', desc: 'Competitive pricing with regular exclusive deals and seasonal discounts.' },
    { icon: '⭐', title: 'Verified Reviews', desc: 'Real purchase-verified reviews to help you make the best buying decision.' },
  ];

  return (
    <section id="why" className="bg-bg3 py-[100px]">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 text-[0.8rem] font-semibold tracking-[3px] uppercase text-alpha mb-4 before:content-[''] before:h-px before:bg-gradient-to-r before:from-transparent before:to-alpha before:w-[30px] after:content-[''] after:h-px after:bg-gradient-to-l after:from-transparent after:to-alpha after:w-[30px]">Benefits</div>
          <h2 className="font-head text-[clamp(2rem,4vw,3rem)] font-black mb-4">Why Choose <span className="bg-gradient-to-br from-fresh to-green bg-clip-text text-transparent">MultiStore</span></h2>
          <p className="text-textMuted max-w-[600px] mx-auto text-[1.05rem]">We're not just a store — we're a curated marketplace built for excellence</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <Reveal key={i} className="h-full">
              <div className="bg-glass border border-glassBorder rounded-[18px] p-8 px-7 text-center transition-all duration-400 backdrop-blur-md h-full hover:-translate-y-2 hover:border-alpha">
                <span className="text-[2.5rem] mb-5 block">{b.icon}</span>
                <div className="font-head text-[1.2rem] font-bold mb-3">{b.title}</div>
                <div className="text-textMuted text-[0.9rem] leading-[1.7]">{b.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────
export function AboutSection() {
  return (
    <section id="about" className="bg-bg2 py-[100px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 text-[0.8rem] font-semibold tracking-[3px] uppercase text-alpha mb-4 before:content-[''] before:h-px before:bg-gradient-to-r before:from-transparent before:to-alpha before:w-[30px] after:content-[''] after:h-px after:bg-gradient-to-l after:from-transparent after:to-alpha after:w-[30px]">About Us</div>
            <h2 className="font-head text-[clamp(2rem,4vw,3rem)] font-black mb-4">Redefining <span className="bg-gradient-to-br from-alpha to-royalDark bg-clip-text text-transparent">Premium Shopping</span></h2>
            <p className="text-textMuted leading-[1.8] mb-5">MultiStore was founded with a bold vision: to create a single destination where shoppers can explore premium products from multiple trusted companies without the hassle of visiting different sites.</p>
            <p className="text-textMuted leading-[1.8] mb-8">We partner exclusively with companies that meet our strict quality benchmarks — Alpha Oil, FreshCare, GreenLife, RoyalFood, and MaxTrade represent the pinnacle of their respective industries.</p>
            <a href="#companies" className="bg-gradient-to-br from-alpha to-alphaDark text-white px-9 py-3.5 rounded-xl font-bold inline-flex items-center gap-2.5 transition-all shadow-lg hover:-translate-y-1">
              <i className="fas fa-store"></i> Shop Now
            </a>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              {[ {n:'2019', l:'Founded'}, {n:'50+', l:'Products'}, {n:'10K+', l:'Happy Customers'}, {n:'5', l:'Partner Brands'}, {n:'30', l:'Cities Served'}, {n:'4.9★', l:'Avg Rating'} ].map((s, i) => (
                <div key={i} className="bg-glass border border-glassBorder rounded-[14px] p-6 text-center transition-all backdrop-blur-md hover:-translate-y-1 hover:border-alpha">
                  <div className="font-head text-[2rem] font-black bg-gradient-to-br from-alpha to-fresh bg-clip-text text-transparent">{s.n}</div>
                  <div className="text-textMuted text-[0.85rem] mt-1.5">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── REVIEWS ─────────────────────────────────────────────────────────────
export function ReviewsSection() {
  const reviews = [
    { av: 'R', bg: 'from-alpha to-alphaDark', name: 'Rahul Sharma', role: 'Alpha Oil Customer', text: "The Alpha Oil products are genuinely outstanding. I've been using their 500ml essential oil for 3 months and the quality is unmatched. MultiStore made ordering so easy!", s: 5 },
    { av: 'P', bg: 'from-fresh to-freshDark', name: 'Priya Mehta', role: 'FreshCare Customer', text: "FreshCare's skincare range is absolutely incredible. My skin has transformed in just 4 weeks. The pricing is so competitive, and delivery was lightning fast!", s: 5 },
    { av: 'A', bg: 'from-green to-greenDark', name: 'Arjun Patel', role: 'GreenLife Customer', text: "GreenLife supplements are 100% organic and you can feel the difference! Great variety of sizes available. Will definitely be a repeat customer.", s: 4 },
    { av: 'S', bg: 'from-royal to-royalDark', name: 'Sneha Gupta', role: 'RoyalFood Customer', text: "RoyalFood's gourmet oils have elevated my cooking to a whole new level. The 1L bottle is incredibly value for money. Highly recommend to all food lovers!", s: 5, darkText: true },
    { av: 'K', bg: 'from-max to-maxDark', name: 'Karthik Nair', role: 'MaxTrade Customer', text: "MaxTrade industrial products are top-notch. I ordered their complete range and was blown away by the packaging and quality. MultiStore is my go-to now!", s: 5 },
    { av: 'M', bg: 'from-[#a29bfe] to-green', name: 'Meera Joshi', role: 'Multiple Brands', text: "I love that I can buy from different companies in one cart! The UI is beautiful, checkout is smooth, and customer support resolved my query in under 5 minutes!", s: 5 },
  ];

  return (
    <section id="reviews" className="bg-bg2 py-[100px]">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 text-[0.8rem] font-semibold tracking-[3px] uppercase text-alpha mb-4 before:content-[''] before:h-px before:bg-gradient-to-r before:from-transparent before:to-alpha before:w-[30px] after:content-[''] after:h-px after:bg-gradient-to-l after:from-transparent after:to-alpha after:w-[30px]">Testimonials</div>
          <h2 className="font-head text-[clamp(2rem,4vw,3rem)] font-black mb-4">What Our <span className="bg-gradient-to-br from-green to-fresh bg-clip-text text-transparent">Customers Say</span></h2>
          <p className="text-textMuted max-w-[600px] mx-auto text-[1.05rem]">Real reviews from verified buyers across all 5 brands</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <Reveal key={i} className="h-full">
              <div className="bg-glass border border-glassBorder rounded-[18px] p-7 h-full transition-all backdrop-blur-md hover:-translate-y-1 hover:border-white/20">
                <div className="flex items-center">
                  <div className={`w-[52px] h-[52px] rounded-full flex items-center justify-center text-[1.4rem] font-bold mr-3.5 shrink-0 bg-gradient-to-br ${r.bg} ${r.darkText ? 'text-[#333]' : 'text-white'}`}>{r.av}</div>
                  <div>
                    <div className="font-bold text-[0.95rem]">{r.name}</div>
                    <div className="text-textMuted text-[0.82rem]">{r.role}</div>
                  </div>
                </div>
                <div className="text-royalDark text-[0.85rem] mt-3">{'★'.repeat(r.s)}{'☆'.repeat(5-r.s)}</div>
                <div className="text-textMuted text-[0.9rem] leading-[1.7] mt-4 italic">"{r.text}"</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────
export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    { q: "Can I order from multiple companies in one cart?", a: "Yes! MultiStore lets you add products from all 5 companies into a single cart and checkout once. It's seamless and convenient." },
    { q: "What are the available product sizes?", a: "Products are available in 10ml, 200ml, 500ml, and 1L sizes. Prices vary by size and are clearly displayed on each product card." },
    { q: "How long does delivery take?", a: "Standard delivery takes 2–4 business days. Express delivery is available for an additional fee with next-day arrival in most major cities." },
    { q: "What is the return policy?", a: "We offer a hassle-free 30-day return policy. If you're not satisfied for any reason, initiate a return from your account and we'll process a full refund within 3–5 business days." },
    { q: "Are the products authentic?", a: "Absolutely. We work directly with all 5 companies as authorized distributors. Every product comes with an authenticity guarantee and manufacturer seal." },
    { q: "Is my payment information secure?", a: "Yes! All transactions are secured with 256-bit SSL encryption. We never store your card details on our servers and support UPI, cards, net banking, and wallets." }
  ];

  return (
    <section id="faq" className="bg-bg3 py-[100px]">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 text-[0.8rem] font-semibold tracking-[3px] uppercase text-alpha mb-4 before:content-[''] before:h-px before:bg-gradient-to-r before:from-transparent before:to-alpha before:w-[30px] after:content-[''] after:h-px after:bg-gradient-to-l after:from-transparent after:to-alpha after:w-[30px]">FAQ</div>
          <h2 className="font-head text-[clamp(2rem,4vw,3rem)] font-black mb-4">Frequently Asked <span className="bg-gradient-to-br from-alpha to-max bg-clip-text text-transparent">Questions</span></h2>
          <p className="text-textMuted max-w-[600px] mx-auto text-[1.05rem]">Everything you need to know about MultiStore</p>
        </Reveal>
        <div className="max-w-[800px] mx-auto">
          {faqs.map((faq, idx) => (
            <Reveal key={idx} className={`bg-glass border border-glassBorder rounded-[14px] mb-3 overflow-hidden backdrop-blur-md transition-all ${openIndex === idx ? 'bg-white/5' : ''}`}>
              <div className="p-5 px-6 flex justify-between items-center cursor-pointer font-semibold text-[0.95rem] hover:bg-white/5 transition-colors" onClick={() => setOpenIndex(openIndex === idx ? null : idx)}>
                {faq.q}
                <i className={`fas fa-chevron-down text-textMuted transition-transform duration-300 shrink-0 ${openIndex === idx ? 'rotate-180 text-alpha' : ''}`}></i>
              </div>
              <div className={`overflow-hidden transition-all duration-400 ease-in-out ${openIndex === idx ? 'max-h-[200px] pb-5 px-6 opacity-100' : 'max-h-0 opacity-0 px-6'}`}>
                <p className="text-textMuted text-[0.9rem] leading-[1.7]">{faq.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────
export function ContactSection() {
  const { showToast } = useToast();
  const handleSend = (e) => { e.preventDefault(); showToast("📨 Message sent! We'll get back to you within 24 hours.", "#00b894"); };

  return (
    <section id="contact" className="bg-bg py-[100px]">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 text-[0.8rem] font-semibold tracking-[3px] uppercase text-alpha mb-4 before:content-[''] before:h-px before:bg-gradient-to-r before:from-transparent before:to-alpha before:w-[30px] after:content-[''] after:h-px after:bg-gradient-to-l after:from-transparent after:to-alpha after:w-[30px]">Get In Touch</div>
          <h2 className="font-head text-[clamp(2rem,4vw,3rem)] font-black mb-4">Contact <span className="bg-gradient-to-br from-fresh to-green bg-clip-text text-transparent">Our Team</span></h2>
          <p className="text-textMuted max-w-[600px] mx-auto text-[1.05rem]">We'd love to hear from you — reach us any time</p>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <div className="bg-glass border border-glassBorder rounded-[14px] p-5 px-6 mb-4 flex gap-4 items-center transition-all backdrop-blur-md hover:border-alpha">
              <div className="w-[46px] h-[46px] rounded-xl bg-gradient-to-br from-alpha to-alphaDark flex items-center justify-center text-[1.1rem] shrink-0 text-white"><i className="fas fa-map-marker-alt"></i></div>
              <div><div className="font-semibold">Our Address</div><div className="text-textMuted text-[0.9rem]">123 Commerce Street, Business Hub, Mumbai 400001</div></div>
            </div>
            <div className="bg-glass border border-glassBorder rounded-[14px] p-5 px-6 mb-4 flex gap-4 items-center transition-all backdrop-blur-md hover:border-alpha">
              <div className="w-[46px] h-[46px] rounded-xl bg-gradient-to-br from-alpha to-alphaDark flex items-center justify-center text-[1.1rem] shrink-0 text-white"><i className="fas fa-phone"></i></div>
              <div><div className="font-semibold">Phone</div><div className="text-textMuted text-[0.9rem]">+91 98765 43210</div></div>
            </div>
            <div className="bg-glass border border-glassBorder rounded-[14px] p-5 px-6 mb-4 flex gap-4 items-center transition-all backdrop-blur-md hover:border-alpha">
              <div className="w-[46px] h-[46px] rounded-xl bg-gradient-to-br from-alpha to-alphaDark flex items-center justify-center text-[1.1rem] shrink-0 text-white"><i className="fas fa-envelope"></i></div>
              <div><div className="font-semibold">Email</div><div className="text-textMuted text-[0.9rem]">hello@multistore.com</div></div>
            </div>
            <div className="bg-glass border border-glassBorder rounded-[14px] p-5 px-6 mb-4 flex gap-4 items-center transition-all backdrop-blur-md hover:border-alpha">
              <div className="w-[46px] h-[46px] rounded-xl bg-gradient-to-br from-alpha to-alphaDark flex items-center justify-center text-[1.1rem] shrink-0 text-white"><i className="fas fa-clock"></i></div>
              <div><div className="font-semibold">Hours</div><div className="text-textMuted text-[0.9rem]">Mon–Sat: 9AM–8PM IST</div></div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <form onSubmit={handleSend} className="bg-glass border border-glassBorder rounded-[24px] p-8 md:p-12 backdrop-blur-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div><label className="block text-[0.85rem] font-semibold text-textMuted mb-2 tracking-[0.5px]">Full Name</label><input type="text" placeholder="Your name" required className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 px-4 text-textMain outline-none focus:border-alpha transition-colors placeholder:text-textMuted placeholder:opacity-70" /></div>
                <div><label className="block text-[0.85rem] font-semibold text-textMuted mb-2 tracking-[0.5px]">Email</label><input type="email" placeholder="your@email.com" required className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 px-4 text-textMain outline-none focus:border-alpha transition-colors placeholder:text-textMuted placeholder:opacity-70" /></div>
              </div>
              <div className="mb-5"><label className="block text-[0.85rem] font-semibold text-textMuted mb-2 tracking-[0.5px]">Subject</label><input type="text" placeholder="How can we help?" required className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 px-4 text-textMain outline-none focus:border-alpha transition-colors placeholder:text-textMuted placeholder:opacity-70" /></div>
              <div className="mb-5"><label className="block text-[0.85rem] font-semibold text-textMuted mb-2 tracking-[0.5px]">Message</label><textarea placeholder="Tell us more…" required className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 px-4 text-textMain outline-none focus:border-alpha transition-colors placeholder:text-textMuted placeholder:opacity-70 resize-none h-[130px]"></textarea></div>
              <button type="submit" className="w-full bg-gradient-to-br from-alpha to-alphaDark text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2.5 transition-all shadow-[0_6px_30px_rgba(255,107,53,0.4)] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(255,107,53,0.6)]">
                <i className="fas fa-paper-plane"></i> Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────
export function Footer() {
  return (
    <footer className="bg-bg2 border-t border-glassBorder pt-[70px] pb-[30px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="font-head text-[1.6rem] font-black bg-gradient-to-br from-alpha via-fresh to-green bg-clip-text text-transparent mb-3">Multi<span className="italic">Store</span></div>
            <p className="text-textMuted text-[0.9rem] leading-[1.7] max-w-[280px]">Your ultimate destination for premium multi-brand products. Discover, compare, and buy from 5 top companies in one place.</p>
            <div className="flex gap-3 mt-5">
              {['facebook-f', 'instagram', 'twitter', 'youtube', 'linkedin-in'].map(icon => (
                <a key={icon} href="#" className="w-[42px] h-[42px] rounded-xl bg-glass border border-glassBorder flex items-center justify-center text-textMuted transition-all hover:bg-alpha/15 hover:border-alpha hover:text-alpha hover:-translate-y-1">
                  <i className={`fab fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 col-span-1">
            <div className="font-bold text-[1rem] mb-5 tracking-[0.5px]">Companies</div>
            <ul className="space-y-2.5">
              {['Alpha Oil', 'FreshCare', 'GreenLife', 'RoyalFood', 'MaxTrade'].map(l => (
                <li key={l}><a href="#" className="text-textMuted text-[0.9rem] transition-colors hover:text-alpha flex items-center gap-2 group"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">→</span> {l}</a></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2 col-span-1">
            <div className="font-bold text-[1rem] mb-5 tracking-[0.5px]">Quick Links</div>
            <ul className="space-y-2.5">
              {['Home', 'Companies', 'About', 'Reviews', 'Contact'].map(l => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="text-textMuted text-[0.9rem] transition-colors hover:text-alpha flex items-center gap-2 group"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">→</span> {l}</a></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2 col-span-1">
            <div className="font-bold text-[1rem] mb-5 tracking-[0.5px]">Support</div>
            <ul className="space-y-2.5">
              {['Track Order', 'Returns', 'Refunds', 'FAQ', 'Live Chat'].map(l => (
                <li key={l}><a href="#" className="text-textMuted text-[0.9rem] transition-colors hover:text-alpha flex items-center gap-2 group"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">→</span> {l}</a></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2 col-span-1">
            <div className="font-bold text-[1rem] mb-5 tracking-[0.5px]">Legal</div>
            <ul className="space-y-2.5">
              {['Privacy Policy', 'Terms of Use', 'Cookie Policy', 'Sitemap'].map(l => (
                <li key={l}><a href="#" className="text-textMuted text-[0.9rem] transition-colors hover:text-alpha flex items-center gap-2 group"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">→</span> {l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-glassBorder pt-6 mt-[50px] flex flex-wrap justify-between items-center gap-3">
          <p className="text-textMuted text-[0.85rem] m-0">© 2024 MultiStore. All rights reserved. Made with ❤️ in India.</p>
          <p className="text-textMuted text-[0.85rem] m-0"><i className="fas fa-shield-alt text-fresh mr-1.5"></i>Secured & Trusted Platform</p>
        </div>
      </div>
    </footer>
  );
}