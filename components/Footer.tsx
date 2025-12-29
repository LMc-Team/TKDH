import React from 'react';
import { InfoIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto w-full py-8 px-6 text-center">
      <div className="max-w-md mx-auto space-y-4">
        
        {/* Disclaimer */}
        <div className="bg-gray-100 rounded-lg p-3 text-xs text-gray-500 flex items-start text-left leading-relaxed">
          <InfoIcon className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-gray-400" />
          <span>
            <span className="font-semibold">免责声明：</span>
            本站题库资源均收集自网络，仅供学习交流使用。
          </span>
        </div>

        {/* Copyright / Author */}
        <div className="pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-400 font-medium">
            Designed & Developed by
          </p>
          <p className="text-sm text-gray-600 font-bold mt-1">
            Hugh Lancaster <span className="text-gray-300 font-light mx-1">/</span> aka 灰太狼
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;