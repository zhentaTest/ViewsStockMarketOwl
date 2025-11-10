import { useState } from 'react';

const Header = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 h-[60px] flex items-center justify-between px-5 fixed top-0 left-0 right-0 z-50">
      <h1 className="text-lg font-bold text-gray-900">주식 시뮬레이터</h1>

      <div className="relative">
        <button
          onClick={() => setShowTooltip(!showTooltip)}
          className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 text-sm"
          aria-label="도움말"
        >
          ?
        </button>

        {showTooltip && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowTooltip(false)}
            />
            <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-64 z-50">
              <p className="text-sm text-gray-700">
                가상 투자로 주식을 연습해보세요
              </p>
              <button
                onClick={() => setShowTooltip(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
