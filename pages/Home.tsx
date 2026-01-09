import React from 'react';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import { 
  ArrowRight, 
  TrendingUp, 
  ArrowUpRight,
  ShieldCheck,
  MousePointerClick,
  Mail,
  Phone
} from 'lucide-react';

const Home: React.FC = () => {
  const { data } = useApp();

  const scrollToContact = () => {
    const element = document.getElementById('contact');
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
  };

  const renderHighlightedText = (text: string) => {
    if (!text) return '';
    const parts = text.split('"완판"');
    if (parts.length === 1) return text;
    return (
      <>
        {parts[0]}
        <strong className="text-[var(--primary)] font-black drop-shadow-sm">"완판"</strong>
        {parts[1]}
      </>
    );
  };

  return (
    <article className="relative min-h-screen bg-transparent">
      {/* Visual Blobs */}
      <div className="blob top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-blue-400/10" style={{ animationDuration: '30s' }}></div>
      <div className="blob top-[20%] right-[-10%] w-[35vw] h-[35vw] bg-indigo-400/10" style={{ animationDelay: '-5s', animationDuration: '35s' }}></div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <header className="z-10 text-center lg:text-left relative">
              <div className="inline-flex items-center px-4 py-2 rounded-full glass border border-blue-100/50 text-[var(--primary)] text-sm font-bold mb-10 shadow-sm animate-fade-in">
                <ShieldCheck size={16} className="mr-2" />
                <span>부동산 분양 광고·완판 특화 솔루션</span>
              </div>
              <h1 
                className="font-black tracking-tight mb-8 leading-[1.05]"
                style={{ fontSize: 'var(--hero-font-size)', color: 'var(--title-color)' }}
              >
                <span className="block mb-3 opacity-90">성과가 쌓이는</span>
                <span className="flex flex-wrap justify-center lg:justify-start items-center">
                  <span>마케팅 </span>
                  <span className="ml-3 text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] via-blue-600 to-indigo-500">애드업</span>
                </span>
              </h1>
              <p className="mb-14 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium text-gray-500 bg-white/10 backdrop-blur-[2px] rounded-xl p-2" style={{ fontSize: 'calc(var(--base-font-size) * 1.15)' }}>
                {renderHighlightedText(data.theme.heroSubtitle)}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0">
                <button 
                  onClick={scrollToContact}
                  className="w-full sm:w-auto bg-[var(--primary)] text-white px-12 py-6 rounded-2xl font-black text-xl flex items-center justify-center hover:shadow-[0_25px_50px_-12px_rgba(30,64,175,0.4)] hover:-translate-y-1.5 transition-all duration-300 active:scale-[0.98]"
                >
                  무료 완판 컨설팅 신청 <ArrowRight className="ml-3" size={24} />
                </button>
                <div className="hidden sm:flex items-center ml-10 text-gray-400 font-bold text-sm bg-white/40 backdrop-blur-md px-5 py-3 rounded-full border border-white/60">
                  <MousePointerClick size={18} className="mr-2" /> <span>실시간 상담 가능</span>
                </div>
              </div>
            </header>

            <div className="relative z-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)]/30 to-purple-500/20 rounded-[4rem] rotate-6 blur-3xl opacity-20 animate-pulse"></div>
              <figure className="relative glass p-4 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] border border-white/80">
                <img src={data.theme.heroImage} alt="애드업 마케팅 부동산 분양 실적 지표" className="rounded-[3.5rem] w-full object-cover aspect-[4/3.5] shadow-inner" />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-40 overflow-hidden bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <header className="text-center mb-28">
            <span className="text-[var(--primary)] font-black text-sm tracking-[0.5em] uppercase mb-6 block">Our Core Solution</span>
            <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight text-[var(--secondary)]">
              압도적 <span className="text-[var(--primary)]">완판</span>을 위한<br/>전략적 서비스
            </h2>
            <p className="max-w-2xl mx-auto text-xl text-gray-500 font-medium">분양 현장의 특성을 철저히 분석하여 최적화된 마케팅 믹스를 제안합니다.</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.services.map((service) => (
              <section key={service.id} className="group relative">
                <div className="glass h-full p-12 rounded-[3rem] border border-white/60 hover:border-[var(--primary)]/20 hover:shadow-2xl hover:translate-y-[-12px] transition-all duration-500 relative overflow-hidden bg-white/30">
                  <div className="w-16 h-16 bg-white/60 rounded-2xl flex items-center justify-center text-[var(--primary)] mb-10 group-hover:scale-110 group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-500 shadow-sm">
                    <Icon name={service.icon} size={32} />
                  </div>
                  <h3 className="text-2xl font-black mb-6">{service.title}</h3>
                  <p className="leading-relaxed text-gray-500 font-medium mb-10">{service.description}</p>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-40 relative overflow-hidden bg-white/10 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <header className="flex flex-col lg:flex-row justify-between items-end mb-32 gap-10">
            <div>
              <span className="text-[var(--primary)] font-black text-sm tracking-[0.5em] uppercase mb-6 block">Success Records</span>
              <h2 className="text-5xl lg:text-7xl font-black text-[var(--secondary)] leading-tight">
                <span className="text-[var(--primary)]">실적</span>이 증명하는<br/>
                <span className="text-[var(--primary)]">완판</span>의 기록들
              </h2>
            </div>
            <button className="glass border border-white/60 text-[var(--secondary)] px-12 py-6 rounded-[2rem] font-black text-lg flex items-center hover:bg-[var(--primary)] hover:text-white transition-all group">
              전체 성공 사례 열람 <ArrowUpRight size={24} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {data.portfolio.map((item) => (
              <figure key={item.id} className="group relative rounded-[3.5rem] overflow-hidden aspect-[3/4.2] shadow-2xl bg-white/20 border border-white/40">
                <img src={item.image} alt={`${item.title} - ${item.category} 성공 사례`} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000" />
                <figcaption className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-12 flex flex-col justify-end">
                  <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] bg-[var(--primary)] px-4 py-1.5 rounded-full border border-white/20 w-fit mb-6">{item.category}</span>
                  <h3 className="text-3xl font-black text-white mb-6 leading-tight">{item.title}</h3>
                  <p className="text-white/60 text-lg mb-10 line-clamp-2 font-medium">{item.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 relative bg-white/30 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-5">
              <span className="text-[var(--primary)] font-black text-sm tracking-[0.5em] uppercase mb-8 block">Ready to sold out</span>
              <h2 className="text-5xl lg:text-6xl font-black text-[var(--secondary)] mb-12 leading-[1.15]">
                <span className="text-[var(--primary)]">완판</span>을 위한<br/>
                최고의 선택<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-blue-500 tracking-tight uppercase">ADD UP</span>
              </h2>
              
              <div className="space-y-12 mt-16">
                <div className="flex items-start">
                  <div className="w-16 h-16 glass rounded-2xl shadow-xl flex items-center justify-center text-[var(--primary)] mr-8 border border-white/80 bg-white/60">
                    <Phone size={28} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Direct call</p>
                    <p className="text-3xl font-black text-[var(--secondary)]">1666-1755</p>
                    <p className="text-3xl font-black text-[var(--secondary)]">010-3947-9473</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-16 h-16 glass rounded-2xl shadow-xl flex items-center justify-center text-[var(--primary)] mr-8 border border-white/80 bg-white/60">
                    <Mail size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Business Email</p>
                    <p className="text-3xl font-black text-[var(--secondary)] uppercase">addup@addup.co.kr</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white/70 p-12 lg:p-20 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.06)] border border-white/80 backdrop-blur-md">
                <form name="contact" method="POST" data-netlify="true" className="space-y-10">
                  <input type="hidden" name="form-name" value="contact" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label htmlFor="name" className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">성함/회사명</label>
                      <input type="text" id="name" name="name" required className="w-full bg-white/50 border-2 border-transparent rounded-2xl px-8 py-5 text-gray-900 font-bold focus:border-[var(--primary)] focus:bg-white transition-all shadow-sm" placeholder="주식회사 애드업" />
                    </div>
                    <div className="space-y-3">
                      <label htmlFor="phone" className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">연락처</label>
                      <input type="tel" id="phone" name="phone" required className="w-full bg-white/50 border-2 border-transparent rounded-2xl px-8 py-5 text-gray-900 font-bold focus:border-[var(--primary)] focus:bg-white transition-all shadow-sm" placeholder="010-0000-0000" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="message" className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">문의 내용</label>
                    <textarea id="message" name="message" rows={5} className="w-full bg-white/50 border-2 border-transparent rounded-3xl px-8 py-6 text-gray-900 font-bold focus:border-[var(--primary)] focus:bg-white transition-all shadow-sm resize-none" placeholder="문의하실 내용을 입력해주세요."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-[var(--primary)] text-white py-8 rounded-[2rem] font-black text-2xl hover:shadow-xl transition-all flex items-center justify-center group">
                    완판 컨설팅 신청하기
                    <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" size={28} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

export default Home;