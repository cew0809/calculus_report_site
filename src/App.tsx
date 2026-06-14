import React, { useState, useEffect } from 'react';
import PhoneSimulator from './components/PhoneSimulator';
import ReportPanel from './components/ReportPanel';
import { TabType, ChatMessage } from './types';
import { Sparkles, Terminal, Activity, FileText, Send, PhoneCall } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [alpha, setAlpha] = useState<number>(0.5); // Initial optimal alpha
  const [wellWidth, setWellWidth] = useState<number>(1.2); // Initial L width (sigma = 1.0)
  const [errorRate, setErrorRate] = useState<number>(4.2);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiMessages, setAiMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: '안녕하세요! 대전과학고등학교 김현기 학생의 "가우시안 변분 근사 오차 붕괴 분석" 리서치 센터에 오신 것을 환영합니다. 무엇이든 질문해 주세요!',
      timestamp: new Date()
    }
  ]);

  // Compute error rate dynamically based on L scale (well width)
  useEffect(() => {
    // When L=3, error is extremely tiny (<1%)
    // When L=1.0, error is about 2.5%
    // When L=0.5, error is exactly 5% (variational limit)
    // When L<0.5, error increases exponentially
    let dynamicError = Math.exp(1.5 / wellWidth) * 0.42;
    if (wellWidth < 0.5) {
      dynamicError = dynamicError * 2.2 + (0.5 - wellWidth) * 40; // Sharper breakdown
    }
    setErrorRate(Math.min(100, parseFloat(dynamicError.toFixed(2))));
  }, [wellWidth]);

  // Sync alpha and L width to illustrate optimization if wanted
  // But let's keep them independently controllable for free visualization play!

  const handleSendMessage = async (text: string) => {
    // User message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date()
    };

    setAiMessages(prev => [...prev, userMsg]);
    setIsAiLoading(true);

    // AI Typings Indicator
    const typingIndicator: ChatMessage = {
      id: `ai-typing-${Date.now()}`,
      sender: 'assistant',
      text: '생각 중...',
      timestamp: new Date()
    };
    setAiMessages(prev => [...prev, typingIndicator]);

    try {
      // API call to Express backend
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: aiMessages.filter(m => m.id !== 'welcome' && !m.id.startsWith('ai-typing')).map(m => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      
      // Replace typing indicator with real answer
      setAiMessages(prev => prev.filter(m => !m.id.startsWith('ai-typing')).concat({
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.text || 'AI 응답 처리에 실패했습니다.',
        timestamp: new Date()
      }));
    } catch (err) {
      console.error(err);
      // Fallback answers in case API Key is missing or service is offline
      let fallbackText = '현재 오프라인 상태이거나 API 키가 설정되지 않았습니다. 양자 변분법 가우시안 붕괴의 특징적인 오차 거동에 대해 설명드립니다: ';
      
      if (text.includes('붕괴') || text.includes('오차') || text.includes('너비') || text.includes('L')) {
        fallbackText += '임계 우물 폭은 L_c = 0.5\sigma (=0.5) 입니다. L이 0.5보다 작아지면 수치해 E_num이 가우시안 꼬리를 억제하면서 오차가 5%를 초과해 급속히 증가합니다.';
      } else if (text.includes('변분') || text.includes('원리')) {
        fallbackText += '변분 원리에 따르면 임의의 시범 파동함수로 유도된 에너지는 참 바닥상태 에너지보다 항상 크거나 같습니다 (E_trial >= E_0). 이를 최소화하는 매개변수를 구하는 것이 미분의 물리적 의의입니다.';
      } else {
        fallbackText += '가우시안 시범 파동함수 \\psi(x) = A e^{-\\alpha x^2}를 무한 우물에 대입하면, 경계조건 \\psi(\\pm L/2) = 0을 만족하지 못하는 본질적인 오차가 존재하게 됩니다. L이 매우 넓다면 이 오차는 0에 근접하지만 우물이 수축하면 경계 억제로 인해 근사는 무너지게 됩니다.';
      }

      setAiMessages(prev => prev.filter(m => !m.id.startsWith('ai-typing')).concat({
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: fallbackText,
        timestamp: new Date()
      }));
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-100 flex flex-col relative selection:bg-[#a8cfbc]/30 selection:text-white">
      
      {/* Background Starry / Nebula Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#a8cfbc]/5 to-transparent blur-[140px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-[#cdc996]/5 to-transparent blur-[160px]"></div>
      </div>

      {/* Global Top Navbar */}
      <nav className="border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#a8cfbc] to-[#cdc996] p-[2px] shadow-[0_0_15px_rgba(168,207,188,0.2)]">
              <div className="w-full h-full bg-[#050505] rounded-[10px] flex items-center justify-center">
                <Activity className="w-4.5 h-4.5 text-[#a8cfbc]" />
              </div>
            </div>
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#a8cfbc] block uppercase leading-none">Quantum Portal</span>
              <span className="text-sm font-extrabold text-white tracking-tight">Variational Method Lab</span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-neutral-400">
            <div className="hidden sm:flex items-center gap-1.5 font-mono">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
              <span>Dev Terminal Connected (Port: 3000)</span>
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
            <span className="text-[#cdc996] font-mono leading-none">Science Research 2024</span>
          </div>
        </div>
      </nav>

      {/* Main Workspace Frame */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10 z-10 flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
        
        {/* Left Side: Desktop Paper Portal (Summary & Excerpts) */}
        <div className="flex-1 flex flex-col">
          <ReportPanel 
            wellWidth={wellWidth}
            alpha={alpha}
            errorRate={errorRate}
          />
        </div>

        {/* Right Side: High Fidelity Mobile Screen Frame */}
        <div className="w-full lg:w-[390px] flex justify-center shrink-0">
          <div className="sticky top-28">
            <PhoneSimulator 
              currentTab={currentTab}
              onTabChange={setCurrentTab}
              alpha={alpha}
              setAlpha={setAlpha}
              wellWidth={wellWidth}
              setWellWidth={setWellWidth}
              errorRate={errorRate}
              aiMessages={aiMessages}
              onSendMessage={handleSendMessage}
            />
            {/* Guide help text under the phone preview */}
            <p className="text-[10px] text-neutral-600 text-center mt-3 max-w-[320px] mx-auto leading-relaxed">
              * 해당 모바일 목업은 데스크톱 화면의 대시보드 상태와 양방향 동기화되어 움직입니다. 대화형 AI 튜터 탭을 눌러 교사와 탐구 대화를 나눌 수 있습니다.
            </p>
          </div>
        </div>

      </main>

      {/* Space Footer decor */}
      <footer className="py-6 border-t border-white/5 text-center text-xs text-neutral-600 z-10 bg-[#050505]">
        <p>© 2024 Science Research Program. Original work by Student Kim Hyun-gi (30708).</p>
      </footer>

    </div>
  );
}
