import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  BookOpen, 
  Calculator, 
  TrendingUp, 
  CheckCircle, 
  Send, 
  Settings, 
  Sparkles, 
  Menu, 
  Search, 
  ArrowRight,
  Info,
  Loader2,
  Lock,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  RefreshCw,
  Award
} from 'lucide-react';
import { TabType, ChatMessage } from '../types';

interface PhoneSimulatorProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  alpha: number;
  setAlpha: (val: number) => void;
  wellWidth: number;
  setWellWidth: (val: number) => void;
  errorRate: number;
  aiMessages: ChatMessage[];
  onSendMessage: (msg: string) => void;
}

export default function PhoneSimulator({
  currentTab,
  onTabChange,
  alpha,
  setAlpha,
  wellWidth,
  setWellWidth,
  errorRate,
  aiMessages,
  onSendMessage
}: PhoneSimulatorProps) {
  const [chatInput, setChatInput] = useState('');
  const [deriveStepDetail, setDeriveStepDetail] = useState(false);
  const [isLCollapse, setIsLCollapse] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages]);

  useEffect(() => {
    if (wellWidth < 0.5) {
      setIsLCollapse(true);
    } else {
      setIsLCollapse(false);
    }
  }, [wellWidth]);

  // Compute Gaussian Trial Wave points for SVG plotting (Theory Stage, Verify Stage)
  const getWavePath = (a: number) => {
    const width = 300;
    const height = 150;
    const centerY = 130;
    const points: string[] = [];
    
    for (let x = 0; x <= width; x += 3) {
      const normalizedX = (x - width / 2) / 35; 
      // Gaussian: e^{-alpha * x^2}
      const y = centerY - (50 / Math.sqrt(a)) * Math.exp(-(normalizedX * normalizedX) * a);
      points.push(`${x},${y}`);
    }
    return `M ${points.join(' L ')}`;
  };

  // Well bound points
  const getPotentialWellPath = () => {
    // Left well wall is at x = center - LScale, Right well wall is at center + LScale
    const center = 150;
    const wellBound = 40 * wellWidth; // scaling for preview
    const leftX = Math.max(10, center - wellBound);
    const rightX = Math.min(290, center + wellBound);
    return `M 0,20 L ${leftX},20 L ${leftX},130 L ${rightX},130 L ${rightX},20 L 300,20`;
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    onSendMessage(chatInput.trim());
    setChatInput('');
  };

  return (
    <div className="relative mx-auto w-full max-w-[390px] h-[820px] rounded-[52px] border-[14px] border-neutral-900 bg-[#050505] shadow-2xl overflow-hidden flex flex-col font-sans select-none ring-1 ring-white/10">
      
      {/* Phone Notch/Island */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-neutral-900 rounded-b-[20px] z-[100] flex items-center justify-center">
        <div className="w-20 h-3 bg-black rounded-full mb-1"></div>
      </div>

      {/* Phone StatusBar */}
      <div className="h-10 pt-3 px-8 flex justify-between items-center text-[11px] text-white/50 z-[90] font-mono select-none">
        <span>09:41</span>
        <div className="flex items-center gap-1.5">
          <span>5G</span>
          <div className="w-5 h-2.5 border border-white/40 rounded-sm p-0.5 flex">
            <div className="h-full w-4 bg-white/75 rounded-2xs"></div>
          </div>
        </div>
      </div>

      {/* Mobile Top AppBar */}
      <header className="px-5 py-3 flex justify-between items-center bg-[#131313]/90 backdrop-blur-md border-b border-white/5 z-50">
        <div className="flex items-center gap-2">
          <Menu className="w-5 h-5 text-neutral-400 cursor-pointer" />
          <h1 className="text-sm font-semibold tracking-tight text-white">Variational Method</h1>
        </div>
        <div className="flex items-center gap-3">
          <Search className="w-4 h-4 text-neutral-400" />
          <div className="w-7 h-7 rounded-full border border-[#a8cfbc]/40 overflow-hidden">
            <img 
              alt="Researcher" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuADRMQtRdzGVnVaOdPcnSL972IJ8ZS-Ty10Phv5WZicSfhh9R1oJbH6Oy8Og7J_CmuBZIZVHqUJgGp8-qrCYeS-K87zujf3uC-q-kdOwy-2x25AXbxqfO-mvmUqswXIKBPlXbzEoV8RnIDz6-JxCDKA77FFMn4H1DDFJRmHtb_Pc0_oVouIMdYHaluKE06xtlfAk5eZI49sEwWP9n_S216vkAqG0R0anMago0X9VaVIfPpU2R_R6goOrnx0YiMibRsrros4sIpmIDU"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      {/* Screen Container */}
      <div className="flex-1 overflow-y-auto px-4 pb-28 pt-2 space-y-5 scrollbar-thin">
        
        {/* 1. HOME TAB */}
        {currentTab === 'home' && (
          <div className="space-y-5 animate-fade-in text-left">
            <div>
              <span className="inline-block px-2.5 py-0.5 text-[9px] font-mono tracking-widest text-[#a8cfbc] bg-[#a8cfbc]/10 border border-[#a8cfbc]/20 rounded-full uppercase mb-2">
                Chapter 06
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-white glow-text">결론 및 제언</h2>
              <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
                변분법을 활용한 양자 역학적 해석의 여정을 마무리하며, 본 연구가 제시하는 핵심 성과와 미래 지향적인 탐구 방향을 정리합니다.
              </p>
            </div>

            {/* Blockquote Glasscard */}
            <div className="p-5 rounded-2xl bg-[#171717]/60 border border-white/5 relative overflow-hidden backdrop-blur-md">
              <span className="text-4xl font-serif text-[#a8cfbc]/40 block leading-none select-none">“</span>
              <p className="text-sm font-semibold tracking-tight text-white leading-snug -mt-2">
                &quot;고교 수준의 미적분학 도구를 통해 현대 양자역학의 기저 상태 에너지를 <span className="text-[#cdc996]">성공적으로 재현</span>하였습니다.&quot;
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-[1px] w-8 bg-[#a8cfbc]/30"></div>
                <span className="text-[9px] font-mono uppercase text-neutral-500">Research Conclusion Summary</span>
              </div>
            </div>

            {/* Suggestions */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#cdc996] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> 향후 연구 제언
              </h4>
              <div className="space-y-2">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-neutral-400">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono text-[#a8cfbc]/40">01</span>
                    <span className="text-xs font-semibold text-neutral-200">경계 조건 만족 시험 함수</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    단순 가우시안 형태를 넘어, 무한 우물 경계를 충족하는 함수($\sin$ 배율 등)를 연합하여 엄밀도를 정량화할 수 있습니다.
                  </p>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-neutral-400">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono text-[#a8cfbc]/40">02</span>
                    <span className="text-xs font-semibold text-neutral-200">비대칭 퍼텐셜 확장</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    조화 진동자 이외에도 비대칭 물리계(Morse Potential 등)에 변분법을 도입하여 한계 범용성을 테스트합니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[9px] font-mono text-neutral-500 uppercase">Completion Rate</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-lg font-bold text-white">100%</span>
                  <span className="text-[8px] text-[#a8cfbc]">REACHED</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#a8cfbc] to-[#cdc996] w-full"></div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[9px] font-mono text-neutral-500 uppercase">Academic Validation</span>
                <div className="flex items-center gap-1 mt-1.5 text-xs text-[#a8cfbc] font-semibold">
                  <span>Verified</span>
                  <Award className="w-3.5 h-3.5 text-[#cdc996]" />
                </div>
                <p className="text-[9px] text-neutral-500 mt-1 lines-2">Schrodinger 정해와 엄연 일치 확인.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#171717]/40 border border-white/5 text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-xs text-neutral-300">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                <span>실시간 보고서 전문 해석 챗봇 연동 완료</span>
              </div>
              <button 
                onClick={() => onTabChange('chat')}
                className="w-full py-2 bg-[#a8cfbc] text-[#113729] font-semibold text-xs rounded-xl hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-1"
              >
                <span>AI 튜터에게 질문하기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* 2. THEORY TAB */}
        {currentTab === 'theory' && (
          <div className="space-y-5 animate-fade-in text-left">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">배경 이론</h2>
              <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
                양자역학에서 변분 원리는 바닥 상태 에너지를 기하 근사적으로 확보하는 강력한 기법 중 하나입니다.
              </p>
            </div>

            {/* Interactive Graph Box */}
            <div className="p-4 rounded-2xl bg-[#171717] border border-white/5 space-y-4">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <h3 className="font-semibold text-white">Potential V(x) & Wave Function</h3>
                  <span className="text-[9px] font-mono tracking-widest text-[#cdc996] uppercase">Interactive Simulation</span>
                </div>
                <Info className="w-4 h-4 text-[#a8cfbc]" />
              </div>

              {/* SVG Canvas for Wave + Well */}
              <div className="relative w-full h-[160px] bg-[#0e0e0e] border border-white/[0.03] rounded-xl overflow-hidden flex items-center justify-center">
                <svg className="w-full h-full p-2">
                  <defs>
                    <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a8cfbc" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#cdc996" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  {/* Infinite Potential Walls + Harmonic Perturbation V(x) */}
                  <path 
                    d="M 10 10 L 40 10 L 40 130 Q 150 70 260 130 L 260 10 L 290 10" 
                    fill="none" 
                    stroke="#414844" 
                    strokeWidth="1.5"
                  />
                  <line x1="40" y1="130" x2="260" y2="130" stroke="#414844" strokeWidth="1" strokeDasharray="3,3" />

                  {/* Gaussian Wave Path */}
                  <path 
                    d={getWavePath(alpha)} 
                    fill="none" 
                    stroke="url(#waveGrad)" 
                    strokeWidth="2.5"
                    className="drop-shadow-[0_0_6px_rgba(168,207,188,0.4)]"
                  />
                </svg>

                {/* legend */}
                <div className="absolute top-2 right-2 text-[8px] bg-black/70 p-1.5 rounded border border-white/5">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
                    <span className="text-neutral-400">Potential V(x)</span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-[#a8cfbc] rounded-full"></span>
                    <span className="text-neutral-400">{"Trial Wave \\psi(x,\\alpha)"}</span>
                  </div>
                </div>
              </div>

              {/* Slider Controller */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400 font-mono text-[10px]">Parameter \alpha (Wave Width)</span>
                  <span className="px-2 py-0.5 bg-[#a8cfbc]/10 border border-[#a8cfbc]/30 rounded-full font-mono font-bold text-[#a8cfbc]">
                    {alpha.toFixed(2)}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="0.1" 
                  max="2.0" 
                  step="0.01" 
                  value={alpha} 
                  onChange={(e) => setAlpha(parseFloat(e.target.value))}
                  className="w-full accent-[#a8cfbc] h-1 bg-neutral-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[8px] font-mono uppercase text-neutral-500">
                  <span>Narrow (High \alpha)</span>
                  <span>Wide (Low \alpha)</span>
                </div>
              </div>
            </div>

            {/* Explanations Grid */}
            <div className="grid grid-cols-1 gap-3">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 relative">
                <div className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-full bg-[#a8cfbc] text-black text-[10px] font-bold flex items-center justify-center">
                  1
                </div>
                <h4 className="text-xs font-semibold text-white ml-5 mb-1.5">Variational Principle 수식</h4>
                <div className="bg-black/40 p-2 border border-white/5 rounded font-mono text-[10px] text-center text-[#a8cfbc]">
                  {"E[\\psi] = \\langle \\psi|H|\\psi \\rangle / \\langle \\psi|\\psi \\rangle \\geq E_0"}
                </div>
                <p className="text-[11px] text-neutral-400 mt-2 leading-relaxed">
                  {"임의의 정규화된 시범 파동함수로 유도된 기댓값은 항상 실제 바닥 상태의 에너지 E_0보다 크거나 같습니다."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 relative">
                <div className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-full bg-[#cdc996] text-black text-[10px] font-bold flex items-center justify-center">
                  2
                </div>
                <h4 className="text-xs font-semibold text-white ml-5 mb-1">변화의 최소화 (Minimization)</h4>
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  매개변수 $\alpha$를 미적분 분석으로 최소화하여 기저 상태 최고 근사 정합률(98%)을 회복합니다.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. DERIVE TAB */}
        {currentTab === 'derive' && (
          <div className="space-y-5 animate-fade-in text-left">
            <div>
              <span className="inline-block px-2.5 py-0.5 text-[9px] font-mono tracking-widest text-[#a8cfbc] bg-[#a8cfbc]/10 border border-[#a8cfbc]/20 rounded-full uppercase mb-2">
                Mathematical Derivation
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-white">수학적 유도 과정</h2>
              <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
                파동 함수에 가해진 변분 대수 및 연쇄 미분 정당성을 미분 계수 도구로 산포 정형화합니다.
              </p>
            </div>

            {/* Stepper Steps */}
            <div className="space-y-4 relative pl-4 border-l border-white/5">
              
              {/* Step 1 */}
              <div className="relative">
                <div className="absolute -left-[25px] w-[18px] h-[18px] rounded-full bg-[#a8cfbc] text-black text-[9px] font-mono font-bold flex items-center justify-center">
                  01
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-white">기본 파동함수 정의</h4>
                    <span className="text-[8px] px-1.5 py-0.5 bg-white/5 rounded text-neutral-400 uppercase">Intro</span>
                  </div>
                  <div className="p-2 bg-black/40 border border-[#a8cfbc]/20 rounded-lg text-center font-mono text-[10px] text-[#a8cfbc]">
                    {"\\psi(x) = A \\cdot e^{-\\alpha x^2}"}
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <div className="absolute -left-[25px] w-[18px] h-[18px] rounded-full bg-neutral-800 text-neutral-400 text-[9px] font-mono font-bold flex items-center justify-center">
                  02
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-white">{"1차 미분 (d\\psi / dx)"}</h4>
                    <span className="text-[8px] px-1.5 py-0.5 bg-white/5 rounded text-neutral-400 uppercase">Chain Rule</span>
                  </div>
                  <div className="p-2 bg-black/40 border border-white/5 rounded-lg text-center font-mono text-[10px] text-white">
                    {"d\\psi / dx = -2\\alpha x \\cdot \\psi(x)"}
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative">
                <div className="absolute -left-[25px] w-[18px] h-[18px] rounded-full bg-neutral-800 text-neutral-400 text-[9px] font-mono font-bold flex items-center justify-center">
                  03
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-white">{"2차 미분 (d^2\\psi / dx^2)"}</h4>
                    <span className="text-[8px] px-1.5 py-0.5 bg-[#a8cfbc]/10 text-[#a8cfbc] rounded uppercase font-mono font-bold">Product Rule</span>
                  </div>
                  <div className="p-2 bg-black/40 border border-[#a8cfbc]/20 rounded-lg text-center font-mono text-[10px] text-[#cdc996] shadow-[0_0_12px_rgba(168,207,188,0.1)]">
                    {"d^2\\psi / dx^2 = (4\\alpha^2 x^2 - 2\\alpha)\\psi"}
                  </div>
                </div>
              </div>

              {/* Collapsible Steps 4-11 */}
              <div className="relative">
                <button 
                  onClick={() => setDeriveStepDetail(!deriveStepDetail)}
                  className="w-full text-left p-3 bg-white/[0.02] border border-[#a8cfbc]/10 hover:bg-neutral-800/40 border-dashed rounded-xl transition-all"
                >
                  <div className="flex items-center justify-between text-[11px] text-neutral-400">
                    <div className="flex items-center gap-1.5">
                      <span>{deriveStepDetail ? "간략히 보기" : "나머지 8단계 더 보기"}</span>
                      {deriveStepDetail ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 bg-neutral-800 rounded font-mono text-neutral-500">4-11 단계</span>
                  </div>
                </button>

                {deriveStepDetail && (
                  <div className="mt-2 p-3 bg-black/60 border border-white/5 rounded-xl space-y-3 text-[10px] text-neutral-400 leading-relaxed font-mono">
                    <p className="text-neutral-300 font-semibold text-xs border-b border-white/5 pb-1">계산 유도 압축 브리핑:</p>
                    <div>
                      <span className="text-[#a8cfbc]">STEP 4:</span> {"가우시안 적분을 적용해 규격화 상수 A = (2\\alpha/\\pi)^{1/4} 유도 성공."}
                    </div>
                    <div>
                      <span className="text-[#a8cfbc]">STEP 5~7:</span> {"대칭 한계 조건의 수치 하에서 운동 및 위치 기대값 계산:"}<br/>
                      {"$\\langle T \\rangle = \\frac{\\hbar^2\\alpha}{2m}$, $\\langle V \\rangle = \\frac{m\\omega^2}{8\\alpha}$."}
                    </div>
                    <div>
                      <span className="text-[#a8cfbc]">STEP 8~10:</span> {"총에너지 계산:"}<br/>
                      {"$E(\\alpha) = \\frac{\\alpha}{2} + \\frac{1}{8\\alpha}$. 극값 \\alpha_0 = 0.5 에서 이계 미분 계수가 양수(최소 조건)이고 값은 0.5임."}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar quick review */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 mt-5">
              <h5 className="text-xs font-bold text-neutral-200 mb-3">핵심 미분 공식 카드</h5>
              <div className="space-y-2 text-[11px] font-mono">
                <div className="flex justify-between py-1 border-b border-white/5 text-neutral-4000">
                  <span className="text-neutral-500">Power Rule</span>
                  <span>d/dx(x^n) = n x^(n-1)</span>
                </div>
                <div className="flex justify-between py-1 text-neutral-400">
                  <span className="text-neutral-500">Exp Rule</span>
                  <span>d/dx(e^f) = f&apos; e^f</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. VISUAL TAB */}
        {currentTab === 'visual' && (
          <div className="space-y-5 animate-fade-in text-left">
            <div>
              <span className="inline-block px-2.5 py-0.5 text-[9px] font-mono tracking-widest text-[#a8cfbc] bg-[#a8cfbc]/10 border border-[#a8cfbc]/20 rounded-full uppercase mb-2">
                Data Visualization
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-white">에너지 분석 및 시각화</h2>
              <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
                {"파동함수 변분 매개변수 \\alpha 가 조절됨에 따라 포물선 궤도상에서 바닥 상태 에너지를 기하 추종합니다."}
              </p>
            </div>

            {/* Parabola Chart Area */}
            <div className="p-4 rounded-2xl bg-[#171717] border border-white/5 space-y-4">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <h3 className="font-semibold text-white">{"Energy Curve E(\\alpha)"}</h3>
                  <p className="text-[10px] text-neutral-500">적정 에너지 탐색을 위한 포물 궤적</p>
                </div>
                <span className="text-[9px] px-2 py-0.5 bg-neutral-800 rounded border border-white/5 text-[#a8cfbc]">{"Min Point: \\alpha_0"}</span>
              </div>

              {/* Parabolic Graph Drawing (SVG) */}
              <div className="relative h-[160px] w-full bg-[#0e0e0e]/60 rounded-xl overflow-hidden border border-white/[0.03]">
                <svg className="w-full h-full p-2" viewBox="0 0 300 150">
                  <defs>
                    <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a8cfbc" />
                      <stop offset="50%" stopColor="#cdc996" />
                      <stop offset="100%" stopColor="#a8cfbc" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="0" y1="130" x2="300" y2="130" stroke="rgba(255,255,255,0.05)" />
                  <line x1="150" y1="0" x2="150" y2="150" stroke="rgba(255,255,255,0.05)" />

                  {/* Parabolic representation */}
                  {/* Min point is at x=150, which matches alpha=0.5. At alpha=0.5, E(alpha)=0.5 */}
                  <path 
                    d="M 30 20 Q 150 200 270 20" 
                    fill="none" 
                    stroke="url(#curveGrad)" 
                    strokeWidth="2.5" 
                  />

                  {/* Dynamic Pointer Dot based on current alpha */}
                  {/* Map alpha (0.1 to 2.0) to SVG x range (30 to 270) */}
                  {(() => {
                    const mappedX = 30 + ((alpha - 0.1) / 1.9) * 240;
                    // Formula approximate height mapping to display parabola accurately
                    const term1 = 0.5 * alpha;
                    const term2 = 0.5 / alpha;
                    const eVal = term1 + term2; // E = alpha/2 + 1/(8*alpha), but for visual parabola let's map eVal
                    // Mapped Y on SVG, where higher Energy means lower Y
                    const mappedY = 130 - (eVal * 40); 
                    return (
                      <circle 
                        cx={mappedX} 
                        cy={Math.max(10, Math.min(140, mappedY))} 
                        r="6" 
                        fill="#ffffff" 
                        className="shadow-md transition-all duration-100" 
                      />
                    );
                  })()}
                </svg>

                {/* Live Float Badge */}
                <div className="absolute top-2 right-2 p-2 bg-black/80 backdrop-blur-md rounded border border-white/10 text-right">
                  <span className="text-[8px] text-neutral-500 uppercase block">Current Energy</span>
                  <span className="text-xs font-mono font-bold text-white">
                    {((alpha / 2) + 1 / (8 * alpha)).toFixed(3)} {"\\hbar\\omega"}
                  </span>
                </div>
              </div>

              {/* Slider Controller - Sync'd with Theory */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400 font-semibold">{"\\alpha 조절기"}</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-mono font-bold ${Math.abs(alpha - 0.5) < 0.05 ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400' : 'bg-neutral-800 text-neutral-400'}`}>
                    {"\\alpha = "} {alpha.toFixed(2)} {Math.abs(alpha - 0.5) < 0.05 ? "(최적)" : ""}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="0.1" 
                  max="2.0" 
                  step="0.01" 
                  value={alpha} 
                  onChange={(e) => setAlpha(parseFloat(e.target.value))}
                  className="w-full accent-[#a8cfbc] h-1 bg-neutral-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between items-center bg-black/40 p-2 border border-white/10 rounded-lg text-[10px]">
                  <span className="text-neutral-400 uppercase font-mono">Theoretical optimal:</span>
                  <span className="font-mono text-[#a8cfbc] font-bold">{"\\alpha_0 = 0.50 (E = 0.5)"}</span>
                </div>
              </div>
            </div>

            {/* Micro details */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex gap-3 items-start">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-neutral-200">조화 진동자 부합 완료</h4>
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  {"미적분 근사법에 마스터 극점(0.5\\alpha)을 부여한 지상 정해 결과는 해밀토니안 양자 에너지를 완전하게 관통합니다."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 5. VERIFY TAB */}
        {currentTab === 'verify' && (
          <div className="space-y-5 animate-fade-in text-left">
            <div>
              <span className="inline-block px-2.5 py-0.5 text-[9px] font-mono tracking-widest text-red-400 bg-red-400/10 border border-red-400/20 rounded-full uppercase mb-2">
                Stage 05
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-white">수치 검증 및 임계 조건</h2>
              <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
                가우시안 방법론 한계폭을 우물 틈(L)을 축소시켜 오차 곡선을 확인합니다. L이 작아지면 근사가 붕괴하기 시작합니다.
              </p>
            </div>

            {/* Error Grid Plot */}
            <div className={`p-4 rounded-2xl bg-[#171717] border transition-colors duration-300 ${isLCollapse ? 'border-red-500/20' : 'border-white/5'} space-y-4`}>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">{"Error Analysis \\delta(L)"}</span>
                <span className={`px-2 py-0.5 rounded flex items-center gap-1.5 font-bold ${isLCollapse ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isLCollapse ? 'bg-red-500 animate-pulse' : 'bg-emerald-500 animate-ping'}`} />
                  <span>{isLCollapse ? '무너짐/붕괴' : '유효'}</span>
                </span>
              </div>

              {/* Fake Graph and Slider Control */}
              <div className="relative h-[160px] bg-[#0e0e0e]/80 border border-white/[0.03] rounded-xl overflow-hidden flex flex-col justify-end p-2 gap-1">
                
                {/* SVG Visualizing boundaries of wave & well */}
                <div className="absolute inset-x-0 bottom-4 top-2 flex justify-center items-center">
                  <svg className="w-full h-full">
                    {/* The Potential Well boundaries based on actual State */}
                    <path 
                      id="wellBound"
                      d={getPotentialWellPath()} 
                      fill="none" 
                      stroke="#414844" 
                      strokeWidth="2"
                    />

                    {/* Ground transition lines */}
                    <line x1="0" y1="130" x2="300" y2="130" stroke="rgba(255,255,255,0.06)" />

                    {/* Wave showing boundary cut */}
                    {/* If L is small, Gaussian wave overflows the boundaries, failing the \psi(\pm L/2)=0 criteria */}
                    <path 
                      d={getWavePath(alpha)} 
                      fill="none" 
                      stroke={isLCollapse ? "#f87171" : "#a8cfbc"} 
                      strokeWidth="1.8" 
                      strokeDasharray={isLCollapse ? "2,2" : undefined}
                      className="transition-colors duration-300"
                    />
                  </svg>
                </div>
                
                {/* Floating indicator */}
                <div className="absolute top-2 right-2 bg-black/80 px-2 py-1 rounded text-[10px] font-mono border border-white/5">
                  <span className="text-neutral-500">Error: </span>
                  <span className={isLCollapse ? 'text-red-400 font-bold' : 'text-[#a8cfbc]'}>
                    {errorRate.toFixed(1)}%
                  </span>
                </div>

                {/* Collapse notice overlay inside graph */}
                {isLCollapse && (
                  <div className="absolute inset-0 bg-red-950/20 backdrop-blur-3xs flex items-center justify-center p-3 text-center">
                    <p className="text-[10px] text-red-300 font-bold bg-black/80 px-2 py-1.5 border border-red-500/30 rounded-lg">
                      경고: 경계조건 억제 유실! 근사 오차 5% 초과!
                    </p>
                  </div>
                )}
              </div>

              {/* Well Width Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400 font-mono text-[10px]">Well Width (L) Control</span>
                  <span className="font-mono font-bold text-white">
                    L = <span className={`text-base font-bold ${isLCollapse ? 'text-red-400' : 'text-[#a8cfbc]'}`}>{wellWidth.toFixed(2)}</span>
                  </span>
                </div>
                <input 
                  type="range"
                  min="0.2"
                  max="3.0"
                  step="0.05"
                  value={wellWidth}
                  onChange={(e) => setWellWidth(parseFloat(e.target.value))}
                  className="w-full h-1 accent-[#a8cfbc] bg-neutral-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[8px] font-mono text-neutral-500">
                  <span>Collapse (L &lt; 0.5)</span>
                  <span>Safe Boundary (L &gt; 1.0)</span>
                </div>
              </div>
            </div>

            {/* Error progress panel */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#cdc996]" />
                <h4 className="text-xs font-semibold text-white">실시간 수치 대조 피드백</h4>
              </div>
              <div className="space-y-1.5 text-[11px] text-neutral-400">
                <div className="flex justify-between">
                  <span>수치 근사 대비 해석형 오차율</span>
                  <span className={isLCollapse ? 'text-red-400' : 'text-white'}>{errorRate.toFixed(2)}%</span>
                </div>
                <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${isLCollapse ? 'bg-red-500' : 'bg-gradient-to-r from-[#a8cfbc] to-[#cdc996]'}`}
                    style={{ width: `${Math.min(wellWidth < 0.2 ? 100 : errorRate * 5, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] text-neutral-500 pt-1">
                  <span>임계폭 판단:</span>
                  <span className={isLCollapse ? 'text-red-400 font-bold' : 'text-[#a8cfbc]'}>
                    {isLCollapse ? "임계 한계치 붕괴 (위험)" : "안정적 (수렴 상태)"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. AI CHAT TAB */}
        {currentTab === 'chat' && (
          <div className="h-full flex flex-col justify-between animate-fade-in text-left">
            <div className="mb-2">
              <h2 className="text-lg font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#a8cfbc]" />
                <span>보고서 학습 AI 튜터</span>
              </h2>
              <p className="text-[10px] text-neutral-400">
                실제 고등 물리탐구 김현기 군의 논문을 철저히 학습한 보조 튜터입니다. 궁금한 점을 질문해 보세요.
              </p>
            </div>

            {/* Chat Frame */}
            <div className="flex-1 bg-neutral-900/50 border border-white/5 rounded-2xl p-3 h-[380px] overflow-y-auto space-y-3 scrollbar-thin flex flex-col justify-between">
              
              <div className="space-y-2.5 flex-1">
                {aiMessages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                  >
                    <span className="text-[8px] text-neutral-500 mb-0.5">
                      {msg.sender === 'user' ? '질문자' : 'AI 물리교사'}
                    </span>
                    <div className={`p-2.5 rounded-xl text-xs leading-relaxed ${
                      msg.sender === 'user' 
                        ? 'bg-[#a8cfbc] text-[#113729] rounded-tr-none' 
                        : 'bg-white/[0.04] text-neutral-100 border border-white/5 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                
                {/* Last item ref */}
                <div ref={chatEndRef} />
              </div>

            </div>

            {/* Form */}
            <form onSubmit={handleSendChat} className="mt-3 flex gap-2">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="가우시안 붕괴 임계 가치는 무엇인가요?"
                className="flex-1 text-xs px-3.5 py-3 bg-[#131313] border border-white/5 rounded-xl text-white outline-none focus:border-[#a8cfbc] focus:ring-1 focus:ring-[#a8cfbc] transition-all"
              />
              <button 
                type="submit"
                className="p-3 bg-[#a8cfbc] text-[#113729] rounded-xl hover:opacity-90 active:scale-95 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

      </div>

      {/* Phone Navigation Bar */}
      <nav className="absolute bottom-0 left-0 w-full bg-[#131313]/95 backdrop-blur-xl border-t border-white/5 px-2 pb-6 pt-2.5 flex justify-around items-center rounded-t-2xl z-[100] text-center shadow-lg">
        <button 
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-0.5 transition-all text-[8px] font-semibold w-12 ${
            currentTab === 'home' ? 'text-[#a8cfbc]' : 'text-neutral-500'
          }`}
        >
          <Home className="w-5 h-5 mx-auto" />
          <span>Home</span>
        </button>

        <button 
          onClick={() => onTabChange('theory')}
          className={`flex flex-col items-center gap-0.5 transition-all text-[8px] font-semibold w-12 ${
            currentTab === 'theory' ? 'text-[#a8cfbc]' : 'text-neutral-500'
          }`}
        >
          <BookOpen className="w-5 h-5 mx-auto" />
          <span>Theory</span>
        </button>

        <button 
          onClick={() => onTabChange('derive')}
          className={`flex flex-col items-center gap-0.5 transition-all text-[8px] font-semibold w-12 ${
            currentTab === 'derive' ? 'text-[#a8cfbc]' : 'text-neutral-500'
          }`}
        >
          <Calculator className="w-5 h-5 mx-auto" />
          <span>Derive</span>
        </button>

        <button 
          onClick={() => onTabChange('visual')}
          className={`flex flex-col items-center gap-0.5 transition-all text-[8px] font-semibold w-12 ${
            currentTab === 'visual' ? 'text-[#a8cfbc]' : 'text-neutral-500'
          }`}
        >
          <TrendingUp className="w-5 h-5 mx-auto" />
          <span>Visual</span>
        </button>

        <button 
          onClick={() => onTabChange('verify')}
          className={`flex flex-col items-center gap-0.5 transition-all text-[8px] font-semibold w-12 ${
            currentTab === 'verify' ? 'text-[#a8cfbc]' : 'text-neutral-500'
          }`}
        >
          <CheckCircle className="w-5 h-5 mx-auto" />
          <span>Verify</span>
        </button>
      </nav>

    </div>
  );
}
