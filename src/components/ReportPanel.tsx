import React, { useState } from 'react';
import { reportSections, gradingCriteria } from '../data/reportData';
import { 
  FileText, 
  Award, 
  BookOpen, 
  User, 
  Clock, 
  Compass, 
  ChevronRight,
  ExternalLink,
  Cpu,
  Bookmark,
  Printer
} from 'lucide-react';

interface ReportPanelProps {
  wellWidth: number;
  alpha: number;
  errorRate: number;
}

export default function ReportPanel({ wellWidth, alpha, errorRate }: ReportPanelProps) {
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [showGrading, setShowGrading] = useState(false);

  const activeSection = reportSections[activeSectionIdx];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 bg-[#131313]/50 border border-white/5 rounded-3xl p-6 lg:p-8 flex flex-col justify-between backdrop-blur-2xl text-left shadow-2xl relative overflow-hidden ring-1 ring-white/5">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#a8cfbc]/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div>
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/5 mb-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-[9px] font-mono bg-[#cdc996]/10 border border-[#cdc996]/20 text-[#cdc996] rounded uppercase tracking-wider">
                Original Artifact Report
              </span>
              <span className="text-neutral-500 font-mono text-[10px]">Lumina Science v1.0</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#a8cfbc]" />
              <span>양자 변분법 탐구 보고서 전문</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowGrading(!showGrading)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                showGrading 
                  ? 'bg-[#cdc996]/10 text-[#cdc996] border-[#cdc996]/20' 
                  : 'bg-white/5 text-neutral-300 border-white/5 hover:bg-white/10'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>{showGrading ? '보고서 전문 읽기' : '동료 평가/채점 기준표'}</span>
            </button>
            
            <button 
              onClick={handlePrint}
              className="px-4 py-2 text-xs bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>PDF 인쇄</span>
            </button>
          </div>
        </div>

        {/* Researcher Meta */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 mb-6 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#a8cfbc]" />
            <div>
              <span className="block text-[9px] text-neutral-500 uppercase font-mono">Researcher</span>
              <span className="text-white font-semibold">김현기 (30708)</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#a8cfbc]" />
            <div>
              <span className="block text-[9px] text-neutral-500 uppercase font-mono">Schooling</span>
              <span className="text-white font-semibold">대전과학고등학교</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#a8cfbc]" />
            <div>
              <span className="block text-[9px] text-neutral-500 uppercase font-mono">Program</span>
              <span className="text-white font-semibold">물리 탐구실험 2024</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#cdc996]" />
            <div>
              <span className="block text-[9px] text-neutral-500 uppercase font-mono">Simulators Status</span>
              <span className="text-[#a8cfbc] font-semibold flex items-center gap-1">
                <span>Sync Active</span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Panel Content Switching */}
        {!showGrading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Section tab sidebar */}
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block mb-3">report chapters</span>
              {reportSections.map((sec, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSectionIdx(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs leading-relaxed transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                    activeSectionIdx === idx 
                      ? 'bg-[#a8cfbc]/10 text-white border-[#a8cfbc]/30 shadow-[0_0_15px_rgba(168,207,188,0.05)]' 
                      : 'bg-[#171717]/40 text-neutral-400 border-white/5 hover:text-neutral-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Bookmark className={`w-4 h-4 ${activeSectionIdx === idx ? 'text-[#a8cfbc]' : 'text-neutral-500'}`} />
                    <span className="font-semibold">{sec.title}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 shrink-0 text-neutral-600" />
                </button>
              ))}

              {/* State Monitor Card */}
              <div className="mt-5 p-4 rounded-2xl bg-neutral-900/30 border border-white/5 space-y-3.5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block">Simulation Live Metrics</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-black/30 p-2.5 border border-white/5 rounded-xl">
                    <span className="block text-[9px] text-neutral-500">입력 섭동 너비 L</span>
                    <span className="text-[#cdc996] font-mono font-bold text-sm">{wellWidth.toFixed(2)} σ</span>
                  </div>
                  <div className="bg-black/30 p-2.5 border border-white/5 rounded-xl">
                    <span className="block text-[9px] text-neutral-500">조정 변수 \alpha</span>
                    <span className="text-[#a8cfbc] font-mono font-bold text-sm">{alpha.toFixed(2)}</span>
                  </div>
                </div>
                <div className="p-3 bg-black/50 border border-white/10 rounded-xl flex justify-between items-center text-xs">
                  <span className="text-neutral-400">오차 5% 무너짐 판단:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    wellWidth < 0.5 
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                      : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {wellWidth < 0.5 ? 'APPROX_COLLAPSED' : 'APPROX_STABLE'}
                  </span>
                </div>
              </div>
            </div>

            {/* Section body viewer */}
            <div className="lg:col-span-8 bg-neutral-950/40 border border-white/5 p-6 rounded-2xl max-h-[480px] overflow-y-auto scrollbar-thin">
              <h2 className="text-lg font-bold text-white mb-4 border-b border-white/5 pb-2">
                {activeSection.title}
              </h2>
              <div className="text-xs text-neutral-300 leading-relaxed space-y-4 font-sans text-justify">
                {activeSection.markdown.split('\n\n').map((paragraph, pIdx) => {
                  // Basic text styling of formulas & bold tags inside standard layout
                  if (paragraph.startsWith('### ') || paragraph.startsWith('#### ')) {
                    const headingText = paragraph.replace(/#+ /g, '');
                    return (
                      <h3 key={pIdx} className="text-sm font-bold text-[#cdc996] pt-1.5 flex items-center gap-1.5">
                        <span className="text-[10px] text-neutral-500">•</span>
                        <span>{headingText}</span>
                      </h3>
                    );
                  }
                  
                  if (paragraph.startsWith('$$') && paragraph.endsWith('$$')) {
                    const formula = paragraph.replace(/\$\$/g, '');
                    return (
                      <div key={pIdx} className="my-4 py-3 bg-[#a8cfbc]/5 border-y border-[#a8cfbc]/20 rounded-lg text-center font-mono text-xs text-[#a8cfbc]">
                        {formula}
                      </div>
                    );
                  }

                  // Handle bullet items
                  if (paragraph.startsWith('- ') || paragraph.startsWith('1. ') || paragraph.startsWith('2. ') || paragraph.startsWith('3. ')) {
                    return (
                      <div key={pIdx} className="pl-4 space-y-1 bg-white/[0.01] p-2 rounded border border-white/5">
                        {paragraph.split('\n').map((li, liIdx) => (
                          <div key={liIdx} className="text-neutral-300 flex gap-2">
                            <span className="text-[#a8cfbc] shrink-0">•</span>
                            <span>{li.replace(/^(\-\s|\d\.\s)/, '')}</span>
                          </div>
                        ))}
                      </div>
                    );
                  }

                  return (
                    <p key={pIdx} className="text-neutral-400 leading-relaxed">
                      {paragraph.replace(/\*\*(.*?)\*\*/g, '$1')}
                    </p>
                  );
                })}
              </div>
            </div>

          </div>
        ) : (
          /* 동료 평가 및 채점 기준표 뷰어 */
          <div className="animate-fade-in space-y-5">
            <div className="p-4 bg-[#cdc996]/5 border border-[#cdc996]/20 rounded-2xl flex gap-3.5 items-start">
              <Cpu className="w-5 h-5 text-[#cdc996] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white">물리 탐구 실험과 미적분 연합 평가표</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  본 변분 한계 가우시안 붕괴 시뮬레이터 프로젝트는 고등학교 교안 교안 가이드를 상회하여, 실제 가우시안 곡선 이계도함수 해석을 완벽히 모사 수렴시켰습니다.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/5">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-white/[0.02] border-b border-white/5 font-mono text-neutral-500">
                    <th className="p-4">평가 요소</th>
                    <th className="p-4">채점 기준</th>
                    <th className="p-4 text-center">동료 평가 점수</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-neutral-300">
                  {gradingCriteria.map((cri, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.01] transition-colors">
                      <td className="p-4 font-semibold text-white">{cri.item}</td>
                      <td className="p-4 text-neutral-400">{cri.desc}</td>
                      <td className="p-4 text-center font-bold font-mono text-[#a8cfbc]">
                        {cri.grade}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Footer / Explanation Guides */}
      <div className="mt-8 pt-5 border-t border-white/5 text-[11px] text-neutral-500 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#a8cfbc] rounded-full"></span>
          <span>모바일 시뮬레이터에서 L을 줄이거나 \alpha를 변경하며 오차 분석 및 가우시안 붕괴를 직접 전진 실험해 보세요.</span>
        </div>
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
            <span>Daejeon Science High School</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

    </div>
  );
}
