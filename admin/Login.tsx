import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Lock, Mail, ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useApp();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate delay
    setTimeout(() => {
      login();
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-[var(--secondary)] mb-2">
            ADD UP<span className="text-[var(--primary)]">.</span>
          </h1>
          <p className="text-gray-500 font-medium">애드업 마케팅 CMS 접속</p>
        </div>

        <div className="bg-white rounded-[2rem] p-10 shadow-xl border border-gray-100">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">이메일 주소</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  defaultValue="addup@addup.co.kr"
                  required
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:ring-1 focus:ring-[var(--primary)] transition-all"
                  placeholder="이메일을 입력하세요"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">비밀번호</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  defaultValue="password"
                  required
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:ring-1 focus:ring-[var(--primary)] transition-all"
                  placeholder="비밀번호를 입력하세요"
                />
              </div>
            </div>
            
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--primary)] text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center shadow-lg shadow-[var(--primary)]/30 hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-70"
            >
              {loading ? "인증 중..." : "대시보드 로그인"}
              {!loading && <ArrowRight className="ml-2" size={20} />}
            </button>
          </form>

          <p className="text-center mt-8 text-sm text-gray-400">
            비밀번호를 잊으셨나요? 시스템 관리자에게 문의하세요.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;