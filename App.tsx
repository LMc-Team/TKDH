import React from 'react';
import { Subject } from './types';
import SubjectCard from './components/SubjectCard';
import TechStack from './components/TechStack';
import Footer from './components/Footer';

const subjects: Subject[] = [
  {
    id: 'mg',
    title: '毛概题库',
    subtitle: '毛泽东思想和中国特色社会主义理论体系概论',
    url: 'https://mg.lqh.baby',
    iconType: 'book-red'
  },
  {
    id: 'my',
    title: '马原题库',
    subtitle: '马克思主义基本原理',
    url: 'https://my.lqh.baby',
    iconType: 'book-blue'
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50/50 relative overflow-hidden">
      {/* Top Decoration Background */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-blue-50 to-transparent -z-10" />

      {/* Bottom Decoration Background */}
      <div className="absolute bottom-0 left-0 right-0 h-96 -z-10 pointer-events-none">
        {/* Large center glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-t from-blue-100/60 to-transparent rounded-full blur-3xl opacity-60"></div>
        {/* Side blobs */}
        <div className="absolute bottom-20 -left-20 w-72 h-72 bg-purple-100/50 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-10 -right-20 w-80 h-80 bg-indigo-100/50 rounded-full blur-3xl opacity-40"></div>
      </div>

      {/* Main Content Area */}
      <main className="w-full max-w-md px-5 pt-12 pb-6 flex-grow flex flex-col z-10">
        
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold tracking-wide mb-3">
            大学生复习助手
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            刷题题库导航
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            选择对应的科目开始复习
          </p>
        </header>

        {/* Card Grid */}
        <div className="flex-col space-y-2">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>

        {/* Technical Architecture Decoration */}
        <TechStack />

      </main>

      <Footer />
    </div>
  );
};

export default App;