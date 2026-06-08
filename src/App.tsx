/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Building2, 
  MapPin, 
  Search, 
  Mail, 
  Phone, 
  User, 
  Compass, 
  FileText, 
  Maximize2, 
  BedDouble, 
  Bath, 
  Calendar, 
  Layers, 
  X, 
  Menu, 
  Check, 
  CheckCircle2, 
  Send, 
  ArrowRight, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Sparkles, 
  Award, 
  ChevronLeft, 
  ChevronRight, 
  Filter, 
  Trash2, 
  Info, 
  Clock, 
  ExternalLink, 
  ShieldCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROPERTIES, GALLERY_ITEMS, Property, CITIES, PROPERTY_TYPES } from './data';

export default function App() {
  // Navigation & Scroll
  const [activeHash, setActiveHash] = useState('#accueil');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search Engine Filters
  const [searchType, setSearchType] = useState<string>('All');
  const [searchCity, setSearchCity] = useState<string>('All');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');

  // Selected Property for detail Modal
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState<number>(0);

  // Gallery Filter State
  const [galleryCategory, setGalleryCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string } | null>(null);

  // Contact Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Legal Modal
  const [legalModalOpen, setLegalModalOpen] = useState(false);

  // Track scroll position to optimize floating header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active link tracker
      const sections = ['accueil', 'biens', 'galerie', 'recherche', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveHash(`#${sectionId}`);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter Properties based on Search Form State
  const filteredProperties = PROPERTIES.filter((prop) => {
    const matchesType = searchType === 'All' || prop.type === searchType;
    const matchesCity = searchCity === 'All' || prop.city === searchCity;
    const matchesMinPrice = minPrice === '' || prop.price >= Number(minPrice);
    const matchesMaxPrice = maxPrice === '' || prop.price <= Number(maxPrice);
    return matchesType && matchesCity && matchesMinPrice && matchesMaxPrice;
  });

  // Filter Gallery Items
  const filteredGallery = galleryCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.type === galleryCategory);

  // Reset all filters
  const handleResetFilters = () => {
    setSearchType('All');
    setSearchCity('All');
    setMinPrice('');
    setMaxPrice('');
  };

  // Open property view modal
  const handleOpenPropertyDetails = (property: Property) => {
    setSelectedProperty(property);
    setCurrentPhotoIndex(0);
    // Lock background scroll
    document.body.style.overflow = 'hidden';
  };

  // Close property view modal
  const handleClosePropertyDetails = () => {
    setSelectedProperty(null);
    // Restore scroll
    document.body.style.overflow = '';
  };

  // Handle click on gallery image
  const handleOpenLightbox = (url: string, title: string) => {
    setLightboxImage({ url, title });
    document.body.style.overflow = 'hidden';
  };

  // Handle contact form change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Triggered when clicking inquiry button inside Property Modal
  const handleInquiryFromModal = (property: Property) => {
    setFormData((prev) => ({
      ...prev,
      subject: `Demande d'information - Réf: ${property.reference}`,
      message: `Bonjour, je suis vivement intéressé(e) par le bien "${property.title}" (Réf: ${property.reference}) au prix de ${property.price.toLocaleString('fr-FR')} €. Merci de me recontacter rapidement pour organiser une visite.`
    }));
    handleClosePropertyDetails();
    
    // Smooth scroll to contact
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Submit Contact Form
  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    // Simulate server request delay
    setTimeout(() => {
      setIsSending(false);
      setFormSubmitted(true);
      // Reset form variables
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Auto close success message after 5 seconds
      setTimeout(() => setFormSubmitted(false), 6000);
    }, 1200);
  };

  // Format Price to elegant French standard (e.g. 1 250 000 €)
  const formatPrice = (price: number, type: string) => {
    const formatted = price.toLocaleString('fr-FR');
    return type === 'Bureau' && price < 15000 
      ? `${formatted} € / mois` 
      : `${formatted} €`;
  };

  return (
    <div className="min-h-screen font-sans bg-slate-50 text-slate-800 antialiased selection:bg-brand-500 selection:text-white">
      
      {/* HEADER (Barre de navigation) */}
      <header 
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100' 
            : 'bg-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#accueil" className="flex items-center gap-2 group">
            <div className={`p-2 rounded-lg transition-transform duration-300 group-hover:scale-105 ${
              isScrolled ? 'bg-brand-500 text-white' : 'bg-white text-brand-900 shadow-lg'
            }`}>
              <Building2 className="w-6 h-6" />
            </div>
            <span className={`text-xl font-display font-bold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-brand-900' : 'text-white'
            }`}>
              Prestige<span className="text-brand-500">Immo</span>
            </span>
          </a>

          {/* Desktop Navigation Link Menu */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {[
              { id: 'accueil', label: 'Accueil' },
              { id: 'biens', label: 'Biens Immobiliers' },
              { id: 'recherche', label: 'Recherche' },
              { id: 'galerie', label: 'Galerie' },
              { id: 'contact', label: 'Contact' },
            ].map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeHash === `#${section.id}`
                    ? isScrolled 
                      ? 'bg-brand-500/10 text-brand-700' 
                      : 'bg-white/15 text-white'
                    : isScrolled
                      ? 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {section.label}
              </a>
            ))}
          </nav>

          {/* Call To Action button on Desktop */}
          <div className="hidden md:block">
            <a 
              href="#recherche"
              className={`px-4 py-2 text-xs font-semibold tracking-wide uppercase rounded-full transition-all duration-300 ${
                isScrolled
                  ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-md hover:shadow-lg'
                  : 'bg-white hover:bg-slate-100 text-brand-900 shadow-lg'
              }`}
            >
              Rechercher un bien
            </a>
          </div>

          {/* Mobile menu Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg transition-colors hover:bg-slate-100/10 text-xl"
            aria-label="Menu"
            id="mobile-menu-btn"
          >
            <Menu className={`w-6 h-6 ${isScrolled ? 'text-slate-800' : 'text-white'}`} />
          </button>
        </div>

        {/* Mobile menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {[
                  { id: 'accueil', label: 'Accueil' },
                  { id: 'biens', label: 'Biens Immobiliers' },
                  { id: 'recherche', label: 'Recherche' },
                  { id: 'galerie', label: 'Galerie' },
                  { id: 'contact', label: 'Contact' },
                ].map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      activeHash === `#${item.id}`
                        ? 'bg-brand-50 text-brand-700 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2 pb-1">
                  <a
                    href="#recherche"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-4 py-2.5 rounded-lg bg-brand-500 text-white font-medium hover:bg-brand-600 transition-colors"
                  >
                    Lancer une recherche
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION / BANNER */}
      <section id="accueil" className="relative h-[85vh] min-h-[580px] w-full flex items-center justify-center overflow-hidden">
        {/* Full Screen Image overlay background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80" 
            alt="Villa contemporaine prestige"
            className="w-full h-full object-cover scale-102"
            referrerPolicy="no-referrer"
          />
          {/* Subtle elegant darker gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/85 via-slate-950/70 to-slate-900/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center md:text-left mt-10 md:mt-0">
          <div className="max-w-3xl space-y-6">
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-brand-200 text-xs font-semibold tracking-wider uppercase mb-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              L'excellence de l'immobilier de prestige
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold leading-tight tracking-tight"
            >
              Trouvez le bien d'exception qui <span className="text-brand-300 italic font-normal">vous ressemble</span>.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-200 font-light leading-relaxed max-w-2xl"
            >
              De l'appartement haussmannien exclusif à la villa d'architecte contemporaine, notre équipe vous guide vers l'adresse d'exception de vos rêves en toute discrétion.
            </motion.p>

            {/* Quick Action buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
            >
              <a 
                href="#biens" 
                className="w-full sm:w-auto px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-medium rounded-lg text-center shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group hover:-translate-y-0.5"
              >
                Découvrir nos biens D'exception
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium rounded-lg text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                Prendre contact
              </a>
            </motion.div>

          </div>
        </div>

        {/* Elegant geometric separator wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[30px] text-slate-50 fill-current">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,53.05,18,79.66,26.31,142.31,45.86,207.25,59.35,275,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* SEARCH / FILTER SECTION */}
      <section id="recherche" className="relative z-25 -mt-16 max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-100">
          
          <div className="flex items-center gap-2 mb-6">
            <Filter className="w-5 h-5 text-brand-600" />
            <h3 className="text-lg font-display font-semibold text-slate-800">
              Moteur de Recherche Immobilière
            </h3>
            <span className="ml-auto text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">
              {filteredProperties.length} bien{filteredProperties.length > 1 ? 's' : ''} correspondant{filteredProperties.length > 1 ? 's' : ''}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* 1. Type of Property */}
            <div className="space-y-1.5">
              <label htmlFor="searchType" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Type de bien
              </label>
              <div className="relative">
                <Home className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <select
                  id="searchType"
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-11 pr-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-400 focus:bg-white transition-all appearance-none cursor-pointer"
                >
                  <option value="All">Tous les types de biens</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>{type}s</option>
                  ))}
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
              </div>
            </div>

            {/* 2. City */}
            <div className="space-y-1.5">
              <label htmlFor="searchCity" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Localisation (Ville)
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <select
                  id="searchCity"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-11 pr-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-400 focus:bg-white transition-all appearance-none cursor-pointer"
                >
                  <option value="All">Toutes les destinations</option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
              </div>
            </div>

            {/* 3. Min Price */}
            <div className="space-y-1.5">
              <label htmlFor="minPrice font" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Budget Minimum (€)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">€</span>
                <input
                  type="number"
                  id="minPrice"
                  placeholder="Ex: 200000"
                  value={minPrice}
                  onChange={(e) => {
                    const val = e.target.value;
                    setMinPrice(val === '' ? '' : Number(val));
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-400 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* 4. Max Price */}
            <div className="space-y-1.5">
              <label htmlFor="maxPrice" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Budget Maximum (€)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">€</span>
                <input
                  type="number"
                  id="maxPrice"
                  placeholder="Ex: 1000000"
                  value={maxPrice}
                  onChange={(e) => {
                    const val = e.target.value;
                    setMaxPrice(val === '' ? '' : Number(val));
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-400 focus:bg-white transition-all"
                />
              </div>
            </div>

          </div>

          {/* Reset and Action Bar */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-400 italic">
              * Nos prix s'entendent honoraires d'agence inclus.
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {(searchType !== 'All' || searchCity !== 'All' || minPrice !== '' || maxPrice !== '') && (
                <button
                  onClick={handleResetFilters}
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 text-sm font-medium transition-colors w-full sm:w-auto cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Réinitialiser
                </button>
              )}
              <a
                href="#biens"
                className="flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm cursor-pointer w-full sm:w-auto"
              >
                <Search className="w-4 h-4" />
                Afficher les {filteredProperties.length} biens
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* PROPERTIES SECTION (List of properties) */}
      <section id="biens" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-mono font-bold tracking-widest text-brand-500 uppercase mb-2">
            Notre Collection Exclusive
          </h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900 leading-tight">
            Propriétés d'Exception Sélectionnées pour Vous
          </h3>
          <p className="mt-3 text-slate-500 font-light text-base">
            Découvrez nos appartements haut de gamme, nos villas somptueuses, nos bureaux à forte valeur et nos terrains constructibles d'exception.
          </p>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProperties.map((property) => (
              <motion.article 
                layout
                key={property.id} 
                className="group bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 img-zoom-parent"
              >
                {/* Thumbnail Image Wrapper */}
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover img-zoom-hover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Status/Type Badge absolute corners */}
                  <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold tracking-wider uppercase text-white shadow ${
                      property.status === 'A Vendre' ? 'bg-brand-500/90' : 'bg-emerald-600/90'
                    }`}>
                      {property.status}
                    </span>
                    <span className="px-2.5 py-1 rounded text-[10px] bg-slate-900/80 backdrop-blur-sm font-semibold tracking-wider uppercase text-white">
                      {property.type}
                    </span>
                  </div>

                  {/* Ref number at bottom right */}
                  <div className="absolute bottom-3.5 right-3.5 px-2 py-0.5 rounded text-[10px] font-mono bg-white/80 backdrop-blur-xs text-slate-800 font-medium">
                    Réf: {property.reference}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  {/* Location and metrics */}
                  <div className="flex items-center gap-1.5 text-xs font-medium text-brand-600 mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{property.city}, France</span>
                  </div>

                  {/* Title */}
                  <h4 className="text-base font-semibold text-slate-900 tracking-tight leading-snug group-hover:text-brand-600 transition-colors mb-2.5 line-clamp-1">
                    {property.title}
                  </h4>

                  {/* Brief Description */}
                  <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed font-light">
                    {property.description}
                  </p>

                  {/* Property specifications indicator icons */}
                  <div className="grid grid-cols-3 gap-2 py-3 px-2 border-y border-slate-100 mb-4 bg-slate-50/50 rounded-lg text-center font-mono">
                    <div className="flex flex-col items-center justify-center">
                      <Maximize2 className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
                      <span className="text-xs font-semibold text-slate-700">{property.surface} m²</span>
                    </div>
                    <div className="flex flex-col items-center justify-center border-x border-slate-100">
                      <BedDouble className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
                      <span className="text-xs font-semibold text-slate-700">
                        {property.rooms ? `${property.rooms} p.` : 'N/A'}
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <Bath className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
                      <span className="text-xs font-semibold text-slate-700">
                        {property.bathrooms ? `${property.bathrooms} sdb` : 'N/A'}
                      </span>
                    </div>
                  </div>

                  {/* Price and Detail Button */}
                  <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Prix FAI</span>
                      <span className="text-base font-bold text-slate-900 font-mono tracking-tight">
                        {formatPrice(property.price, property.type)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleOpenPropertyDetails(property)}
                      className="px-4 py-2 bg-slate-900 hover:bg-brand-500 text-white rounded text-xs font-medium transition-colors flex items-center gap-1"
                    >
                      Détails
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          /* Empty Search results State */
          <div className="text-center py-16 bg-white border border-dashed border-slate-200 rounded-xl max-w-lg mx-auto">
            <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7 text-brand-400" />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">Aucun bien trouvé</h4>
            <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
              Aucune propriété ne correspond exactement à vos critères de prix, type de bien ou ville. Veuillez élargir vos critères.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-medium text-xs rounded transition-colors"
            >
              Réinitialiser tous les critères
            </button>
          </div>
        )}
      </section>

      {/* CALLOUT BANNER (AGENCY STATEMENT) */}
      <section className="bg-gradient-to-r from-slate-900 to-brand-950 text-white py-14 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-[-50px] right-[-50px] w-96 h-96 rounded-full border-2 border-white" />
          <div className="absolute bottom-[-100px] left-[-100px] w-80 h-80 rounded-full border-2 border-white" />
        </div>
        
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10 space-y-4">
          <Award className="w-10 h-10 text-amber-400 mx-auto" />
          <h3 className="text-2xl sm:text-3xl font-serif font-medium">Votre Projet, Notre Priorité Absolue</h3>
          <p className="text-slate-300 font-light max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Depuis plus de 15 ans, notre agence accompagne ses clients avec éthique, rigueur et professionnalisme. Nous maîtrisons les rouages juridiques, financiers et fiscaux des opérations immobilières d'exception.
          </p>
          <div className="pt-2 flex justify-center gap-8 text-xs sm:text-sm text-brand-200">
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Transactions Sécurisées</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Estimation Gratuite sous 48h</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Conseil Patrimonial</span>
          </div>
        </div>
      </section>

      {/* MODERN GALLERY */}
      <section id="galerie" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xs font-mono font-bold tracking-widest text-brand-500 uppercase mb-2">
            Galerie Photos
          </h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900">
            Immersion dans Nos Demeures de Prestige
          </h3>
          <p className="mt-3 text-slate-500 font-light text-sm sm:text-base">
            Laissez-vous charmer par les détails intérieurs et extérieurs soignés de nos précieux catalogues de biens en France.
          </p>
        </div>

        {/* Category Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'All', label: 'Tous les visuels' },
            { id: 'Exterieur', label: 'Extérieurs/Façades' },
            { id: 'Interieur', label: 'Intérieurs/Design' },
            { id: 'Piscine', label: 'Terrasses/Piscines' },
            { id: 'Bureau', label: 'Plateaux Bureaux' },
            { id: 'Terrain', label: 'Panoramas Terrains' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setGalleryCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all uppercase cursor-pointer ${
                galleryCategory === cat.id
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => handleOpenLightbox(item.url, item.title)}
                className="group relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg border border-slate-100 cursor-zoom-in img-zoom-parent bg-slate-100"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover img-zoom-hover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Visual hover caption mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] uppercase tracking-wider text-brand-300 font-mono font-bold mb-1">
                    {item.type}
                  </span>
                  <h5 className="font-semibold text-sm leading-snug">{item.title}</h5>
                  <p className="text-[10px] text-slate-300 mt-1 font-light italic">Cliquer pour agrandir</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </section>

      {/* CONTACT SECTION & OFFICE INFO */}
      <section id="contact" className="bg-slate-100/50 py-16 sm:py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-xs font-mono font-bold tracking-widest text-brand-500 uppercase mb-2">
              Nous Contacter
            </h2>
            <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900">
              Un Conseiller Dédié Pour Votre Projet
            </h3>
            <p className="mt-3 text-slate-500 font-light text-sm sm:text-base">
              Envoyez-nous vos coordonnées et questions. Notre équipe s'occupe de tout et vous recontacte sous 24h ouvrées.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Box: Agency coordinates & simulated Mini Map */}
            <div className="lg:col-span-5 bg-gradient-to-b from-brand-900 to-brand-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <h4 className="text-xl font-serif font-semibold text-brand-100 mb-6 border-b border-white/10 pb-4">
                Prestige Immo S.A.S
              </h4>

              <div className="space-y-6 text-sm mb-8">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-white/10 text-brand-300 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-300 uppercase tracking-wider text-xs mb-1">Siège National</h5>
                    <p className="text-slate-100 font-light leading-relaxed">
                      15 Avenue des Champs-Élysées<br />
                      75008 Paris, France
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-white/10 text-brand-300 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-300 uppercase tracking-wider text-xs mb-1">Service Relations Clients</h5>
                    <p className="text-slate-100 font-light font-mono text-sm leading-relaxed">
                      +33 (0)1 45 68 90 00
                    </p>
                    <p className="text-[10px] text-brand-200 mt-0.5">Appel non surtaxé</p>
                  </div>
                </div>

                {/* Email address */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-white/10 text-brand-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-300 uppercase tracking-wider text-xs mb-1">Adresse Email Directe</h5>
                    <p className="text-slate-100 font-light leading-relaxed">
                      contact@prestigeimmo-agence.fr
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-white/10 text-brand-300 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-300 uppercase tracking-wider text-xs mb-1">Horaires Générales d'Accueil</h5>
                    <p className="text-slate-100 font-light text-xs leading-relaxed">
                      Lundi au Vendredi : 9h00 – 19h00<br />
                      Samedi : 10h00 – 16h00 (sur RDV)
                    </p>
                  </div>
                </div>

              </div>

              {/* simulated CSS Map Card */}
              <div className="relative rounded-xl overflow-hidden h-44 bg-brand-950/60 border border-white/10 flex flex-col justify-between p-4 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px]">
                <div className="absolute inset-0 bg-slate-900/20" />
                
                {/* Stylized geometric background elements of a chart map */}
                <div className="absolute top-[20%] left-[10%] w-[80%] h-0.5 bg-brand-500/25 rotate-6" />
                <div className="absolute top-0 left-[40%] w-0.5 h-full bg-brand-500/25 -rotate-12" />
                <div className="absolute top-[60%] left-0 w-full h-0.5 bg-brand-500/25 -rotate-2" />
                
                {/* Grid circles to look like locator radar/coordinates */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-brand-500/30 animate-pulse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-brand-500/40" />
                
                {/* Compass details */}
                <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1 bg-brand-900/80 px-2 py-1 rounded text-[10px] font-mono border border-white/5">
                  <Compass className="w-3 h-3 text-amber-400 animate-[spin_10s_linear_infinite]" />
                  <span>48.8718° N, 2.3013° E</span>
                </div>

                <div className="relative z-10">
                  <span className="inline-flex py-1 px-2.5 rounded bg-amber-400 text-slate-950 font-bold text-[9px] uppercase tracking-wider mb-1">
                    Notre Agence
                  </span>
                  <p className="text-xs font-semibold text-white">Champs-Élysées, Paris VIIIè</p>
                </div>
                
                <div className="relative z-10 flex items-center justify-between text-xs text-brand-300 font-light">
                  <span>Métro: Franklin Roosevelt</span>
                  <a 
                    href="https://maps.google.com/?q=15+Avenue+des+Champs-Elysees+Paris" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-0.5 text-amber-300 font-medium hover:underline cursor-pointer"
                  >
                    Itinéraire 
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Right Box: The interactive fully validated Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-100">
              
              {/* Success Notification Alert */}
              <AnimatePresence>
                {formSubmitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5.5 h-5.5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-sm">Message envoyé avec succès !</h5>
                      <p className="text-xs text-emerald-700/95 font-light mt-1">
                        Nous vous remercions pour l'intérêt que vous portez à nos services. Un conseiller professionnel rattaché au pôle prestige étudie votre demande et vous recontactera très rapidement.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmitContact} className="space-y-5">
                
                {/* nom prénom */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="form-firstName" className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                      Prénom <span className="text-brand-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        required
                        type="text"
                        name="firstName"
                        id="form-firstName"
                        placeholder="Ex: Jean"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-400 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="form-lastName" className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                      Nom de famille <span className="text-brand-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        required
                        type="text"
                        name="lastName"
                        id="form-lastName"
                        placeholder="Ex: Dupont"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-400 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* email telephone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="form-email" className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                      Adresse Email <span className="text-brand-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        required
                        type="email"
                        name="email"
                        id="form-email"
                        placeholder="jean.dupont@gmail.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-400 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="form-phone" className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                      Numéro de Téléphone <span className="text-brand-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        required
                        type="tel"
                        name="phone"
                        id="form-phone"
                        placeholder="Ex: 06 12 34 56 78"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-400 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Sujet */}
                <div className="space-y-1.5">
                  <label htmlFor="form-subject" className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                    Sujet de votre demande <span className="text-brand-500">*</span>
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      required
                      type="text"
                      name="subject"
                      id="form-subject"
                      placeholder="Ex: Recherche de villa contemporaine sur Nice"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-400 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="form-message" className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                    Message détaillé <span className="text-brand-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    name="message"
                    id="form-message"
                    placeholder="Saisissez ici les spécificités de votre recherche ou votre message..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm text-slate-800 outline-none focus:border-brand-400 focus:bg-white transition-all resize-y min-h-[100px]"
                  />
                </div>

                {/* Submit button with loader */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full mt-1 px-6 py-3.5 bg-brand-500 hover:bg-brand-600 disabled:bg-slate-300 text-white font-medium rounded-lg text-sm transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {isSending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Traitement en cours...
                      </>
                    ) : (
                      <>
                        Envoyer ma demande
                        <Send className="w-4.5 h-4.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-slate-400 text-center mt-3 leading-relaxed">
                    En soumettant ce formulaire, vous acceptez que vos données soient traitées conformément à notre politique de protection des informations privées.
                  </p>
                </div>

              </form>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
            
            {/* Column 1: Logo & agency brief */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded bg-brand-500 text-white">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-white text-lg font-display font-bold tracking-tight">
                  Prestige<span className="text-brand-400">Immo</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed max-w-sm">
                Spécialiste de l'immobilier d'exception, Prestige Immo vous guide dans tous vos projets d'acquisition, de location de locaux d'affaires et de placements fonciers durables de standing.
              </p>
              
              {/* social networks */}
              <div className="flex items-center gap-3 pt-2">
                <a href="#accueil" className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors hover:bg-brand-500" aria-label="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#accueil" className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors hover:bg-brand-500" aria-label="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#accueil" className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors hover:bg-brand-500" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#accueil" className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors hover:bg-brand-500" aria-label="X">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Fast Navigation links */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-white text-sm font-semibold uppercase tracking-wider">
                Explorer
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm font-light">
                <li>
                  <a href="#accueil" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Accueil de l'agence
                  </a>
                </li>
                <li>
                  <a href="#biens" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Tous nos biens à vendre
                  </a>
                </li>
                <li>
                  <a href="#recherche" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Moteur de recherche immobilière
                  </a>
                </li>
                <li>
                  <a href="#galerie" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Galerie photos HD
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Prendre contact / Faire estimer
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Coordinates list */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-white text-sm font-semibold uppercase tracking-wider">
                Nos implantations locales
              </h4>
              <ul className="space-y-2.5 text-xs font-light text-slate-400">
                <li>
                  <span className="font-semibold text-slate-300">Paris (Siège) :</span> 15 Avenue des Champs-Élysées
                </li>
                <li>
                  <span className="font-semibold text-slate-300">Nice :</span> Promenade des Anglais
                </li>
                <li>
                  <span className="font-semibold text-slate-300">Marseille :</span> Quai de Rive Neuve, Vieux-Port
                </li>
                <li>
                  <span className="font-semibold text-slate-300">Lyon :</span> Place Bellecour
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-white text-sm font-semibold uppercase tracking-wider">
                Garanties Professionnelles
              </h4>
              <div className="space-y-2 font-mono text-[10px] text-slate-500 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-800/60">
                <p>Carte T: CPI No 7501 2018 000 034 511</p>
                <p>Garantie Financière: SOCAF pour 5 000 000 €</p>
                <p>Responsabilité Civile : Allianz IARD S.A</p>
              </div>
            </div>

          </div>

          {/* Legal Bar */}
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-light">
            <p>© {new Date().getFullYear()} Prestige Immo. Tous droits réservés.</p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-slate-500">
              <button 
                onClick={() => setLegalModalOpen(true)}
                className="hover:text-white transition-colors hover:underline cursor-pointer"
              >
                Mentions Légales, RGPD & Barème d'honoraires
              </button>
              <span>•</span>
              <a href="#accueil" className="hover:text-white transition-colors hover:underline">Cookies</a>
              <span>•</span>
              <a href="#accueil" className="hover:text-white transition-colors hover:underline">Plan de site</a>
            </div>
          </div>

        </div>
      </footer>


      {/* --- POPUP 1: COMPREHENSIVE PROPERTY DETAIL VIEW OVERLAY MODAL --- */}
      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop filter mask */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClosePropertyDetails}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
              id="modal-backdrop-property"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              
              {/* Close Button absolute inside top-right */}
              <button
                onClick={handleClosePropertyDetails}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-xs transition-colors hover:scale-105 duration-200"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable Modal Content container */}
              <div className="overflow-y-auto flex-1 p-0">
                
                {/* Horizontal main wrapper: Left is Photo show, Right is facts */}
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  
                  {/* Left block (7 cols): Pictures slideshow & mini thumbs */}
                  <div className="lg:col-span-7 bg-slate-950 flex flex-col min-h-[300px] md:min-h-[420px] justify-between relative text-white">
                    
                    {/* Active View Image */}
                    <div className="relative flex-1 flex items-center justify-center overflow-hidden bg-slate-900 rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl">
                      <img
                        src={selectedProperty.images[currentPhotoIndex] || selectedProperty.image}
                        alt={`${selectedProperty.title} HD - photo ${currentPhotoIndex + 1}`}
                        className="w-full h-full object-cover transition-all"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Price label floating inside image */}
                      <div className="absolute bottom-5 left-5 bg-slate-900/90 shadow-xl backdrop-blur-sm border border-slate-700/50 rounded-lg px-4 py-2 font-mono text-lg font-bold">
                        {formatPrice(selectedProperty.price, selectedProperty.type)}
                      </div>

                      {/* Direction Switchers arrows */}
                      {selectedProperty.images.length > 1 && (
                        <>
                          <button
                            onClick={() => {
                              setCurrentPhotoIndex((prev) => 
                                prev === 0 ? selectedProperty.images.length - 1 : prev - 1
                              );
                            }}
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white transition-colors"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => {
                              setCurrentPhotoIndex((prev) => 
                                prev === selectedProperty.images.length - 1 ? 0 : prev + 1
                              );
                            }}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white transition-colors"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Thumbnails Row */}
                    {selectedProperty.images.length > 1 && (
                      <div className="p-3 bg-slate-900/95 flex items-center gap-2 overflow-x-auto justify-center border-t border-slate-800">
                        {selectedProperty.images.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentPhotoIndex(idx)}
                            className={`w-16 h-12 rounded overflow-hidden border-2 transition-all block shrink-0 ${
                              idx === currentPhotoIndex 
                                ? 'border-brand-500 scale-105 shadow-md' 
                                : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={img}
                              alt="Thumbnail"
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                  </div>

                  {/* Right block (5 cols): Metrics, specs, features, DPE & inquiry button */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                    <div className="space-y-5">
                      
                      {/* Meta category details */}
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase text-white shadow ${
                          selectedProperty.status === 'A Vendre' ? 'bg-brand-500' : 'bg-emerald-600'
                        }`}>
                          {selectedProperty.status}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-slate-100 font-semibold tracking-wider uppercase text-slate-600 border border-slate-200">
                          {selectedProperty.type}
                        </span>
                        <span className="ml-auto text-[10px] font-mono text-slate-400">
                          Réf: {selectedProperty.reference}
                        </span>
                      </div>

                      {/* Heading */}
                      <div>
                        <h3 className="text-xl sm:text-2xl font-serif font-semibold text-slate-900 leading-snug">
                          {selectedProperty.title}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-slate-500 mt-1">
                          <MapPin className="w-4 h-4 text-brand-500" />
                          <span>{selectedProperty.city}, France</span>
                        </div>
                      </div>

                      {/* Grid metrics details */}
                      <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100 font-mono text-xs text-slate-700">
                        <div className="flex items-center gap-2">
                          <Maximize2 className="w-4 h-4 text-slate-400" />
                          <span>Surface : <strong className="text-slate-900">{selectedProperty.surface} m²</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BedDouble className="w-4 h-4 text-slate-400" />
                          <span>Pièces : <strong className="text-slate-900">{selectedProperty.rooms || 'N/A'}</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bath className="w-4 h-4 text-slate-400" />
                          <span>Bains : <strong className="text-slate-900">{selectedProperty.bathrooms || 'N/A'}</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-slate-400" />
                          <span>Étage : <strong className="text-slate-900">{selectedProperty.floor ? `${selectedProperty.floor}e` : 'RDC'}</strong></span>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</h4>
                        <p className="text-xs text-slate-600 leading-relaxed font-light">
                          {selectedProperty.longDescription}
                        </p>
                      </div>

                      {/* Checkboxes amenities list */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Prestations de standing</h4>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {selectedProperty.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-1.5 text-slate-700">
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span className="truncate">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* AUTHENTIC FRENCH ENERGIES METERS DPE & GES */}
                      <div className="space-y-2.5 p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl">
                        
                        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-700">
                          <div className="flex items-center gap-1"><Info className="w-4.5 h-4.5 text-slate-400" /> Performance Énergétique</div>
                          <span className="text-[10px] font-mono text-slate-400">Diag. Français d'énergie (DPE)</span>
                        </div>

                        {/* Visual DPE Thermometer block */}
                        {selectedProperty.dpeValue > 0 ? (
                          <div className="grid grid-cols-1 gap-2.5">
                            
                            {/* DPE scale representation */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10px] font-mono font-bold">
                                <span>DPE Valeur : <strong className="text-brand-700">{selectedProperty.dpeValue} kWh/m²/an</strong></span>
                                <span className={`px-2 py-0.5 rounded text-[10px] text-white font-black ${
                                  selectedProperty.energyClass === 'A' || selectedProperty.energyClass === 'B' 
                                    ? 'bg-emerald-600' 
                                    : 'bg-amber-500'
                                }`}>Class: {selectedProperty.energyClass}</span>
                              </div>
                              <div className="flex rounded-full overflow-hidden h-2.5 bg-slate-200">
                                <div className={`h-full bg-emerald-700 transition-all ${selectedProperty.energyClass === 'A' ? 'w-[15%]' : 'w-[10%]'}`} title="A: < 70" />
                                <div className={`h-full bg-emerald-500 transition-all ${selectedProperty.energyClass === 'B' ? 'w-[20%]' : 'w-[10%]'}`} title="B: 70-110" />
                                <div className={`h-full bg-lime-500 transition-all ${selectedProperty.energyClass === 'C' ? 'w-[25%]' : 'w-[10%]'}`} title="C: 110-180" />
                                <div className={`h-full bg-yellow-400 transition-all ${selectedProperty.energyClass === 'D' ? 'w-[25%]' : 'w-[10%]'}`} title="D: 180-250" />
                                <div className={`h-full bg-amber-500 transition-all ${selectedProperty.energyClass === 'E' ? 'w-[25%]' : 'w-[10%]'}`} title="E: 250-330" />
                                <div className={`h-full bg-orange-500 transition-all ${selectedProperty.energyClass === 'F' ? 'w-[25%]' : 'w-[10%]'}`} title="F: 330-420" />
                                <div className={`h-full bg-red-600 transition-all ${selectedProperty.energyClass === 'G' ? 'w-[25%]' : 'w-[10%]'}`} title="G: > 420" />
                              </div>
                              <div className="flex justify-between text-[8px] font-mono text-slate-400 uppercase tracking-widest pt-0.5">
                                <span>A (Économe)</span>
                                <span>D</span>
                                <span>G (Énergivore)</span>
                              </div>
                            </div>

                            {/* GES metric scale */}
                            <div className="flex items-center justify-between text-[11px] border-t border-slate-200/60 pt-2 font-mono">
                              <span className="text-slate-500">GES Émissions :</span>
                              <span className="font-bold text-slate-800">
                                {selectedProperty.gesValue} kg CO₂/m²/an (Classe {selectedProperty.gesClass})
                              </span>
                            </div>

                          </div>
                        ) : (
                          <div className="text-[11px] text-slate-500 italic py-1">
                            Diagnostic non requis pour ce type de bien (Terrain vierge).
                          </div>
                        )}

                      </div>

                    </div>

                    {/* bottom action: inquire directly on this specific property */}
                    <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col gap-2">
                      <button
                        onClick={() => handleInquiryFromModal(selectedProperty)}
                        className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Mail className="w-4 h-4" />
                        Formuler une Demande de Renseignements
                      </button>
                      <button
                        onClick={handleClosePropertyDetails}
                        className="w-full py-2 border border-slate-200 text-slate-500 hover:text-slate-800 rounded font-medium text-xs transition-colors"
                      >
                        Retourner au Catalogue
                      </button>
                    </div>

                  </div>

                </div>

              </div>
              
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* --- POPUP 2: IMAGE LIGHTBOX FROM THE GALLERY GRID --- */}
      <AnimatePresence>
        {lightboxImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setLightboxImage(null);
                document.body.style.overflow = '';
              }}
              className="absolute inset-0 bg-slate-950/90 cursor-zoom-out"
              id="lightbox-backdrop"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[85vh] z-10 space-y-3"
            >
              <button
                onClick={() => {
                  setLightboxImage(null);
                  document.body.style.overflow = '';
                }}
                className="absolute -top-10 right-0 text-white/80 hover:text-white flex items-center gap-1 text-xs uppercase font-mono tracking-wider cursor-pointer font-bold"
              >
                Fermer (X)
              </button>
              
              <div className="overflow-hidden rounded-lg bg-black border border-white/10 shadow-2xl flex items-center justify-center">
                <img
                  src={lightboxImage.url}
                  alt={lightboxImage.title}
                  className="max-w-full max-h-[75vh] object-contain rounded"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="text-center font-serif text-white text-base">
                {lightboxImage.title}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* --- POPUP 3: LEGAL NOTICES MODAL --- */}
      <AnimatePresence>
        {legalModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLegalModalOpen(false)}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs"
              id="legal-backdrop"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="relative w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh] p-6 sm:p-8"
            >
              <button
                onClick={() => setLegalModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-serif font-semibold text-slate-900 border-b pb-3 mb-4">
                Mentions Légales, Barèmes & Protection RGPD
              </h3>

              <div className="overflow-y-auto text-xs space-y-4 text-slate-600 font-light pr-2">
                
                <section className="space-y-2">
                  <h4 className="font-bold text-slate-800 uppercase tracking-wide">1. Identité de l'entreprise</h4>
                  <p className="leading-relaxed">
                    Le site internet <strong>Prestige Immo</strong> est édité par la société Prestige Immo S.A.S, société par actions simplifiée au capital de 250 000 euros, immatriculée au RCS de Paris sous le numéro 842 109 451. Siège social : 15 Avenue des Champs-Élysées, 75008 Paris. Directeur de la publication : M. Robert de Castelane.
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-slate-800 uppercase tracking-wide">2. Titre Professionnel & Habilitations</h4>
                  <p className="leading-relaxed">
                    Prestige Immo est titulaire de la carte professionnelle d'agent immobilier n° CPI 7501 2018 000 034 511 délivrée par la CCI de Paris Île-de-France. Activités autorisées : Transaction sur immeubles et fonds de commerce. Garantie financière souscrite auprès de la SOCAF (26 avenue de Suffren, Paris) à hauteur de 5 000 000 €. Assurance responsabilité civile professionnelle souscrite auprès d'Allianz IARD S.A (No police 93011422).
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-slate-800 uppercase tracking-wide">3. Barème des Transactions (Honoraires charges vendeur)</h4>
                  <p className="leading-relaxed">
                    Tarifs maxima applicables pour la vente de biens à d'habitation et terrains : <br />
                    - Prix net vendeur inférieur ou égal à 250 000 € : Forfait fixe de 8 500 € TTC <br />
                    - Prix de 250 001 € à 500 000 € : 5.0 % TTC du prix de vente <br />
                    - Prix de 500 001 € à 1 000 000 € : 4.5 % TTC du prix de vente <br />
                    - Prix supérieur à 1 000 000 € : 3.8 % TTC du prix de vente <br />
                    Location de locaux d'habitation (Bail loi de 89) : 12 € TTC / m² de surface habitable charge locataire (visite, constitution dossier, rédaction bail) + 3 € TTC / m² charge locataire (état des lieux).
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-slate-800 uppercase tracking-wide">4. Protection des Données Personnelles (RGPD)</h4>
                  <p className="leading-relaxed">
                    Les données personnelles que vous renseignez au travers de nos formulaires font l'objet d'un traitement informatique dans l'unique but de répondre à nos clients et de planifier les visites de biens. Elles ne sont vendues ou cédées en aucun cas à des tiers extérieurs. Conformément au Règlement Général sur la Protection des Données (RGPD 2016/679) et à la loi informatique et libertés, vous disposez d'un droit permanent de modification, de portabilité et de suppression gratuit de vos données en formulant une demande motivée à dpo@prestigeimmo-agence.fr.
                  </p>
                </section>

              </div>

              <div className="pt-4 mt-4 border-t text-right">
                <button
                  onClick={() => setLegalModalOpen(false)}
                  className="px-4 py-2 bg-slate-900 hover:bg-brand-500 text-white rounded text-xs font-semibold transition-colors cursor-pointer"
                >
                  Fermer la notice légale
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
