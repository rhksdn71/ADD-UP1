
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Settings, Layout as LayoutIcon, FileText, Image, 
  Plus, Trash2, Edit2, LogOut, CheckCircle, BarChart3, 
  Users, MousePointer2, Type, Palette
} from 'lucide-react';
import Icon from '../components/Icon';

const AdminDashboard: React.FC = () => {
  const { data, updateTheme, updateContent, logout } = useApp();
  const [activeTab, setActiveTab] = useState<'theme' | 'services' | 'portfolio' | 'blog' | 'stats'>('stats');

  const StatCard = ({ title, value, icon: IconComp, trend }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-gray-50 rounded-xl text-[var(--primary)]">
          <IconComp size={24} />
        </div>
        <span className={`text-xs font-bold ${trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
          {trend}
        </span>
      </div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
    </div>
  );

  const ThemeSettings = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Colors Section */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="text-xl font-bold mb-6 flex items-center">
          <Palette className="mr-2 text-[var(--primary)]" size={20} /> 브랜드 색상 및 텍스트 색상
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-600">포인트 컬러 (ADD UP Blue)</label>
            <div className="flex items-center space-x-3">
              <input 
                type="color" 
                value={data.theme.primaryColor} 
                onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                className="w-12 h-12 border-0 rounded-xl cursor-pointer shadow-sm"
              />
              <span className="text-sm font-mono text-gray-400 uppercase">{data.theme.primaryColor}</span>
            </div>
          </div>
          <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-600">배경/서브 컬러</label>
            <div className="flex items-center space-x-3">
              <input 
                type="color" 
                value={data.theme.secondaryColor} 
                onChange={(e) => updateTheme({ secondaryColor: e.target.value })}
                className="w-12 h-12 border-0 rounded-xl cursor-pointer shadow-sm"
              />
              <span className="text-sm font-mono text-gray-400 uppercase">{data.theme.secondaryColor}</span>
            </div>
          </div>
          <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-600">제목 텍스트 색상</label>
            <div className="flex items-center space-x-3">
              <input 
                type="color" 
                value={data.theme.titleColor || data.theme.secondaryColor} 
                onChange={(e) => updateTheme({ titleColor: e.target.value })}
                className="w-12 h-12 border-0 rounded-xl cursor-pointer shadow-sm"
              />
              <span className="text-sm font-mono text-gray-400 uppercase">{data.theme.titleColor}</span>
            </div>
          </div>
          <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-600">본문 텍스트 색상</label>
            <div className="flex items-center space-x-3">
              <input 
                type="color" 
                value={data.theme.bodyTextColor || '#4b5563'} 
                onChange={(e) => updateTheme({ bodyTextColor: e.target.value })}
                className="w-12 h-12 border-0 rounded-xl cursor-pointer shadow-sm"
              />
              <span className="text-sm font-mono text-gray-400 uppercase">{data.theme.bodyTextColor}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Typography Section */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="text-xl font-bold mb-6 flex items-center">
          <Type className="mr-2 text-[var(--primary)]" size={20} /> 타이포그래피 및 크기
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-3">
                <label className="block text-sm font-bold text-gray-600">기본 본문 크기</label>
                <span className="text-[var(--primary)] font-bold">{data.theme.fontSizeBase}px</span>
              </div>
              <input 
                type="range" 
                min="12" 
                max="24" 
                step="1"
                value={data.theme.fontSizeBase}
                onChange={(e) => updateTheme({ fontSizeBase: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
              />
            </div>
            <div>
              <div className="flex justify-between mb-3">
                <label className="block text-sm font-bold text-gray-600">메인 히어로 제목 크기</label>
                <span className="text-[var(--primary)] font-bold">{data.theme.fontSizeHero}px</span>
              </div>
              <input 
                type="range" 
                min="40" 
                max="120" 
                step="1"
                value={data.theme.fontSizeHero}
                onChange={(e) => updateTheme({ fontSizeHero: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-4">시스템 글꼴 선택</label>
            <div className="grid grid-cols-1 gap-3">
              {[
                { id: 'sans', name: 'Inter (모던)', desc: '현대적이고 깨끗한 가독성' },
                { id: 'serif', name: 'Playfair (우아함)', desc: '고급스럽고 신뢰감 있는 느낌' },
                { id: 'mono', name: 'JetBrains (정밀)', desc: '데이터와 기술적인 느낌' }
              ].map((font) => (
                <button
                  key={font.id}
                  onClick={() => updateTheme({ fontFamily: font.id as any })}
                  className={`flex flex-col p-4 rounded-2xl border transition-all text-left ${data.theme.fontFamily === font.id ? 'border-[var(--primary)] bg-blue-50/50 ring-1 ring-[var(--primary)]' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <span className="font-bold text-gray-900">{font.name}</span>
                  <span className="text-xs text-gray-400">{font.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="text-xl font-bold mb-6 flex items-center">
          <LayoutIcon className="mr-2 text-[var(--primary)]" size={20} /> 히어로 섹션 텍스트 수정
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">메인 헤드라인</label>
            <input 
              type="text" 
              value={data.theme.heroTitle}
              onChange={(e) => updateTheme({ heroTitle: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all font-medium"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">서브 타이틀 (슬로건)</label>
            <textarea 
              rows={3}
              value={data.theme.heroSubtitle}
              onChange={(e) => updateTheme({ heroSubtitle: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all resize-none"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2">배경 이미지 URL</label>
            <input 
              type="text" 
              value={data.theme.heroImage}
              onChange={(e) => updateTheme({ heroImage: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const ServiceManager = () => {
    const removeService = (id: string) => {
      updateContent('services', data.services.filter(s => s.id !== id));
    };

    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold text-gray-900">서비스 관리</h3>
          <button className="bg-[var(--primary)] text-white px-6 py-2 rounded-xl font-bold flex items-center hover:opacity-90 transition-opacity">
            <Plus className="mr-2" size={18} /> 새 서비스 추가
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.services.map((service) => (
            <div key={service.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start group">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-[var(--primary)] mr-6">
                <Icon name={service.icon} size={24} />
              </div>
              <div className="flex-grow">
                <h4 className="font-bold text-lg mb-1">{service.title}</h4>
                <p className="text-sm text-gray-500 line-clamp-2 mb-4">{service.description}</p>
                <div className="flex space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-gray-400 hover:text-[var(--primary)] transition-colors"><Edit2 size={18} /></button>
                  <button onClick={() => removeService(service.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const PortfolioManager = () => {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold text-gray-900">포트폴리오 관리</h3>
          <button className="bg-[var(--primary)] text-white px-6 py-2 rounded-xl font-bold flex items-center hover:opacity-90 transition-opacity">
            <Plus className="mr-2" size={18} /> 항목 추가
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.portfolio.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm group">
              <div className="h-40 overflow-hidden relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute top-2 right-2 flex space-x-2">
                  <button className="p-2 bg-white/90 rounded-lg text-gray-600 hover:text-[var(--primary)]"><Edit2 size={14} /></button>
                  <button className="p-2 bg-white/90 rounded-lg text-gray-600 hover:text-red-500"><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="p-4">
                <span className="text-[10px] font-bold text-[var(--primary)] uppercase tracking-wider">{item.category}</span>
                <h4 className="font-bold text-gray-900 truncate">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ContentManager = () => {
    switch(activeTab) {
      case 'theme': return <ThemeSettings />;
      case 'services': return <ServiceManager />;
      case 'portfolio': return <PortfolioManager />;
      case 'stats': return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="방문자 수" value="2,450" icon={Users} trend="+12.5%" />
            <StatCard title="평균 체류 시간" value="4분 22초" icon={BarChart3} trend="+5.2%" />
            <StatCard title="CTA 전환율" value="18.4%" icon={MousePointer2} trend="+3.1%" />
            <StatCard title="진행 프로젝트" value="12" icon={CheckCircle} trend="0%" />
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-6">최근 활동</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-4">
                    <FileText size={18} />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-gray-900">"어반웨어" 포트폴리오 업데이트됨</p>
                    <p className="text-xs text-gray-400">2시간 전</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className="w-72 bg-[var(--secondary)] text-white p-8 flex flex-col fixed inset-y-0 z-50 shadow-2xl">
        <div className="mb-12">
          <h1 className="text-2xl font-black tracking-tighter">
            ADD UP<span className="text-[var(--primary)]"> CMS</span>
          </h1>
          <p className="text-white/40 text-xs mt-1 font-medium tracking-widest uppercase">관리자 패널 v2.1</p>
        </div>
        
        <nav className="flex-grow space-y-2">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'stats' ? 'bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/20' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <BarChart3 className="mr-3" size={20} /> 대시보드
          </button>
          <button 
            onClick={() => setActiveTab('theme')}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'theme' ? 'bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/20' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <Settings className="mr-3" size={20} /> 테마 및 디자인
          </button>
          <button 
            onClick={() => setActiveTab('services')}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'services' ? 'bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/20' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <LayoutIcon className="mr-3" size={20} /> 서비스 관리
          </button>
          <button 
            onClick={() => setActiveTab('portfolio')}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'portfolio' ? 'bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/20' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
          >
            <Image className="mr-3" size={20} /> 포트폴리오 관리
          </button>
        </nav>

        <div className="pt-8 border-t border-white/10">
          <button 
            onClick={logout}
            className="w-full flex items-center px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all font-medium"
          >
            <LogOut className="mr-3" size={20} /> 로그아웃
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow ml-72 p-10 max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              {activeTab === 'stats' ? '대시보드' : activeTab === 'theme' ? '디자인 시스템' : activeTab === 'services' ? '서비스 관리' : '포트폴리오'}
            </h2>
            <p className="text-gray-500">애드업 마케팅 웹사이트의 모든 디자인과 콘텐츠를 실시간으로 제어합니다.</p>
          </div>
          <div className="flex items-center space-x-4">
             <Link to="/" className="bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl text-sm font-bold flex items-center hover:bg-gray-50 shadow-sm transition-all active:scale-95">
               라이브 사이트 미리보기
             </Link>
          </div>
        </header>

        <ContentManager />
      </main>
    </div>
  );
};

export default AdminDashboard;
