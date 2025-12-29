import React, { useState, useEffect } from 'react';

const TechStack: React.FC = () => {
  const [latencies, setLatencies] = useState<{ mg: number | null; my: number | null }>({
    mg: null,
    my: null,
  });

  useEffect(() => {
    const ping = async (key: 'mg' | 'my', url: string) => {
      const start = performance.now();
      
      // Use Image loading as a hack to measure latency for cross-origin resources
      // This avoids strict CORS blocks that fetch() might encounter.
      // onload or onerror both indicate the server responded (or network failed).
      const checkConnectivity = new Promise<void>((resolve) => {
        const img = new Image();
        const handleResult = () => resolve();
        
        img.onload = handleResult;
        img.onerror = handleResult; // Even if it's not an image (HTML response), it means we connected.
        
        // Add timestamp to prevent caching. Using favicon.ico is usually lighter than the full page
        img.src = `${url}/favicon.ico?t=${new Date().getTime()}`;
      });

      const timeout = new Promise<void>((_, reject) => 
        setTimeout(() => reject(new Error('Timeout')), 5000)
      );

      try {
        await Promise.race([checkConnectivity, timeout]);
        const end = performance.now();
        const duration = Math.round(end - start);
        setLatencies(prev => ({ ...prev, [key]: duration }));
      } catch (error) {
        // Silent catch for timeout to avoid console noise
        setLatencies(prev => ({ ...prev, [key]: -1 }));
      }
    };

    // Delay slightly to let page load first
    const timer = setTimeout(() => {
        ping('mg', 'https://mg.lqh.baby');
        ping('my', 'https://my.lqh.baby');
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (ms: number | null) => {
    if (ms === null) return 'bg-gray-300 animate-pulse'; // 检测中
    if (ms === -1) return 'bg-red-500'; // 错误
    if (ms < 200) return 'bg-green-500'; // 极快
    if (ms < 800) return 'bg-yellow-500'; // 一般 (Relaxed threshold for ping check)
    return 'bg-orange-500'; // 较慢
  };

  const formatLatency = (ms: number | null) => {
    if (ms === null) return '测速中...';
    if (ms === -1) return '超时';
    return `${ms}ms`;
  };

  return (
    <div className="w-full mt-8 opacity-90 px-1">
      {/* Section Header */}
      <div className="flex items-center justify-center mb-5">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-gray-300"></div>
        <span className="mx-3 text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase">技术架构 & 状态</span>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-gray-300"></div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Card 1: React */}
        <div className="bg-white/60 backdrop-blur-sm border border-white/60 rounded-xl p-3 flex flex-row items-center space-x-3 shadow-sm hover:bg-white/80 transition-colors">
          <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
          </div>
          <div>
            <div className="text-xs font-bold text-gray-800">React</div>
            <div className="text-[10px] text-gray-500">核心驱动</div>
          </div>
        </div>

        {/* Card 2: Tailwind */}
        <div className="bg-white/60 backdrop-blur-sm border border-white/60 rounded-xl p-3 flex flex-row items-center space-x-3 shadow-sm hover:bg-white/80 transition-colors">
          <div className="h-8 w-8 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-500 shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
            </svg>
          </div>
          <div>
            <div className="text-xs font-bold text-gray-800">Tailwind</div>
            <div className="text-[10px] text-gray-500">极速构建</div>
          </div>
        </div>
        
        {/* Card 3: Service Status with Real Ping */}
        <div className="col-span-2 bg-white/60 backdrop-blur-sm border border-white/60 rounded-xl p-4 shadow-sm relative overflow-hidden">
           
           <div className="flex justify-between items-center mb-4">
             <div className="flex items-center space-x-2">
               <div className="relative flex h-2 w-2">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
               </div>
               <span className="text-xs font-bold text-gray-700">服务实时监控</span>
             </div>
             <span className="text-[10px] font-mono text-gray-400">Ping Check</span>
           </div>
           
           <div className="space-y-3">
             {/* Mao Gai Row */}
             <div className="flex items-center justify-between group">
               <div className="flex items-center space-x-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(latencies.mg)} transition-colors duration-500`}></div>
                  <span className="text-xs text-gray-600 font-medium">毛概题库节点</span>
               </div>
               <div className="flex items-center">
                  <span className={`text-[10px] font-mono ${latencies.mg === -1 ? 'text-red-500' : 'text-gray-500'} transition-all duration-300`}>
                    {formatLatency(latencies.mg)}
                  </span>
                  {/* Visual latency bar */}
                  {latencies.mg !== null && latencies.mg !== -1 && (
                    <div className="ml-2 w-12 h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-400 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${Math.min(latencies.mg / 2, 100)}%` }} 
                      ></div>
                    </div>
                  )}
               </div>
             </div>

             {/* Separator */}
             <div className="h-px bg-gray-100 w-full"></div>

             {/* Ma Yuan Row */}
             <div className="flex items-center justify-between group">
               <div className="flex items-center space-x-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(latencies.my)} transition-colors duration-500`}></div>
                  <span className="text-xs text-gray-600 font-medium">马原题库节点</span>
               </div>
               <div className="flex items-center">
                  <span className={`text-[10px] font-mono ${latencies.my === -1 ? 'text-red-500' : 'text-gray-500'} transition-all duration-300`}>
                    {formatLatency(latencies.my)}
                  </span>
                  {/* Visual latency bar */}
                  {latencies.my !== null && latencies.my !== -1 && (
                    <div className="ml-2 w-12 h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-400 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${Math.min(latencies.my / 2, 100)}%` }} 
                      ></div>
                    </div>
                  )}
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TechStack;