import { useState } from 'react';
import { companies as initialCompanies } from './data';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './components/ToastContext';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import ProductGrid from './components/ProductGrid';
import { HeroSection, HomeSearchSection, CompaniesSection, WhyChooseUs, AboutSection, ReviewsSection, FAQSection, ContactSection, Footer } from './components/StaticSections';

function AppContent() {
  const [activeCompany, setActiveCompany] = useState(null);
  const [companiesList, setCompaniesList] = useState(initialCompanies);

  // ─── COMPANY ACTIONS ───
  const handleAddCompany = (newCompany) => setCompaniesList(prev => [...prev, newCompany]);
  const handleEditCompany = (updatedComp) => setCompaniesList(prev => prev.map(c => c.id === updatedComp.id ? updatedComp : c));
  const handleDeleteCompany = (compId) => {
    setCompaniesList(prev => prev.filter(c => c.id !== compId));
    if (activeCompany?.id === compId) setActiveCompany(null);
  };

  // ─── PRODUCT ACTIONS ───
  const handleAddProduct = (companyId, newProduct) => {
    setCompaniesList(prev => prev.map(c => c.id === companyId ? { ...c, products_list: [...c.products_list, newProduct] } : c));
    if (activeCompany?.id === companyId) setActiveCompany(prev => ({ ...prev, products_list: [...prev.products_list, newProduct] }));
  };
  const handleEditProduct = (companyId, updatedProduct) => {
    setCompaniesList(prev => prev.map(c => c.id === companyId ? { ...c, products_list: c.products_list.map(p => p.id === updatedProduct.id ? updatedProduct : p) } : c));
    if (activeCompany?.id === companyId) setActiveCompany(prev => ({ ...prev, products_list: prev.products_list.map(p => p.id === updatedProduct.id ? updatedProduct : p) }));
  };
  const handleDeleteProduct = (companyId, productId) => {
    setCompaniesList(prev => prev.map(c => c.id === companyId ? { ...c, products_list: c.products_list.filter(p => p.id !== productId) } : c));
    if (activeCompany?.id === companyId) setActiveCompany(prev => ({ ...prev, products_list: prev.products_list.filter(p => p.id !== productId) }));
  };

  return (
    <div className="min-h-screen text-textMain font-body bg-bg overflow-x-hidden">
      <Navbar onHomeClick={() => setActiveCompany(null)} />
      <CartSidebar />

      {activeCompany ? (
        <ProductGrid 
          company={activeCompany} 
          allCompanies={companiesList} 
          onBack={() => setActiveCompany(null)} 
          onAddProduct={handleAddProduct}
          onEditProduct={handleEditProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      ) : (
        <>
          <HeroSection />
          <HomeSearchSection onCompanySelect={setActiveCompany} companies={companiesList} />
          <CompaniesSection 
            companies={companiesList} 
            onSelect={setActiveCompany} 
            onAddCompany={handleAddCompany}
            onEditCompany={handleEditCompany}
            onDeleteCompany={handleDeleteCompany}
          />
          <WhyChooseUs />
          <AboutSection />
          <ReviewsSection />
          <FAQSection />
          <ContactSection />
          <Footer />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ToastProvider>
  );
}