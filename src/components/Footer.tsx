'use client';

import Link from 'next/link';
import { Facebook, Instagram, Youtube, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = [
  {
    column: 'Về AndyVisa',
    links: [
      { label: 'Giới thiệu', href: '/about' },
      { label: 'Tầm nhìn & Sứ mệnh', href: '/about' },
      { label: 'Tin tức & Blog', href: '/blog' },
      { label: 'Liên hệ chúng tôi', href: '/contact' },
    ],
  },
  {
    column: 'Dịch vụ',
    links: [
      { label: 'Visa Mỹ', href: '/services?cat=us' },
      { label: 'Visa Châu Âu', href: '/services?cat=eu' },
      { label: 'Visa Châu Á', href: '/services?cat=asia' },
      { label: 'Passport', href: '/services?cat=passport' },
    ],
  },
  {
    column: 'Hỗ trợ',
    links: [
      { label: 'FAQ', href: '/contact' },
      { label: 'Hướng dẫn & Tutorial', href: '/blog' },
      { label: 'Theo dõi đơn', href: '/contact' },
      { label: 'Liên hệ hỗ trợ', href: '/contact' },
    ],
  },
  {
    column: 'Pháp lý',
    links: [
      { label: 'Điều khoản sử dụng', href: '#' },
      { label: 'Chính sách bảo mật', href: '#' },
      { label: 'Chính sách cookie', href: '#' },
      { label: 'Chính sách hoàn tiền', href: '#' },
    ],
  },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: MessageCircle, href: '#', label: 'Zalo' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Main footer */}
      <div className="section-padding">
        <div className="container-main">
          {/* Top: logo + links */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
            {/* Brand col */}
            <div className="md:col-span-1">
              <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-brand-accent to-amber-400 rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-sm">
                  AV
                </div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">
                  Andy<span className="text-brand-accent">Visa</span>
                </span>
              </Link>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                Dịch vụ visa & passport chuyên nghiệp. Uy tín — Nhanh chóng — Trọn gói.
              </p>
              {/* Contact info */}
              <div className="space-y-2">
                <a href="tel:+84708880000" className="flex items-center gap-2 text-sm text-gray-600 hover:text-brand-accent transition-colors">
                  <Phone size={14} className="text-brand-accent flex-shrink-0" />
                  070.888.xxxx
                </a>
                <a href="mailto:support@andyvisa.com" className="flex items-center gap-2 text-sm text-gray-600 hover:text-brand-accent transition-colors">
                  <Mail size={14} className="text-brand-accent flex-shrink-0" />
                  support@andyvisa.com
                </a>
                <div className="flex items-start gap-2 text-sm text-gray-500">
                  <MapPin size={14} className="text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>TP. Hồ Chí Minh, Việt Nam</span>
                </div>
              </div>
            </div>

            {/* Links cols */}
            <div className="md:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {footerLinks.map((section) => (
                <div key={section.column}>
                  <h4 className="font-bold text-gray-900 mb-4 text-sm">{section.column}</h4>
                  <ul className="space-y-2.5">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-gray-500 hover:text-brand-accent transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
            <p className="text-xs sm:text-sm text-gray-400">
              © 2026 AndyVisa. All rights reserved. — Giấy phép kinh doanh số: xxxx/GP-BVHTTDL
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300 shadow-sm"
                  >
                    <Icon size={16} />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
