'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { useModal } from '@/context/ModalContext';

const NAV_ITEMS = [
  {
    label: 'Visa Mỹ',
    href: '/services?cat=us',
    children: [
      { label: 'Visa B1/B2 (Du lịch)', visaType: 'Visa Mỹ B1/B2' },
      { label: 'EB-5 (Đầu tư)', visaType: 'Visa Mỹ EB-5 (Đầu tư)' },
      { label: 'F-1 (Du học)', visaType: 'Visa Mỹ F-1 (Du học)' },
    ],
  },
  {
    label: 'Visa Châu Âu',
    href: '/services?cat=eu',
    children: [
      { label: 'Schengen Visa', visaType: 'Visa Schengen (Châu Âu)' },
      { label: 'Golden Visa Bồ Đào Nha', visaType: 'Visa Schengen (Châu Âu)' },
      { label: 'Visa Anh Quốc', visaType: 'Visa Schengen (Châu Âu)' },
    ],
  },
  {
    label: 'Visa Châu Á',
    href: '/services?cat=asia',
    children: [
      { label: 'Nhật Bản', visaType: 'Visa Nhật Bản' },
      { label: 'Hàn Quốc', visaType: 'Visa Hàn Quốc' },
      { label: 'Trung Quốc', visaType: 'Visa Trung Quốc' },
      { label: 'Đài Loan', visaType: 'Visa Đài Loan' },
    ],
  },
  {
    label: 'Passport',
    href: '/services?cat=passport',
    children: [
      { label: 'Passport thường', visaType: 'Passport thường' },
      { label: 'Passport khẩn (1-3 ngày)', visaType: 'Passport khẩn' },
    ],
  },
];

function NavDropdown({
  item,
  onOpenModal,
  isDark,
}: {
  item: typeof NAV_ITEMS[0];
  onOpenModal: (v: string) => void;
  isDark: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <Link
        href={item.href}
        className={`flex items-center gap-1 text-sm font-medium transition-colors py-1 group ${
          isDark
            ? 'text-white/80 hover:text-white'
            : 'text-gray-600 hover:text-brand-accent'
        }`}
      >
        {item.label}
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 ${
            isDark ? 'text-white/50 group-hover:text-white' : 'text-gray-400 group-hover:text-brand-accent'
          } ${isOpen ? 'rotate-180' : ''}`}
        />
      </Link>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-elevation-3 min-w-52 py-2 z-50 animate-fade-in-down">
          {item.children.map((child) => (
            <button
              key={child.label}
              onClick={() => { onOpenModal(child.visaType); setIsOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-600 hover:bg-orange-50 hover:text-brand-accent transition-colors"
            >
              {child.label}
            </button>
          ))}
          <div className="border-t border-gray-100 mt-2 pt-2 px-4">
            <Link href={item.href} className="text-xs text-brand-accent hover:underline font-semibold" onClick={() => setIsOpen(false)}>
              Xem tất cả →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const { openModal } = useModal();
  const pathname = usePathname();

  // Dark hero: visa detail pages have a full-screen image — show transparent header
  const isOnDarkPage = pathname.startsWith('/visa/');
  const isDark = isOnDarkPage && !isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-elevation-1 border-b border-gray-100/60'
          : isDark
            ? 'bg-transparent border-b border-transparent'
            : 'bg-white border-b border-gray-100'
      }`}
    >
      <div className="container-main h-16 px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-9 h-9 bg-gradient-to-br from-brand-accent to-amber-400 rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-sm">
            AV
          </div>
          <span className={`text-xl font-bold hidden sm:block tracking-tight transition-colors duration-300 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Andy<span className={isDark ? 'text-brand-gold' : 'text-brand-accent'}>Visa</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <NavDropdown key={item.label} item={item} onOpenModal={openModal} isDark={isDark} />
          ))}
          <Link
            href="/blog"
            className={`text-sm font-medium transition-colors ${isDark ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-brand-accent'}`}
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors ${isDark ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-brand-accent'}`}
          >
            Liên hệ
          </Link>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+84708880000"
            className={`hidden sm:flex items-center gap-1.5 font-semibold text-sm transition-colors ${
              isDark ? 'text-white/90 hover:text-white' : 'text-brand-accent hover:text-brand-accent-dark'
            }`}
          >
            <Phone size={14} />
            <span>070.888.xxxx</span>
          </a>
          <button
            onClick={() => openModal()}
            className={`text-sm px-4 py-2 hidden sm:block rounded-full font-semibold transition-all duration-300 ${
              isDark
                ? 'bg-white/15 backdrop-blur-sm border border-white/30 text-white hover:bg-white hover:text-brand-accent'
                : 'btn-primary'
            }`}
          >
            Tư vấn ngay
          </button>
          <button
            className={`md:hidden p-1 transition-colors ${isDark ? 'text-white hover:text-white/70' : 'text-gray-600 hover:text-brand-accent'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-100 divide-y divide-gray-100 shadow-elevation-2">
          {NAV_ITEMS.map((item) => (
            <div key={item.label}>
              <button
                className="w-full flex items-center justify-between px-4 py-3.5 text-gray-700 hover:text-brand-accent"
                onClick={() => setOpenMobileMenu(openMobileMenu === item.label ? null : item.label)}
              >
                <span className="font-semibold text-sm">{item.label}</span>
                <ChevronDown size={15} className={`text-gray-400 transition-transform ${openMobileMenu === item.label ? 'rotate-180' : ''}`} />
              </button>
              {openMobileMenu === item.label && (
                <div className="bg-orange-50/40 px-4 pb-3">
                  {item.children.map((child) => (
                    <button
                      key={child.label}
                      onClick={() => { openModal(child.visaType); setIsMobileMenuOpen(false); }}
                      className="block w-full text-left py-2.5 text-sm text-gray-500 hover:text-brand-accent"
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/blog" className="block px-4 py-3.5 text-sm font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
          <Link href="/contact" className="block px-4 py-3.5 text-sm font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Liên hệ</Link>
          <div className="p-4 space-y-3">
            <a href="tel:+84708880000" className="flex items-center gap-2 text-brand-accent font-semibold text-sm">
              <Phone size={14} /> 070.888.xxxx
            </a>
            <button onClick={() => { openModal(); setIsMobileMenuOpen(false); }} className="btn-primary text-sm w-full">
              Tư vấn ngay
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
