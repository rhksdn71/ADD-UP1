
import { SiteData } from './types';

export const INITIAL_DATA: SiteData = {
  theme: {
    primaryColor: '#1e40af',
    secondaryColor: '#0f172a',
    accentColor: '#fbbf24',
    titleColor: '#0f172a',
    bodyTextColor: '#4b5563',
    fontSizeBase: 16,
    fontSizeHero: 72,
    fontFamily: 'sans',
    heroTitle: '성과가 쌓이는 마케팅 애드업',
    heroSubtitle: '단순한 광고 대행을 넘어 분양 현장의 "완판"을 유일한 목표로 삼습니다. 부동산 시장에 최적화된 독보적인 콘텐츠 전략과 고효율 DB 수집 시스템을 통해, 귀사의 프로젝트가 가장 빠르고 확실하게 분양 마감될 수 있도록 실질적인 성과를 만들어냅니다.',
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069',
  },
  services: [
    {
      id: 's1',
      title: '성과형 DB 마케팅',
      description: '실제 계약 가능성이 높은 타겟을 선별하여 고퀄리티 DB를 수집합니다. CPA 최적화를 통해 마케팅 효율을 극대화합니다.',
      icon: 'BarChart3',
    },
    {
      id: 's2',
      title: 'B2B 거점 전략',
      description: '부동산 시행사와 분양팀 사이의 유기적인 네트워크를 구축하고, 효율적인 업무 프로세스를 위한 플랫폼을 지원합니다.',
      icon: 'Briefcase',
    },
    {
      id: 's3',
      title: '콘텐츠 기반 바이럴',
      description: '단순 노출이 아닌 설득력 있는 스토리텔링 콘텐츠로 커뮤니티 내 강력한 브랜드 신뢰도를 형성합니다.',
      icon: 'MessageSquareText',
    },
    {
      id: 's4',
      title: '통합 퍼포먼스 캠페인',
      description: 'SA, DA, 인플루언서 마케팅을 하나로 묶어 끊김 없는 전환 흐름을 설계하는 애드업만의 통합 마케팅 믹스입니다.',
      icon: 'TrendingUp',
    },
  ],
  portfolio: [
    {
      id: 'p1',
      title: '하이엔드 주거 단지 성과형 캠페인',
      category: '퍼포먼스 / 콘텐츠',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=2070',
      description: '타겟 맞춤형 콘텐츠 제작 및 유입 경로 최적화로 사전 예약 목표치의 150% 조기 달성.',
    },
    {
      id: 'p2',
      title: '신도시 랜드마크 지식산업센터 완판',
      category: 'B2B / DB 마케팅',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070',
      description: '기업 수요자 타겟팅 정밀 광고를 통해 법인 계약률 80% 이상 확보 및 단기 완판 성공.',
    },
    {
      id: 'p3',
      title: '프리미엄 상업시설 지역 거점 마케팅',
      category: '바이럴 / 지역특화',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070',
      description: '지역 기반 맘카페 및 블로거 협업을 통한 배후 수요층 확보. 오픈 당일 방문객 역대 최고 기록.',
    },
  ],
  blog: [
    {
      id: 'b1',
      title: 'DB 수집만으로는 부족한 이유: 전환을 부르는 콘텐츠의 힘',
      excerpt: '단순 유입이 아닌 계약까지 이어지게 만드는 부동산 특화 스토리텔링 기법 공유.',
      date: '2024년 11월 25일',
      author: '애드업 전략팀',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015',
    },
    {
      id: 'b2',
      title: 'B2B 마케팅 관점에서 바라본 2025 분양 시장 전망',
      excerpt: '시행사와 대행사가 윈윈할 수 있는 새로운 협업 모델과 성과 측정 지표 가이드.',
      date: '2024년 11월 22일',
      author: '대표이사',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070',
    },
  ],
};
