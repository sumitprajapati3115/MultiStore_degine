import { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from './ToastContext';
import Reveal from './Reveal';
import { Plus, Trash2, Check, PackagePlus, Edit2, X } from 'lucide-react';

export default function ProductGrid({ company, onBack, allCompanies, onAddProduct, onEditProduct, onDeleteProduct }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [selectedSizes, setSelectedSizes] = useState({});
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [sizeFilter, setSizeFilter] = useState('');
  
  // Quick View State
  const [quickViewProd, setQuickViewProd] = useState(null);
  
  // Add/Edit Product State
  const [showAddProdModal, setShowAddProdModal] = useState(false);
  const [editingProdId, setEditingProdId] = useState(null);
  const [newProd, setNewProd] = useState({ name: '', desc: '', category: 'liquid' });
  const [variants, setVariants] = useState([{ size: '', price: '' }]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    if (!company) return [];
    let list = [...company.products_list];
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()));
    if (sizeFilter) list = list.filter(p => p.sizes[sizeFilter] !== undefined);
    if (sort === 'low') list.sort((a,b) => Object.values(a.sizes)[0] - Object.values(b.sizes)[0]);
    if (sort === 'high') list.sort((a,b) => Object.values(b.sizes)[0] - Object.values(a.sizes)[0]);
    if (sort === 'rating') list.sort((a,b) => b.rating - a.rating);
    if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }, [company, search, sort, sizeFilter]);

  if (!company) return null;

  const handleAddToCart = (prod, comp, size, price) => {
    addToCart(prod, comp, size, price);
    showToast(`🛒 Added ${prod.name} (${size}) to cart!`, comp.color);
  };

  const handleBuyNow = (prod, comp, size, price) => {
    handleAddToCart(prod, comp, size, price);
  };

  // Dynamic Variant Handlers
  const addVariantRow = () => setVariants([...variants, { size: '', price: '' }]);
  const updateVariant = (index, field, value) => {
    const newVariants = [...variants];
    newVariants[index][field] = value;
    setVariants(newVariants);
  };
  const removeVariant = (index) => {
    if (variants.length === 1) return;
    setVariants(variants.filter((_, i) => i !== index));
  };

  const openAddModal = () => {
    setEditingProdId(null);
    setNewProd({ name: '', desc: '', category: 'liquid' });
    setVariants([{ size: '', price: '' }]);
    setShowAddProdModal(true);
  };

  const openEditModal = (p) => {
    setEditingProdId(p.id);
    let cat = 'piece';
    if (p.icon === '💧') cat = 'liquid';
    if (p.icon === '🧊') cat = 'solid';
    setNewProd({ name: p.name, desc: p.desc, category: cat });
    
    const vars = Object.keys(p.sizes).map(sz => ({ size: sz, price: p.sizes[sz] }));
    setVariants(vars.length ? vars : [{ size: '', price: '' }]);
    setShowAddProdModal(true);
  };

  const handleAddNewProduct = (e, closeAfter = true) => {
    if(e) e.preventDefault();
    if(!newProd.name) return showToast("⚠️ Product name is required", "#ff4757");

    const sizesObj = {};
    let hasValidVariant = false;
    variants.forEach(v => {
      if(v.size.trim() !== '' && v.price !== '') {
        sizesObj[v.size.trim()] = Number(v.price);
        hasValidVariant = true;
      }
    });

    if(!hasValidVariant) return showToast("⚠️ Add at least one valid size and price", "#ff4757");

    let prodIcon = '📦';
    if(newProd.category === 'liquid') prodIcon = '💧';
    if(newProd.category === 'solid') prodIcon = '🧊';

    const productData = {
      id: editingProdId || 'p-' + Date.now(),
      name: newProd.name,
      desc: newProd.desc || 'A newly added premium item.',
      icon: prodIcon,
      sizes: sizesObj
    };

    if (editingProdId) {
      const existing = company.products_list.find(x => x.id === editingProdId);
      onEditProduct(company.id, { ...existing, ...productData });
      showToast(`📦 ${newProd.name} updated successfully!`, company.color);
    } else {
      productData.rating = 5.0; productData.reviews = 0; productData.stock = 100; productData.badge = 'New Arrival';
      onAddProduct(company.id, productData);
      showToast(`📦 ${newProd.name} added successfully!`, company.color);
    }

    if (closeAfter) {
      setShowAddProdModal(false);
    } else {
      setNewProd({ name: '', desc: '', category: 'liquid' });
      setVariants([{ size: '', price: '' }]);
      setEditingProdId(null);
    }
  };

  return (
    <section className="py-24 bg-bg min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Header Area */}
        <Reveal className="bg-glass border border-glassBorder rounded-[18px] p-8 mb-10 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex gap-3 mb-5 flex-wrap">
                <button onClick={onBack} className="bg-glass border border-glassBorder text-textMain px-5 py-2.5 rounded-lg font-medium hover:bg-alpha/10 hover:border-alpha hover:text-alpha transition-all flex items-center gap-2">
                  <i className="fas fa-arrow-left"></i> All Companies
                </button>
                <button onClick={openAddModal} className="bg-white/5 border border-glassBorder text-textMain px-5 py-2.5 rounded-lg font-medium hover:bg-white/10 transition-all flex items-center gap-2 border-dashed hover:border-fresh hover:text-fresh">
                  <Plus size={18} /> Add New Item
                </button>
              </div>
              <div className="inline-flex items-center gap-3 bg-glass border border-glassBorder px-5 py-2.5 rounded-full mb-5" style={{ borderColor: `${company.color}30` }}>
                <span className="text-3xl">{company.icon}</span>
                <div>
                  <div className="font-head text-2xl font-bold bg-clip-text text-transparent" style={{ backgroundImage: company.grad }}>{company.name}</div>
                  <div className="text-textMuted text-sm">{company.products_list.length} Premium Products</div>
                </div>
              </div>
              <p className="text-textMuted max-w-2xl text-[0.95rem] leading-[1.7]">{company.desc}</p>
            </div>
            <div className="text-right">
              <div className="font-head text-5xl font-black bg-clip-text text-transparent" style={{ backgroundImage: company.grad }}>{company.products_list.length}</div>
              <div className="text-textMuted text-sm">Products Available</div>
            </div>
          </div>
        </Reveal>

        {/* Filters Bar */}
        <Reveal className="bg-glass border border-glassBorder rounded-[18px] p-5 mb-8 flex items-center gap-4 flex-wrap backdrop-blur-md">
          <div className="relative flex-1 min-w-[200px]">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-textMuted"></i>
            <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} className="w-full bg-white/5 border border-glassBorder rounded-lg py-2.5 pl-10 pr-4 text-textMain outline-none focus:border-alpha transition-colors text-[0.95rem]" />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} className="bg-white/5 border border-glassBorder rounded-lg py-2.5 px-4 text-textMain outline-none focus:border-alpha transition-colors cursor-pointer">
            <option value="" className="bg-bg2">Sort By</option>
            <option value="low" className="bg-bg2">Price: Low to High</option>
            <option value="high" className="bg-bg2">Price: High to Low</option>
            <option value="rating" className="bg-bg2">Top Rated</option>
            <option value="name" className="bg-bg2">Name A–Z</option>
          </select>
          <select value={sizeFilter} onChange={e => setSizeFilter(e.target.value)} className="bg-white/5 border border-glassBorder rounded-lg py-2.5 px-4 text-textMain outline-none focus:border-alpha transition-colors cursor-pointer">
            <option value="" className="bg-bg2">All Sizes</option>
            <option value="10ml" className="bg-bg2">10ml</option>
            <option value="200ml" className="bg-bg2">200ml</option>
            <option value="500ml" className="bg-bg2">500ml</option>
            <option value="1L" className="bg-bg2">1L</option>
          </select>
        </Reveal>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <div className="text-5xl opacity-30 mb-3">🔍</div>
              <p className="text-textMuted">No products found</p>
            </div>
          ) : (
            filteredProducts.map(p => {
              const sizes = Object.entries(p.sizes);
              const selSize = selectedSizes[p.id] || sizes[0][0];
              const price = p.sizes[selSize];
              const stockClass = p.stock > 50 ? 'bg-[#00b89426] text-fresh border-[#00b8944d]' : p.stock > 10 ? 'bg-[#fdcb6e26] text-[#e6b84e] border-[#fdcb6e4d]' : 'bg-[#e1705526] text-max border-[#e170554d]';
              const stockText = p.stock > 50 ? `✓ In Stock` : p.stock > 10 ? `⚠ Low Stock` : '✗ Out of Stock';
              const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '☆' : '');

              return (
                <Reveal key={p.id} className="bg-glass border border-glassBorder rounded-[18px] overflow-hidden flex flex-col backdrop-blur-md relative group hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-400" style={{ '--tw-border-opacity': 1, borderColor: 'rgba(255,255,255,0.1)' }}>
                  
                  {/* EDIT / DELETE HOVER BUTTONS ON PRODUCT */}
                  <div className="absolute top-12 right-3 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button onClick={(e) => { e.stopPropagation(); openEditModal(p); }} className="w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-alpha backdrop-blur-md transition-colors shadow-lg"><Edit2 size={13}/></button>
                    <button onClick={(e) => { e.stopPropagation(); if(window.confirm('Delete this product?')) onDeleteProduct(company.id, p.id); }} className="w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-red-500 backdrop-blur-md transition-colors shadow-lg"><Trash2 size={13}/></button>
                  </div>

                  <div className="absolute inset-0 border rounded-[18px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" style={{ borderColor: company.color }}></div>
                  
                  <div className="h-[200px] bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center text-[5rem] relative overflow-hidden">
                    {p.icon}
                    <div className="absolute top-3 left-3 text-white text-[0.75rem] font-bold px-3 py-1 rounded-full shadow-lg" style={{ background: company.grad }}>{p.badge}</div>
                    <div className={`absolute top-3 right-3 text-[0.75rem] font-bold px-3 py-1 rounded-full border shadow-sm ${stockClass}`}>{stockText}</div>
                  </div>
                  
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-[0.78rem] font-bold tracking-[1px] uppercase mb-2" style={{ color: company.color }}>{company.icon} {company.name}</div>
                    <div className="font-head text-[1.15rem] font-bold mb-2 leading-[1.3]">{p.name}</div>
                    <div className="text-textMuted text-[0.85rem] leading-[1.6] mb-3.5 flex-1">{p.desc.substring(0, 100)}...</div>
                    
                    <div className="flex items-center gap-1.5 mb-3.5">
                      <div className="text-[0.85rem]" style={{ color: company.colorDark }}>{stars}</div>
                      <span className="text-textMuted text-[0.8rem]">{p.rating} ({p.reviews} reviews)</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-4">
                      {sizes.map(([sz, pr]) => (
                        <div key={sz} onClick={() => setSelectedSizes({...selectedSizes, [p.id]: sz})} className={`border rounded-lg p-2 text-center text-[0.8rem] cursor-pointer transition-all ${selSize === sz ? '' : 'bg-white/5 border-glassBorder hover:border-white/30'}`} style={selSize === sz ? { borderColor: company.color, backgroundColor: `${company.color}18` } : {}}>
                          <div className={`font-semibold text-[0.75rem] ${selSize === sz ? 'text-textMain' : 'text-textMuted'}`}>{sz}</div>
                          <div className="font-bold text-textMain">₹{pr.toLocaleString()}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mb-3">
                      <span className="text-textMuted text-[0.85rem]">Selected:</span>
                      <span className="font-head text-[1.3rem] font-bold" style={{ color: company.color }}>₹{price.toLocaleString()}</span>
                    </div>

                    <div className="flex gap-2">
                      <button onClick={() => handleAddToCart(p, company, selSize, price)} className="flex-1 bg-glass border border-glassBorder text-textMain p-2.5 rounded-lg font-semibold text-[0.85rem] flex items-center justify-center gap-1.5 hover:bg-alpha/10 hover:border-alpha hover:text-alpha transition-all">
                        <i className="fas fa-shopping-bag"></i> Add
                      </button>
                      <button onClick={() => handleBuyNow(p, company, selSize, price)} className="flex-1 text-white border-none p-2.5 rounded-lg font-semibold text-[0.85rem] flex items-center justify-center gap-1.5 hover:-translate-y-0.5 transition-all" style={{ background: company.grad }}>
                        <i className="fas fa-bolt"></i> Buy
                      </button>
                    </div>
                  </div>

                  <button onClick={() => setQuickViewProd({p, c: company})} className="absolute -bottom-[50px] left-0 right-0 bg-black/85 text-white border-none p-3 font-semibold text-center transition-all duration-300 group-hover:bottom-0 font-body">
                    <i className="fas fa-eye mr-2"></i> Quick View
                  </button>
                </Reveal>
              );
            })
          )}
        </div>
      </div>

      {/* ─── QUICK VIEW MODAL ─── */}
      {quickViewProd && (
        <div className="fixed inset-0 z-[3000] bg-black/80 backdrop-blur-md flex items-center justify-center p-5" onClick={(e) => { if (e.target === e.currentTarget) setQuickViewProd(null); }}>
          <div className="bg-bg2 border border-glassBorder rounded-[24px] w-full max-w-[800px] max-h-[90vh] overflow-y-auto animate-[modalIn_0.4s_cubic-bezier(0.175,0.885,0.32,1.275)] relative">
            <button onClick={() => setQuickViewProd(null)} className="absolute top-4 right-4 z-10 w-10 h-10 bg-glass border border-glassBorder rounded-xl flex items-center justify-center text-textMain hover:bg-alpha/15 hover:border-alpha hover:text-alpha transition-all">
              <X size={20} />
            </button>
            <div className="h-[250px] flex items-center justify-center text-[7rem] rounded-t-[24px]" style={{ background: `linear-gradient(135deg, ${quickViewProd.c.color}15, ${quickViewProd.c.color}30)` }}>
              {quickViewProd.p.icon}
            </div>
            <div className="p-8">
              <div className="text-[0.9rem] font-bold tracking-[1px] uppercase mb-2" style={{ color: quickViewProd.c.color }}>{quickViewProd.c.icon} {quickViewProd.c.name}</div>
              <h3 className="font-head text-[1.8rem] font-black mb-3">{quickViewProd.p.name}</h3>
              <p className="text-textMuted leading-[1.8] mb-6">{quickViewProd.p.desc}</p>
              
              <div className="mb-6">
                <div className="font-semibold text-[0.95rem] text-textMuted uppercase tracking-[1px] mb-3">Available Sizes & Prices</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {Object.entries(quickViewProd.p.sizes).map(([sz, pr]) => (
                    <div key={sz} className="bg-white/5 border border-glassBorder rounded-xl p-3 text-center">
                      <div className="font-semibold" style={{ color: quickViewProd.c.color }}>{sz}</div>
                      <div className="text-[1.1rem] font-bold text-textMain">₹{pr.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => { handleAddToCart(quickViewProd.p, quickViewProd.c, Object.keys(quickViewProd.p.sizes)[0], Object.values(quickViewProd.p.sizes)[0]); setQuickViewProd(null); }} className="flex-1 bg-glass border border-glassBorder text-textMain p-3 rounded-xl font-semibold hover:border-alpha hover:text-alpha transition-all">
                  <i className="fas fa-shopping-bag mr-2"></i> Add to Cart
                </button>
                <button onClick={() => { handleBuyNow(quickViewProd.p, quickViewProd.c, Object.keys(quickViewProd.p.sizes)[0], Object.values(quickViewProd.p.sizes)[0]); setQuickViewProd(null); }} className="flex-1 text-white border-none p-3 rounded-xl font-semibold hover:-translate-y-0.5 transition-all" style={{ background: quickViewProd.c.grad }}>
                  <i className="fas fa-bolt mr-2"></i> Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── ADD / EDIT NEW PRODUCT MODAL (ADVANCED) ─── */}
      {showAddProdModal && (
        <div className="fixed inset-0 z-[3000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto" onClick={(e) => { if (e.target === e.currentTarget) setShowAddProdModal(false); }}>
          <div className="bg-bg2 border border-glassBorder rounded-[24px] w-full max-w-[600px] p-6 md:p-8 animate-[modalIn_0.3s_ease] my-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-head text-[1.8rem] font-black text-white" style={{ color: company.color }}>{editingProdId ? 'Edit Item' : 'Add New Item'}</h3>
              <button onClick={() => setShowAddProdModal(false)} className="text-textMuted hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => handleAddNewProduct(e, true)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="md:col-span-2">
                  <label className="block text-[0.85rem] font-semibold text-textMuted mb-2">Item Name</label>
                  <input type="text" required value={newProd.name} onChange={e => setNewProd({...newProd, name: e.target.value})} className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 text-textMain outline-none focus:border-alpha" placeholder="e.g. Lavender Premium Oil" />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[0.85rem] font-semibold text-textMuted mb-2">Category Type</label>
                  <select value={newProd.category} onChange={e => setNewProd({...newProd, category: e.target.value})} className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 text-textMain outline-none focus:border-alpha cursor-pointer">
                    <option value="liquid" className="bg-bg2">💧 Liquid (Oils, Serums, Drinks) - ml/L</option>
                    <option value="solid" className="bg-bg2">🧊 Solid (Powders, Creams) - g/kg</option>
                    <option value="piece" className="bg-bg2">📦 Pieces (Items, Packs) - pcs/pack</option>
                  </select>
                </div>
              </div>

              <div className="mb-6 p-4 rounded-xl border border-glassBorder bg-white/5">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-[0.85rem] font-semibold text-textMuted">Sizes & Pricing</label>
                  <button type="button" onClick={addVariantRow} className="text-[0.8rem] flex items-center gap-1 text-fresh hover:text-white transition-colors font-semibold">
                    <Plus size={14} /> Add Size
                  </button>
                </div>
                
                <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                  {variants.map((variant, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <input 
                        type="text" 
                        required
                        value={variant.size} 
                        onChange={e => updateVariant(index, 'size', e.target.value)} 
                        className="w-1/2 bg-bg border border-glassBorder rounded-lg p-2.5 text-[0.9rem] text-textMain outline-none focus:border-alpha" 
                        placeholder={newProd.category === 'liquid' ? "e.g. 100ml" : newProd.category === 'solid' ? "e.g. 250g" : "e.g. 1 Pack"} 
                      />
                      <div className="relative w-1/2">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted text-[0.9rem]">₹</span>
                        <input 
                          type="number" 
                          required
                          value={variant.price} 
                          onChange={e => updateVariant(index, 'price', e.target.value)} 
                          className="w-full bg-bg border border-glassBorder rounded-lg p-2.5 pl-7 text-[0.9rem] text-textMain outline-none focus:border-alpha" 
                          placeholder="Price" 
                        />
                      </div>
                      <button 
                        type="button" 
                        onClick={() => removeVariant(index)}
                        disabled={variants.length === 1}
                        className={`p-2.5 rounded-lg border transition-colors flex-shrink-0 ${variants.length === 1 ? 'border-transparent text-textMuted opacity-30 cursor-not-allowed' : 'border-glassBorder text-textMuted hover:border-red-500 hover:text-red-500 bg-white/5'}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-[0.85rem] font-semibold text-textMuted mb-2">Description</label>
                <textarea rows="2" value={newProd.desc} onChange={e => setNewProd({...newProd, desc: e.target.value})} className="w-full bg-white/5 border border-glassBorder rounded-xl p-3 text-[0.9rem] text-textMain outline-none focus:border-alpha resize-none" placeholder="Product description..."></textarea>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {!editingProdId && (
                  <button type="button" onClick={(e) => handleAddNewProduct(e, false)} className="flex-1 bg-white/5 border border-glassBorder text-textMain p-3 rounded-xl font-semibold hover:border-alpha flex items-center justify-center gap-2 transition-all group">
                    <PackagePlus size={18} className="group-hover:text-alpha" /> Save & Add Another
                  </button>
                )}
                <button type="submit" className="flex-1 text-white border-none p-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 shadow-lg" style={{ background: company.grad }}>
                  <Check size={18} /> {editingProdId ? 'Update Item' : 'Save & Close'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}