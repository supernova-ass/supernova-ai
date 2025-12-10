import React from 'react';
import { Message } from '../types';

interface FinalBotMessageProps {
  message: Message;
}

const ShimmerPlaceholder: React.FC = () => (
    <div className="space-y-3 w-full">
        <div className="h-4 bg-gray-700 rounded w-3/4 shimmer-bg"></div>
        <div className="h-4 bg-gray-700 rounded w-full shimmer-bg"></div>
        <div className="h-4 bg-gray-700 rounded w-5/6 shimmer-bg"></div>
    </div>
);

const FinalBotMessage: React.FC<FinalBotMessageProps> = ({ message }) => {
  // While streaming, show the shimmer placeholder.
  if (message.isStreaming) {
    return (
        <div className="flex gap-4 items-start my-6 fade-in">
             <div className="w-8 h-8 flex-shrink-0 mt-1">
                <img 
                    src="https://img.icons8.com/?size=100&id=iN4oY7OgknqM&format=png&color=FFFFFF" 
                    alt="Bot Loading" 
                    className="w-full h-full opacity-50" 
                />
            </div>
            <div className="w-full max-w-xl border border-gray-700/50 bg-[#1A1A1A]/80 rounded-2xl rounded-tl-sm p-4">
                <ShimmerPlaceholder />
            </div>
        </div>
    );
  }

  // After streaming is done, if there is text, show the final message.
  if (!message.text) return null;

  const finalAnswerHtml = typeof window.marked?.parse === 'function'
      ? window.marked.parse(message.text)
      : `<p>${message.text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`;

  return (
    <div className="flex gap-4 items-start my-6 fade-in">
      <div className="w-8 h-8 flex-shrink-0 mt-1">
          <img 
            src="https://img.icons8.com/?size=100&id=iN4oY7OgknqM&format=png&color=FFFFFF" 
            alt="Bot Avatar" 
            className="w-full h-full drop-shadow-[0_0_8px_rgba(0,198,255,0.4)]" 
          />
      </div>
      <div className="w-full max-w-xl border border-blue-500/20 bg-gradient-to-br from-[#1A1A1A] to-[#131313] rounded-2xl rounded-tl-sm p-4 shadow-lg">
        <div
          className="prose prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: finalAnswerHtml }}
        />
      </div>
    </div>
  );
};

export default FinalBotMessage;