
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Twitter, Linkedin, Github } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data } = useApp();
  const location = useLocation();
  
  const navLinks = [
    { name: '홈', path: '/', isSection: false },
    { name: '서비스', path: 'services', isSection: true },
    { name: '포트폴리오', path: 'portfolio', isSection: true },
    { name: '인사이트', path: 'blog', isSection: true },
    { name: '문의하기', path: 'contact', isSection: true },
    { name: '관리자', path: '/admin', isSection: false },
  ];

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, sectionId: string) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-black tracking-tighter text-[var(--secondary)]">
              ADD UP<span className="text-[var(--primary)]">.</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.isSection ? (
                <a
                  key={link.name}
                  href={`#${link.path}`}
                  onClick={(e) => handleSectionClick(e, link.path)}
                  className="text-sm font-bold text-gray-500 hover:text-[var(--primary)] transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm font-bold text-gray-500 hover:text-[var(--primary)] transition-colors"
                >
                  {link.name}
                </Link>
              )
            ))}
            <button 
              onClick={(e) => handleSectionClick(e, 'contact')}
              className="bg-[var(--primary)] text-white px-7 py-2.5 rounded-2xl text-sm font-black hover:shadow-xl hover:shadow-[var(--primary)]/20 transition-all active:scale-95"
            >
              견적 문의
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 py-6 shadow-2xl animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            link.isSection ? (
              <a
                key={link.name}
                href={`#${link.path}`}
                className="block px-8 py-4 text-base font-black text-gray-700 hover:bg-gray-50 hover:text-[var(--primary)]"
                onClick={(e) => handleSectionClick(e, link.path)}
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.path}
                className="block px-8 py-4 text-base font-black text-gray-700 hover:bg-gray-50 hover:text-[var(--primary)]"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            )
          ))}
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="relative bg-white/40 backdrop-blur-sm border-t border-gray-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-3xl font-black text-[var(--secondary)] mb-8">
              ADD UP<span className="text-[var(--primary)]">.</span>
            </h2>
            <p className="text-gray-500 mb-10 leading-relaxed font-medium">
              분양 현장의 확실한 성과와 완판을 약속하는<br/>대한민국 No.1 부동산 전략 마케팅 그룹.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[var(--primary)] hover:border-[var(--primary)] hover:shadow-lg transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-8">Service</h3>
            <ul className="space-y-5 text-gray-600 font-bold">
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">성과형 DB 마케팅</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">바이럴 스토리텔링</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">B2B 전략 제휴</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">현장 완판 컨설팅</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-8">Company</h3>
            <ul className="space-y-5 text-gray-600 font-bold">
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">About ADD UP</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Success Cases</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Join Our Team</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-8">Partnership</h3>
            <p className="text-sm text-gray-500 mb-6 font-medium">성과를 극대화할 수 있는 비즈니스 제안을 기다립니다.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="이메일 주소" 
                className="w-full bg-white border border-gray-100 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 text-sm font-medium"
              />
              <button className="absolute right-2 top-2 bg-[var(--primary)] text-white px-5 py-2 rounded-xl hover:opacity-90 transition-opacity font-black text-xs">
                구독
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 font-bold">
          <p>© 2024 ADD UP Marketing. Strategic Partner for Success.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-gray-600">Terms of Use</a>
            <a href="#" className="hover:text-gray-600">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
