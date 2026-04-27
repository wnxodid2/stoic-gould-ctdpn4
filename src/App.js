import React, { useState } from 'react';
import { 
  Sprout, Droplets, Sun, Shield, CalendarClock, Leaf, 
  Tractor, CheckSquare, Square, Plus, Trash2, ListTodo, X, Edit,
  LayoutDashboard, CalendarDays, CheckCircle2, AlertCircle, Sunrise, Waves,
  MapPin, Phone, User, Lock, KeyRound
} from 'lucide-react';

// 보령 물때표 Mock Data 생성기 (한 달치)
const generateTideData = () => {
  // 이번 주 7일 데이터 (상세 꿀팁 포함)
  const baseData = [
    { date: '4월 27일 (월)', tide: '11물', low: ['08:35 (141)', '20:53 (204)'], high: ['01:57 (659)', '14:23 (632)'], tip: '🐚 가벼운 갯벌 체험하기 무난한 날이에요.' },
    { date: '4월 28일 (화)', tide: '12물', low: ['09:17 (108)', '21:37 (166)'], high: ['02:40 (706)', '15:07 (685)'], tip: '🦀 해루질 하기 좋은 날! (야간 랜턴 준비)' },
    { date: '4월 29일 (수)', tide: '13물', low: ['09:58 (89)', '22:19 (140)'], high: ['03:22 (738)', '15:50 (723)'], tip: '🌊 야간 해루질 최적기! (조과 보장, 안전 장비 필수)' },
    { date: '4월 30일 (목)', tide: '14물', low: ['10:37 (83)', '23:01 (128)'], high: ['04:02 (755)', '16:32 (745)'], tip: '👑 해루질 황금물때! 얕은 곳에서 소라와 낙지를 노려보세요.' },
    { date: '5월 1일 (금)', tide: '사리', low: ['11:15 (89)', '23:42 (128)'], high: ['04:42 (758)', '17:13 (752)'], tip: '🌊 물이 가장 많이 빠지는 사리! 최고의 해루질 타이밍' },
    { date: '5월 2일 (토)', tide: '7물', low: ['11:53 (106)'], high: ['05:22 (748)', '17:55 (745)'], tip: '👨‍👩‍👧‍👦 주말 나들이로 가족들과 갯벌 체험하기 딱 좋은 날씨' },
    { date: '5월 3일 (일)', tide: '8물', low: ['00:24 (138)', '12:31 (132)'], high: ['06:03 (727)', '18:38 (725)'], tip: '🎣 물살이 적당하여 방파제 낚시하기 좋습니다.' },
  ];

  const daysOfWeek = ['일', '월', '화', '수', '목', '금', '토'];
  let fullData = [...baseData];

  // 나머지 24일치 데이터 자동 생성 (총 31일치)
  for (let i = 1; i <= 24; i++) {
    const d = new Date(2026, 4, 3 + i);
    const month = d.getMonth() + 1;
    const date = d.getDate();
    const dayStr = daysOfWeek[d.getDay()];

    const tideNum = (8 + i) % 15 || 15;
    const tideName = tideNum === 15 ? '사리' : tideNum === 8 ? '조금' : `${tideNum}물`;

    // 가상의 물때 수치 계산
    const baseLow = 140 + Math.sin(i) * 90;
    const low1 = Math.floor(baseLow);
    const low2 = Math.floor(baseLow + 20);

    let tip = '';
    if (low1 < 90) tip = '👑 해루질 황금물때';
    else if (low1 < 120) tip = '🌊 해루질 추천 날짜';
    else if (low1 > 200) tip = '🎣 낚시 추천 날짜';
    else tip = '🐚 가벼운 산책 및 갯벌 체험';

    fullData.push({
      date: `${month}월 ${date}일 (${dayStr})`,
      tide: tideName,
      low: [`0${Math.floor(Math.random()*5)+7}:30 (${low1})`, `2${Math.floor(Math.random()*3)}:40 (${low2})`],
      high: [`0${Math.floor(Math.random()*5)+1}:10 (6${Math.floor(Math.random()*90)})`, `1${Math.floor(Math.random()*5)+3}:20 (7${Math.floor(Math.random()*90)})`],
      tip: tip
    });
  }
  return fullData;
};

const BORYEONG_TIDE_DATA = generateTideData();

// 농산물 Mock Data
const CROP_DATA = [
  {
    id: 'potato',
    name: '감자 (봄)',
    description: '서늘한 기후를 좋아하는 구근 작물. 땅을 갈지 않는 무경운 자연농법으로 키우기 좋습니다.',
    plantMonths: [3, 4],
    growMonths: [5],
    harvestMonths: [6, 7],
    water: '자연 강우에 의존 (가뭄 시 볏짚 멀칭 위로 보충)',
    sunlight: '햇빛이 잘 드는 양지',
    pests: '들깨를 곁에 심어 해충을 쫓고(기피식물), 윤작(돌려짓기)으로 토양병을 예방합니다.',
    tips: '비닐 대신 주변의 마른 풀이나 볏짚으로 두껍게 피복(멀칭)해주면 풀 관리와 보습에 탁월합니다.',
    theme: 'from-amber-600 to-yellow-600',
    lightTheme: 'bg-amber-50 text-amber-900 border-amber-200'
  },
  {
    id: 'pepper',
    name: '고추',
    description: '여름철 햇빛을 듬뿍 받고 자라는 열매채소. 생물 다양성을 높여 건강하게 키웁니다.',
    plantMonths: [4, 5],
    growMonths: [6],
    harvestMonths: [7, 8, 9, 10],
    water: '짚 덮기로 수분 증발을 막아 꾸준한 습도 유지',
    sunlight: '일조량이 매우 풍부한 곳',
    pests: '파, 마늘, 부추 등 향이 강한 작물과 혼작하여 병해를 줄이고, 천적(무당벌레, 풀잠자리)을 유인합니다.',
    tips: '화학비료 대신 부숙된 완숙 퇴비나 자연 액비를 사용하고, 풀을 완전히 뽑지 않고 베어눕혀 토양 미생물을 살립니다.',
    theme: 'from-red-500 to-rose-600',
    lightTheme: 'bg-red-50 text-red-900 border-red-200'
  },
  {
    id: 'tomato',
    name: '토마토',
    description: '영양이 풍부한 열매채소. 자연의 생명력을 그대로 담아냅니다.',
    plantMonths: [4, 5],
    growMonths: [6],
    harvestMonths: [7, 8, 9],
    water: '뿌리가 깊게 내리도록 초기 이후에는 물을 줄여 야생성을 기름',
    sunlight: '햇빛이 강하고 통풍이 잘 되는 곳',
    pests: '바질이나 메리골드(금잔화)를 곁에 심어 선충을 방제하고 고유의 풍미를 향상시킵니다.',
    tips: '곁순을 질소질 비료 대신 천연 자재로 관리하며, 토양 자체의 힘을 기르는 데 집중합니다.',
    theme: 'from-rose-500 to-pink-600',
    lightTheme: 'bg-rose-50 text-rose-900 border-rose-200'
  },
  {
    id: 'cabbage',
    name: '배추 (가을)',
    description: '김장철 핵심 작물. 서늘한 기후와 생태계의 균형 속에서 속이 꽉 차게 자랍니다.',
    plantMonths: [8, 9],
    growMonths: [10],
    harvestMonths: [11, 12],
    water: '결구기에 수분이 필요하므로, 흙이 드러나지 않게 유기물 덮기 필수',
    sunlight: '반양지 ~ 양지',
    pests: '초기에는 한랭사를 씌워 나비의 접근을 물리적으로 차단하고, 주변에 결명자를 심어 청벌레를 분산시킵니다.',
    tips: '농약 없이 키우기 위해 벌레가 먹은 잎도 자연의 일부로 받아들이며, 다기작(여러 작물 섞어심기)으로 피해를 최소화합니다.',
    theme: 'from-emerald-500 to-green-600',
    lightTheme: 'bg-emerald-50 text-emerald-900 border-emerald-200'
  },
  {
    id: 'radish',
    name: '무 (김장용)',
    description: '가을 텃밭의 쌍두마차. 땅의 기운을 아래로 깊게 뻗어 내리는 작물입니다.',
    plantMonths: [8, 9],
    growMonths: [10],
    harvestMonths: [11, 12],
    water: '발아 후에는 건조하게 관리하여 잔뿌리 없이 곧게 뻗도록 유도',
    sunlight: '양지',
    pests: '생태계가 안정되면 벼룩잎벌레 피해가 줄어듭니다. 필요시 목초액/식물 추출물을 연하게 희석해 뿌립니다.',
    tips: '화학비료를 배제하고 파종 전 미리 땅에 유기물을 덮어두어 지렁이와 미생물이 떼알구조의 흙을 만들게 합니다.',
    theme: 'from-orange-500 to-amber-500',
    lightTheme: 'bg-orange-50 text-orange-900 border-orange-200'
  },
  {
    id: 'sweet_potato',
    name: '고구마',
    description: '거름기 없는 척박한 땅에서 오히려 알이 잘 맺히는 자연농법 최적화 작물입니다.',
    plantMonths: [5, 6],
    growMonths: [7, 8],
    harvestMonths: [9, 10],
    water: '초기 활착 이후 자연 강우에 전적으로 의존',
    sunlight: '햇빛이 아주 잘 드는 곳',
    pests: '두더지나 쥐 피해는 밭 주변에 기피 식물을 심거나 생태적 수용 범위 내에서 자연과 나눕니다.',
    tips: '거름을 전혀 주지 않은 땅(무투입)에 비닐 멀칭 없이 심어 흙이 스스로 숨쉬게 합니다.',
    theme: 'from-purple-600 to-fuchsia-600',
    lightTheme: 'bg-purple-50 text-purple-900 border-purple-200'
  },
  {
    id: 'garlic_onion',
    name: '마늘/양파',
    description: '추운 겨울을 이겨내며 땅의 생명력을 응축하는 월동 작물입니다.',
    plantMonths: [9, 10, 11],
    growMonths: [12, 1, 2, 3, 4],
    harvestMonths: [5, 6],
    water: '봄철 비가 적을 때 볏짚 멀칭 위로 물을 주어 흙의 미생물 활동을 돕습니다.',
    sunlight: '양지',
    pests: '건강한 흙에서는 토양병이 덜 발생합니다. 매년 자가 채종한 씨마늘을 사용하여 환경 적응력을 높입니다.',
    tips: '비닐 대신 낙엽, 볏짚 등으로 두껍게 이불을 덮어주어 혹한기를 견디게 하고 봄철 잡초를 방지합니다.',
    theme: 'from-slate-600 to-stone-600',
    lightTheme: 'bg-slate-50 text-slate-900 border-slate-200'
  }
];

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// 작물별 초기 체크리스트 데이터
const INITIAL_TODOS = {
  'potato': [
    { id: 1, text: '씨감자 눈 자르기', done: true },
    { id: 2, text: '주변 마른 풀 모아서 두껍게 덮어주기(멀칭)', done: false }
  ],
  'pepper': [
    { id: 1, text: '지주대 세우기', done: false },
    { id: 2, text: '사이에 부추나 파 심기(혼작)', done: false }
  ]
};

export default function App() {
  // 인증(비밀번호) 상태 관리
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // 앱 전체 상태 관리
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'scheduler', 'tide'
  const [tideView, setTideView] = useState('weekly'); // 'weekly' or 'monthly'
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1);

  // 스케줄러 데이터 상태
  const [crops, setCrops] = useState(CROP_DATA);
  const [activeCropId, setActiveCropId] = useState(crops[0]?.id);
  const activeCrop = crops.find(c => c.id === activeCropId) || crops[0];
  
  // 체크리스트 및 모달 상태
  const [todosMap, setTodosMap] = useState(INITIAL_TODOS);
  const [newTodo, setNewTodo] = useState('');
  
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [editingCropId, setEditingCropId] = useState(null);
  const [newCropForm, setNewCropForm] = useState({
    name: '', description: '',
    plantMonths: [], growMonths: [], harvestMonths: [],
    water: '', sunlight: '', pests: '', tips: ''
  });

  // ========== 로그인 처리 함수 ==========
  const handleLogin = (e) => {
    e.preventDefault();
    // ▼ 이곳의 '0000'을 원하시는 비밀번호로 변경하시면 됩니다. ▼
    if (passwordInput === '0000') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('비밀번호가 일치하지 않습니다.');
    }
  };

  const activeTodos = activeCrop ? (todosMap[activeCrop.id] || []) : [];

  // 할 일 관련 핸들러
  const toggleTodo = (cropId, todoId) => {
    setTodosMap(prev => ({
      ...prev,
      [cropId]: (prev[cropId] || []).map(todo => 
        todo.id === todoId ? { ...todo, done: !todo.done } : todo
      )
    }));
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (!newTodo.trim() || !activeCrop) return;
    
    setTodosMap(prev => ({
      ...prev,
      [activeCrop.id]: [...(prev[activeCrop.id] || []), { id: Date.now(), text: newTodo, done: false }]
    }));
    setNewTodo('');
  };

  const deleteTodo = (cropId, todoId) => {
    setTodosMap(prev => ({
      ...prev,
      [cropId]: (prev[cropId] || []).filter(todo => todo.id !== todoId)
    }));
  };

  // 작물 관리 핸들러
  const deleteCrop = (id) => {
    const updatedCrops = crops.filter(c => c.id !== id);
    setCrops(updatedCrops);
    if (activeCropId === id) {
      setActiveCropId(updatedCrops[0]?.id || null);
    }
  };

  const openAddModal = () => {
    setEditingCropId(null);
    setNewCropForm({
      name: '', description: '',
      plantMonths: [], growMonths: [], harvestMonths: [],
      water: '', sunlight: '', pests: '', tips: ''
    });
    setIsCropModalOpen(true);
  };

  const openEditModal = () => {
    if (!activeCrop) return;
    setEditingCropId(activeCrop.id);
    setNewCropForm({ ...activeCrop });
    setIsCropModalOpen(true);
  };

  const handleCropSubmit = (e) => {
    e.preventDefault();
    if (!newCropForm.name) return;
    
    if (editingCropId) {
      setCrops(crops.map(c => c.id === editingCropId ? { ...c, ...newCropForm } : c));
    } else {
      const newCrop = {
        ...newCropForm,
        id: 'crop_' + Date.now(),
        theme: 'from-emerald-500 to-green-600',
        lightTheme: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      };
      setCrops([...crops, newCrop]);
      setActiveCropId(newCrop.id);
    }
    setIsCropModalOpen(false);
  };

  const toggleMonth = (type, month) => {
    setNewCropForm(prev => {
      const current = prev[type];
      if (current.includes(month)) return { ...prev, [type]: current.filter(m => m !== month) };
      return { ...prev, [type]: [...current, month].sort((a,b)=>a-b) };
    });
  };

  const getMonthStatus = (crop, month) => {
    if (crop.plantMonths.includes(month)) return { bg: 'bg-lime-500 shadow-lime-500/40 text-lime-950', text: '파종' };
    if (crop.harvestMonths.includes(month)) return { bg: 'bg-orange-500 shadow-orange-500/40 text-white', text: '수확' };
    if (crop.growMonths.includes(month)) return { bg: 'bg-yellow-300 shadow-yellow-400/40 text-yellow-900', text: '생육' };
    return { bg: 'bg-gray-100/50 text-transparent', text: '' };
  };

  // 대시보드 통계 계산
  const plantingThisMonth = crops.filter(c => c.plantMonths.includes(currentMonth));
  const harvestingThisMonth = crops.filter(c => c.harvestMonths.includes(currentMonth));
  const growingThisMonth = crops.filter(c => c.growMonths.includes(currentMonth));
  
  // 모든 작물의 남은 할 일 수집
  const allPendingTodos = Object.entries(todosMap).flatMap(([cropId, todos]) => 
    todos
      .filter(t => !t.done)
      .map(t => ({ 
        ...t, 
        cropId, 
        cropName: crops.find(c => c.id === cropId)?.name || '알 수 없는 작물' 
      }))
  );

  // ========== 로그인 화면 렌더링 ==========
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-emerald-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* 배경 장식 */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-lime-400 to-transparent pointer-events-none"></div>
        <div className="absolute -top-20 -right-20 opacity-5 text-white">
          <Leaf className="w-96 h-96" />
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl p-8 sm:p-10 w-full max-w-md relative z-10 fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-lime-100 p-4 rounded-full text-emerald-700">
              <Lock className="w-10 h-10" />
            </div>
          </div>
          
          <h1 className="text-3xl font-extrabold text-center text-slate-800 mb-2">고민희의 느루정원</h1>
          <p className="text-center text-slate-500 font-medium mb-8">개인 기록 공간입니다. 비밀번호를 입력해주세요.</p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <KeyRound className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className={`block w-full pl-11 pr-4 py-3 bg-slate-50 border ${loginError ? 'border-red-300 focus:ring-red-500' : 'border-slate-200 focus:ring-emerald-500'} rounded-xl text-sm font-medium focus:outline-none focus:ring-2 transition-colors`}
                  placeholder="비밀번호 입력"
                  autoFocus
                />
              </div>
              {loginError && <p className="mt-2 text-sm font-bold text-red-500 text-center">{loginError}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl transition-colors shadow-lg shadow-emerald-600/30 mt-2"
            >
              입장하기
            </button>
          </form>
        </div>

        {/* Custom Styles for Login */}
        <style dangerouslySetInnerHTML={{__html: `
          .fade-in { animation: fadeIn 0.4s ease-in-out; }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}} />
      </div>
    );
  }

  // ========== 메인 앱 렌더링 ==========
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans pb-12">
      {/* Header & Navigation */}
      <header className="bg-emerald-950 shadow-xl relative overflow-hidden pt-8">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-lime-400 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-lime-400 p-3 rounded-2xl shadow-[0_0_20px_rgba(163,230,53,0.4)] rotate-3 shrink-0">
                <Tractor className="text-emerald-950 w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">고민희의 느루정원</h1>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-emerald-200/90 text-sm font-medium">
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-lime-400" />
                    <span>고민희</span>
                  </div>
                  <div className="hidden sm:block text-emerald-700">•</div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-lime-400" />
                    <span>충남 보령시 미산면 도흥리 438</span>
                  </div>
                  <div className="hidden sm:block text-emerald-700">•</div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-lime-400" />
                    <span>010-5838-3184</span>
                  </div>
                </div>
              </div>
            </div>
            {/* 로그아웃 버튼 */}
            <button 
              onClick={() => setIsAuthenticated(false)}
              className="bg-white/10 hover:bg-white/20 text-emerald-100 px-4 py-2 rounded-lg text-sm font-bold transition-colors border border-white/10"
            >
              잠금(로그아웃)
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 border-b border-emerald-800/50 mt-6 overflow-x-auto custom-scrollbar">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-6 py-3 font-bold text-sm rounded-t-xl transition-all whitespace-nowrap ${
                activeTab === 'dashboard' 
                  ? 'bg-slate-100 text-emerald-900 border-t-2 border-lime-400 shadow-[0_-4px_10px_rgba(0,0,0,0.1)]' 
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              대시보드 홈
            </button>
            <button 
              onClick={() => setActiveTab('scheduler')}
              className={`flex items-center gap-2 px-6 py-3 font-bold text-sm rounded-t-xl transition-all whitespace-nowrap ${
                activeTab === 'scheduler' 
                  ? 'bg-slate-100 text-emerald-900 border-t-2 border-lime-400 shadow-[0_-4px_10px_rgba(0,0,0,0.1)]' 
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
              }`}
            >
              <CalendarDays className="w-4 h-4" />
              작물 스케줄러
            </button>
            <button 
              onClick={() => setActiveTab('tide')}
              className={`flex items-center gap-2 px-6 py-3 font-bold text-sm rounded-t-xl transition-all whitespace-nowrap ${
                activeTab === 'tide' 
                  ? 'bg-slate-100 text-emerald-900 border-t-2 border-blue-400 shadow-[0_-4px_10px_rgba(0,0,0,0.1)]' 
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
              }`}
            >
              <Waves className="w-4 h-4" />
              보령 물때표
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ==================== 탭 1: 대시보드 홈 ==================== */}
        {activeTab === 'dashboard' && (
          <div className="flex flex-col gap-6 fade-in">
            {/* 상단 알림 배너 */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-[2rem] p-8 text-white shadow-lg relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10">
                <Sunrise className="w-64 h-64 -mt-10 -mr-10" />
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-extrabold mb-2">지금은 {currentMonth}월, 자연과 호흡하는 시기입니다.</h2>
                  <p className="text-emerald-100 font-medium text-lg">
                    화학비료 없이 흙의 생명력을 살리는 멋진 농사를 응원합니다.
                  </p>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 text-center">
                  <div className="text-sm font-bold text-emerald-100 mb-1">총 등록 작물</div>
                  <div className="text-4xl font-extrabold">{crops.length}<span className="text-xl ml-1">종</span></div>
                </div>
              </div>
            </div>

            {/* 상태 요약 카드 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 이번 달 파종 */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-lime-100 p-3 rounded-xl">
                    <Sprout className="w-6 h-6 text-lime-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">이번 달 파종/정식</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {plantingThisMonth.length > 0 ? (
                    plantingThisMonth.map(c => (
                      <span key={`p-${c.id}`} className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-sm font-bold text-slate-700">{c.name}</span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-sm font-medium">이번 달 파종할 작물이 없습니다.</span>
                  )}
                </div>
              </div>

              {/* 이번 달 생육 */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-yellow-100 p-3 rounded-xl">
                    <Leaf className="w-6 h-6 text-yellow-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">성장 중인 작물</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {growingThisMonth.length > 0 ? (
                    growingThisMonth.map(c => (
                      <span key={`g-${c.id}`} className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-sm font-bold text-slate-700">{c.name}</span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-sm font-medium">이번 달 성장기로 등록된 작물이 없습니다.</span>
                  )}
                </div>
              </div>

              {/* 이번 달 수확 */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <Sun className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">이번 달 수확</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {harvestingThisMonth.length > 0 ? (
                    harvestingThisMonth.map(c => (
                      <span key={`h-${c.id}`} className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-sm font-bold text-slate-700">{c.name}</span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-sm font-medium">이번 달 수확 예정 작물이 없습니다.</span>
                  )}
                </div>
              </div>
            </div>

            {/* 전체 할 일 모아보기 */}
            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200/60 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="w-7 h-7 text-indigo-500" />
                <h3 className="text-2xl font-bold text-slate-800">남은 농사 할 일 <span className="text-indigo-500 ml-1">{allPendingTodos.length}</span></h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allPendingTodos.length > 0 ? (
                  allPendingTodos.map(todo => (
                    <div key={`${todo.cropId}-${todo.id}`} className="flex items-center justify-between p-4 rounded-xl border bg-white border-slate-200 hover:border-indigo-300 transition-colors shadow-sm">
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => toggleTodo(todo.cropId, todo.id)}
                          className="text-slate-300 hover:text-indigo-500 transition-colors"
                        >
                          <Square className="w-6 h-6" />
                        </button>
                        <div>
                          <p className="text-sm font-bold text-indigo-600 mb-0.5">{todo.cropName}</p>
                          <p className="font-semibold text-slate-700">{todo.text}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full flex flex-col items-center justify-center py-12 text-slate-400">
                    <CheckCircle2 className="w-16 h-16 text-slate-200 mb-4" />
                    <p className="font-bold text-lg text-slate-500">모든 할 일을 마쳤습니다!</p>
                    <p className="text-sm mt-1">작물 스케줄러 탭에서 새로운 할 일을 추가해보세요.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 탭 2: 작물 스케줄러 ==================== */}
        {activeTab === 'scheduler' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 fade-in">
            {/* Left: Schedule Grid (Col Span 7) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200/60 overflow-hidden relative">
                <div className="p-6 border-b border-slate-100 flex flex-wrap justify-between items-center gap-4 bg-white">
                  <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                    <CalendarClock className="w-6 h-6 text-emerald-600" />
                    연간 재배 일정
                  </h2>
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="flex gap-4 text-sm font-bold">
                      <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-lime-500 shadow-sm"></span>파종</div>
                      <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-yellow-300 shadow-sm"></span>생육</div>
                      <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-orange-500 shadow-sm"></span>수확</div>
                    </div>
                    <button 
                      onClick={openAddModal}
                      className="bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold py-2 px-4 rounded-xl flex items-center gap-2 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> 작물 추가
                    </button>
                  </div>
                </div>

                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-sm border-separate border-spacing-y-2">
                    <thead>
                      <tr className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <th className="px-4 py-2 text-left w-32">작물</th>
                        {MONTHS.map(m => <th key={m} className="px-1 py-2 text-center w-10">{m}월</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {crops.map((crop) => (
                        <tr 
                          key={crop.id} 
                          className={`transition-all duration-300 cursor-pointer rounded-2xl group
                            ${activeCropId === crop.id 
                              ? 'bg-slate-50 shadow-md ring-2 ring-emerald-500/50 scale-[1.01]' 
                              : 'hover:bg-slate-50/80 hover:scale-[1.005]'
                            }`}
                          onClick={() => setActiveCropId(crop.id)}
                        >
                          <td className="px-4 py-3 rounded-l-2xl font-bold text-slate-700 whitespace-nowrap">
                            {crop.name}
                          </td>
                          {MONTHS.map((month, idx) => {
                            const status = getMonthStatus(crop, month);
                            return (
                              <td key={month} className={`p-1 ${idx === 11 ? 'rounded-r-2xl' : ''}`}>
                                <div className={`h-10 w-full rounded-xl flex items-center justify-center text-[11px] font-extrabold shadow-sm transition-all duration-300 ${status.bg}`}>
                                  {status.text}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right: Detail Card & Checklist (Col Span 5) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* 1. Dynamic Detail Card */}
              <div className={`bg-white rounded-[2rem] shadow-xl border border-slate-200/60 overflow-hidden transition-all duration-500 ${activeCrop ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                {activeCrop && (
                  <>
                    <div className={`bg-gradient-to-br ${activeCrop.theme} p-8 text-white relative overflow-hidden transition-colors duration-500`}>
                      <div className="relative z-10 flex justify-between items-start gap-4">
                        <div>
                          <h2 className="text-3xl font-extrabold mb-2">{activeCrop.name}</h2>
                          <p className="text-white/90 text-sm font-medium leading-relaxed max-w-[90%]">
                            {activeCrop.description}
                          </p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button 
                            onClick={openEditModal}
                            className="bg-white/20 hover:bg-white/40 p-2 rounded-xl transition-colors backdrop-blur-sm"
                            title="작물 수정"
                          >
                            <Edit className="w-5 h-5 text-white" />
                          </button>
                          <button 
                            onClick={() => deleteCrop(activeCrop.id)}
                            className="bg-white/20 hover:bg-red-500 p-2 rounded-xl transition-colors backdrop-blur-sm"
                            title="작물 삭제"
                          >
                            <Trash2 className="w-5 h-5 text-white" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-blue-50/80 rounded-2xl p-4 border border-blue-100">
                          <div className="flex items-center gap-2 text-blue-600 font-bold mb-2">
                            <Droplets className="w-5 h-5" /> 물 주기
                          </div>
                          <p className="text-sm text-slate-700 font-medium">{activeCrop.water}</p>
                        </div>
                        <div className="bg-orange-50/80 rounded-2xl p-4 border border-orange-100">
                          <div className="flex items-center gap-2 text-orange-600 font-bold mb-2">
                            <Sun className="w-5 h-5" /> 일조량
                          </div>
                          <p className="text-sm text-slate-700 font-medium">{activeCrop.sunlight}</p>
                        </div>
                      </div>

                      <div className={`rounded-2xl p-4 border ${activeCrop.lightTheme} transition-colors duration-500`}>
                        <div className="flex items-center gap-2 font-bold mb-2">
                          <Leaf className="w-5 h-5" /> 핵심 재배 꿀팁
                        </div>
                        <p className="text-sm font-medium leading-relaxed opacity-90">
                          {activeCrop.tips}
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                        <div className="flex items-center gap-2 text-slate-600 font-bold mb-2">
                          <Shield className="w-5 h-5" /> 자연 방제 및 관리
                        </div>
                        <p className="text-sm text-slate-700 font-medium">{activeCrop.pests}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* 2. Todo Checklist Widget */}
              <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200/60 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                    <ListTodo className="w-6 h-6 text-indigo-500" />
                    {activeCrop ? `${activeCrop.name} 할 일` : '체크리스트'}
                  </h2>
                  <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">
                    {activeTodos.filter(t => t.done).length} / {activeTodos.length} 완료
                  </span>
                </div>

                <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {activeCrop ? (
                    activeTodos.map(todo => (
                      <div 
                        key={todo.id} 
                        className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                          todo.done ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-white border-indigo-100 shadow-sm'
                        }`}
                      >
                        <button 
                          onClick={() => toggleTodo(activeCrop.id, todo.id)}
                          className="flex items-center gap-3 flex-1 text-left"
                        >
                          {todo.done ? (
                            <CheckSquare className="w-6 h-6 text-indigo-500 shrink-0" />
                          ) : (
                            <Square className="w-6 h-6 text-slate-300 shrink-0" />
                          )}
                          <span className={`text-sm font-semibold transition-all ${todo.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                            {todo.text}
                          </span>
                        </button>
                        <button 
                          onClick={() => deleteTodo(activeCrop.id, todo.id)}
                          className="text-slate-300 hover:text-red-500 transition-colors p-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-slate-400 text-sm py-4">작물을 선택해주세요.</p>
                  )}
                  {activeCrop && activeTodos.length === 0 && (
                    <p className="text-center text-slate-400 text-sm py-4">등록된 할 일이 없습니다. 👏</p>
                  )}
                </div>

                <form onSubmit={addTodo} className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder={activeCrop ? "이 작물에 대한 할 일 추가..." : "작물을 먼저 선택하세요"}
                    disabled={!activeCrop}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50"
                  />
                  <button 
                    type="submit"
                    disabled={!activeCrop}
                    className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-300 text-white p-3 rounded-xl transition-colors shadow-lg shadow-indigo-500/30 disabled:shadow-none"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 탭 3: 보령 물때표 ==================== */}
        {activeTab === 'tide' && (
          <div className="flex flex-col gap-6 fade-in">
            <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200/60 overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-blue-500 to-cyan-500 text-white relative">
                <div className="absolute right-4 top-4 opacity-10">
                  <Waves className="w-32 h-32" />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
                      <Waves className="w-7 h-7" />
                      보령(대천) 물때표
                    </h2>
                    <p className="text-blue-100 text-sm font-medium max-w-lg">
                      해루질, 낚시, 갯벌 체험 전 만조/간조 시간을 꼭 확인하세요. 간조 수치가 낮을수록 물이 많이 빠져 해루질에 유리합니다.
                    </p>
                  </div>
                  
                  {/* 서브 탭 (일주일 / 한달) */}
                  <div className="flex bg-white/20 p-1 rounded-xl backdrop-blur-sm shrink-0">
                    <button 
                      onClick={() => setTideView('weekly')}
                      className={`px-5 py-2 text-sm font-bold rounded-lg transition-colors ${tideView === 'weekly' ? 'bg-white text-blue-600 shadow-sm' : 'text-white hover:bg-white/10'}`}
                    >
                      일주일 요약 (꿀팁)
                    </button>
                    <button 
                      onClick={() => setTideView('monthly')}
                      className={`px-5 py-2 text-sm font-bold rounded-lg transition-colors ${tideView === 'monthly' ? 'bg-white text-blue-600 shadow-sm' : 'text-white hover:bg-white/10'}`}
                    >
                      한 달 전체보기
                    </button>
                  </div>
                </div>
              </div>

              {/* 일주일 요약 뷰 (카드 형태) */}
              {tideView === 'weekly' && (
                <div className="p-6 bg-slate-50">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {BORYEONG_TIDE_DATA.slice(0, 7).map((data, idx) => {
                      const isGoodDay = data.tip.includes('최적기') || data.tip.includes('황금물때') || data.tip.includes('사리');
                      return (
                        <div key={idx} className={`bg-white rounded-2xl p-5 border shadow-sm transition-all hover:shadow-md ${isGoodDay ? 'border-blue-300 ring-2 ring-blue-100' : 'border-slate-200'}`}>
                          <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                            <h3 className="font-extrabold text-slate-800 text-lg">{data.date}</h3>
                            <span className="bg-blue-100 text-blue-800 px-2.5 py-1 rounded-md text-xs font-bold">{data.tide}</span>
                          </div>
                          
                          <div className="flex flex-col gap-3 mb-5">
                            <div className="flex justify-between items-center text-sm">
                              <span className="font-bold text-slate-500 flex items-center gap-1.5"><span className="text-blue-400">▼</span> 간조(물빠짐)</span>
                              <div className="text-right">
                                {data.low.map((t, i) => <div key={i} className="font-bold text-blue-600">{t}</div>)}
                              </div>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                              <span className="font-bold text-slate-500 flex items-center gap-1.5"><span className="text-red-400">▲</span> 만조(물참)</span>
                              <div className="text-right">
                                {data.high.map((t, i) => <div key={i} className="font-bold text-red-500">{t}</div>)}
                              </div>
                            </div>
                          </div>

                          <div className={`p-3 rounded-xl text-sm font-bold ${isGoodDay ? 'bg-blue-50 text-blue-700' : 'bg-slate-50 text-slate-600'}`}>
                            {data.tip}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 한 달 전체보기 뷰 (테이블 형태) */}
              {tideView === 'monthly' && (
                <div className="p-6 overflow-x-auto">
                  <table className="w-full text-sm border-separate border-spacing-y-2">
                    <thead>
                      <tr className="text-slate-500 text-sm font-bold bg-slate-50">
                        <th className="px-4 py-3 text-center rounded-l-xl w-32">날짜</th>
                        <th className="px-4 py-3 text-center w-24">물때</th>
                        <th className="px-4 py-3 text-center">만조 (▲)</th>
                        <th className="px-4 py-3 text-center rounded-r-xl">간조 (▼)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BORYEONG_TIDE_DATA.map((data, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                          <td className="px-4 py-3 font-extrabold text-slate-700 text-center border-b border-slate-100">
                            {data.date}
                          </td>
                          <td className="px-4 py-3 text-center border-b border-slate-100">
                            <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded-md font-bold text-xs">{data.tide}</span>
                          </td>
                          <td className="px-4 py-3 text-center border-b border-slate-100">
                            <div className="flex flex-wrap justify-center gap-2">
                              {data.high.map((time, i) => (
                                <span key={i} className="text-red-500 font-bold bg-red-50 px-2 py-1 rounded-full text-xs">{time}</span>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center border-b border-slate-100">
                            <div className="flex flex-wrap justify-center gap-2">
                              {data.low.map((time, i) => (
                                <span key={i} className="text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded-full text-xs">{time}</span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="mt-4 p-4 bg-slate-50 text-xs text-slate-500 text-center font-medium rounded-xl">
                    * 괄호 안의 숫자는 조위(조석 표고)를 의미하며 단위는 cm입니다. 해루질이나 갯벌체험은 보통 간조 시간 전후 2시간이 적당합니다.
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Custom Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        
        .fade-in { animation: fadeIn 0.4s ease-in-out; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />

      {/* 작물 추가/수정 모달 */}
      {isCropModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl fade-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-800">{editingCropId ? '작물 정보 수정' : '새 작물 추가'}</h3>
              <button onClick={() => setIsCropModalOpen(false)} className="text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleCropSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">작물 이름</label>
                <input required type="text" value={newCropForm.name} onChange={e => setNewCropForm({...newCropForm, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50" placeholder="예: 상추" />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">한 줄 설명 (자연농법)</label>
                <input required type="text" value={newCropForm.description} onChange={e => setNewCropForm({...newCropForm, description: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50" placeholder="자연농법에 맞는 간단한 설명을 적어주세요." />
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <label className="block text-sm font-bold text-slate-800 mb-3">월별 재배 일정 선택</label>
                
                <div className="mb-3">
                  <span className="text-xs font-bold text-lime-600 block mb-1">🌱 파종/정식 (선택한 월: {newCropForm.plantMonths.join(', ') || '없음'})</span>
                  <div className="flex flex-wrap gap-1">
                    {MONTHS.map(m => (
                      <button key={`plant-${m}`} type="button" onClick={() => toggleMonth('plantMonths', m)} className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${newCropForm.plantMonths.includes(m) ? 'bg-lime-500 text-white shadow-md shadow-lime-500/30' : 'bg-white border border-slate-200 text-slate-400 hover:border-lime-500 hover:text-lime-500'}`}>{m}</button>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <span className="text-xs font-bold text-yellow-600 block mb-1">🌿 생육 (선택한 월: {newCropForm.growMonths.join(', ') || '없음'})</span>
                  <div className="flex flex-wrap gap-1">
                    {MONTHS.map(m => (
                      <button key={`grow-${m}`} type="button" onClick={() => toggleMonth('growMonths', m)} className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${newCropForm.growMonths.includes(m) ? 'bg-yellow-400 text-yellow-900 shadow-md shadow-yellow-400/30' : 'bg-white border border-slate-200 text-slate-400 hover:border-yellow-400 hover:text-yellow-600'}`}>{m}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-orange-600 block mb-1">🧺 수확 (선택한 월: {newCropForm.harvestMonths.join(', ') || '없음'})</span>
                  <div className="flex flex-wrap gap-1">
                    {MONTHS.map(m => (
                      <button key={`harvest-${m}`} type="button" onClick={() => toggleMonth('harvestMonths', m)} className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${newCropForm.harvestMonths.includes(m) ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30' : 'bg-white border border-slate-200 text-slate-400 hover:border-orange-500 hover:text-orange-500'}`}>{m}</button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">물 주기</label>
                  <input type="text" value={newCropForm.water} onChange={e => setNewCropForm({...newCropForm, water: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">일조량</label>
                  <input type="text" value={newCropForm.sunlight} onChange={e => setNewCropForm({...newCropForm, sunlight: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">자연 방제 및 관리</label>
                <input type="text" value={newCropForm.pests} onChange={e => setNewCropForm({...newCropForm, pests: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50" placeholder="예: 동반작물 혼작, 한랭사, 볏짚 멀칭 등" />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">재배 꿀팁</label>
                <textarea value={newCropForm.tips} onChange={e => setNewCropForm({...newCropForm, tips: e.target.value})} rows="2" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none"></textarea>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsCropModalOpen(false)} className="px-6 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">취소</button>
                <button type="submit" className="px-6 py-3 rounded-xl font-bold text-white bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/30 transition-colors">
                  {editingCropId ? '수정하기' : '추가하기'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}