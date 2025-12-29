import React from 'react';
import { Subject } from '../types';
import { BookIcon, ExternalLinkIcon } from './Icons';

interface SubjectCardProps {
  subject: Subject;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject }) => {
  const isRed = subject.iconType === 'book-red';
  
  const iconBgColor = isRed ? 'bg-red-100' : 'bg-blue-100';
  const iconColor = isRed ? 'text-red-600' : 'text-blue-600';
  const hoverBorder = isRed ? 'hover:border-red-200' : 'hover:border-blue-200';
  const hoverShadow = isRed ? 'hover:shadow-red-100' : 'hover:shadow-blue-100';

  return (
    <a 
      href={subject.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group relative w-full bg-white rounded-2xl p-5 mb-4 
        shadow-sm border border-gray-100
        transform transition-all duration-200 ease-in-out
        hover:-translate-y-1 hover:shadow-lg ${hoverBorder} ${hoverShadow}
        active:scale-98 active:shadow-inner flex items-center
      `}
    >
      {/* Icon Container */}
      <div className={`flex-shrink-0 w-14 h-14 rounded-xl ${iconBgColor} flex items-center justify-center mr-5 transition-colors duration-300`}>
        <BookIcon className={`w-7 h-7 ${iconColor}`} />
      </div>

      {/* Text Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-bold text-gray-800 leading-tight mb-1 group-hover:text-gray-900">
          {subject.title}
        </h3>
        <p className="text-sm text-gray-500 truncate font-medium">
          {subject.subtitle}
        </p>
      </div>

      {/* Arrow / Action Icon */}
      <div className="ml-4 flex-shrink-0 text-gray-300 group-hover:text-gray-500 transition-colors">
        <ExternalLinkIcon className="w-5 h-5" />
      </div>
    </a>
  );
};

export default SubjectCard;