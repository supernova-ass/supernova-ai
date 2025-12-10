import React, { useState, useRef, useEffect } from 'react';
import { SidebarIcon, NewChatIcon, ChevronDownIcon } from './Icons';

interface HeaderProps {
  model: 'gemini-2.5-flash' | 'gemini-2.5-pro';
  onModelChange: (model: 'gemini-2.5-flash' | 'gemini-2.5-pro') => void;
}

const Header: React.FC<HeaderProps> = ({ model, onModelChange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const modelDisplayName = model === 'gemini-2.5-pro' ? 'Pro' : 'Flash';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleModelSelect = (selectedModel: 'gemini-2.5-flash' | 'gemini-2.5-pro') => {
    onModelChange(selectedModel);
    setIsDropdownOpen(false);
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#0D0D0D]/90 backdrop-blur-md z-20 border-b border-gray-800">
      <nav className="mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between h-16">
        <button className="p-2 text-gray-400 hover:text-white transition-colors hover:bg-gray-800 rounded-lg">
          <SidebarIcon className="w-5 h-5" />
        </button>
        
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-4 py-1.5 text-sm text-gray-200 border border-gray-700/60 rounded-full hover:bg-gray-800/60 hover:border-gray-600 transition-all duration-200 group"
          >
            <img 
                src="https://img.icons8.com/?size=100&id=iN4oY7OgknqM&format=png&color=FFFFFF" 
                alt="Logo"
                className="w-4 h-4 opacity-80 group-hover:opacity-100"
            />
            <span className="flex items-center gap-1">
              <span className="font-semibold bg-gradient-to-r from-[#00c6ff] via-[#8a2be2] to-[#00eaff] bg-clip-text text-transparent animate-gradient">
                Supernova
              </span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-300">{modelDisplayName}</span>
            </span>
            <ChevronDownIcon className={`w-3 h-3 text-gray-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          {isDropdownOpen && (
            <div className="absolute top-full mt-2 w-48 bg-[#1A1A1A] border border-gray-700 rounded-xl shadow-2xl z-30 left-1/2 transform -translate-x-1/2 overflow-hidden">
              <ul className="py-1">
                <li
                  onClick={() => handleModelSelect('gemini-2.5-flash')}
                  className={`px-4 py-3 hover:bg-gray-800/80 cursor-pointer text-sm flex items-center justify-between ${model === 'gemini-2.5-flash' ? 'bg-gray-800/50 text-white' : 'text-gray-400'}`}
                >
                  <span>Gemini Flash</span>
                  {model === 'gemini-2.5-flash' && <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>}
                </li>
                <li
                  onClick={() => handleModelSelect('gemini-2.5-pro')}
                  className={`px-4 py-3 hover:bg-gray-800/80 cursor-pointer text-sm flex items-center justify-between ${model === 'gemini-2.5-pro' ? 'bg-gray-800/50 text-white' : 'text-gray-400'}`}
                >
                  <span>Gemini Pro</span>
                  {model === 'gemini-2.5-pro' && <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>}
                </li>
              </ul>
            </div>
          )}
        </div>
        
        <button className="p-2 text-gray-400 hover:text-white transition-colors hover:bg-gray-800 rounded-lg">
          <NewChatIcon className="w-5 h-5" />
        </button>
      </nav>
    </header>
  );
};

export default Header;