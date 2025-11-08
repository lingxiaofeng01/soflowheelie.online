'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Home() {
  const [gameLoaded, setGameLoaded] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  // 主题样式类
  const cardBg = isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200';
  const cardInnerBg = isDarkMode ? 'bg-slate-900/50 border-slate-600' : 'bg-slate-50 border-slate-200';
  const textPrimary = isDarkMode ? 'text-white' : 'text-slate-900';
  const textSecondary = isDarkMode ? 'text-slate-300' : 'text-slate-600';
  const textTertiary = isDarkMode ? 'text-slate-400' : 'text-slate-500';
  const headingColor = isDarkMode ? 'text-emerald-400' : 'text-emerald-600';

  // 全屏控制
  const toggleFullscreen = () => {
    const gameContainer = document.getElementById('game-container');
    if (!gameContainer) return;

    if (!document.fullscreenElement) {
      gameContainer.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch((err) => {
        console.error('全屏失败:', err);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  // Social sharing functionality
  const shareToSocial = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent('SoFlo Wheelie Life - Epic Motorcycle Wheelie Game!');
    const description = encodeURIComponent('Master the ultimate motorcycle wheelie challenge! How long can you hold it?');

    const shareUrls: { [key: string]: string } = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      reddit: `https://reddit.com/submit?url=${url}&title=${title}`,
      whatsapp: `https://wa.me/?text=${title}%20${url}`,
      telegram: `https://t.me/share/url?url=${url}&text=${title}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
      setShowShareMenu(false);
    }
  };

  // Copy link to clipboard
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      alert('✅ Link copied to clipboard!');
      setShowShareMenu(false);
    });
  };

  return (
    <main className={`min-h-screen transition-colors duration-300 ${
      isDarkMode
        ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900'
        : 'bg-gradient-to-b from-sky-100 via-white to-sky-50'
    }`}>
      <div className="container mx-auto px-4 py-8 max-w-7xl">

        {/* 日间/夜间模式切换按钮 */}
        <div className="fixed top-6 right-6 z-50">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-3 rounded-full shadow-lg transition-all transform hover:scale-110 ${
              isDarkMode
                ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700'
                : 'bg-white text-slate-800 hover:bg-slate-100'
            }`}
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fillRule="evenodd" clipRule="evenodd"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
              </svg>
            )}
          </button>
        </div>

        <header className="text-center mb-12">
          <div className={`inline-block rounded-full px-4 py-2 mb-6 ${
            isDarkMode
              ? 'bg-emerald-500/10 border border-emerald-500/30'
              : 'bg-emerald-100 border border-emerald-300'
          }`}>
            <span className={`text-sm font-semibold ${
              isDarkMode ? 'text-emerald-400' : 'text-emerald-700'
            }`}>🏍️ TRENDING WHEELIE GAME</span>
          </div>
          <h1 className={`text-4xl md:text-6xl font-bold mb-4 tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            SoFlo Wheelie Life
          </h1>
          <p className={`text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 ${
            isDarkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Master the ultimate motorcycle wheelie challenge and ride through the streets of South Florida
          </p>
          <div className={`flex items-center justify-center gap-6 text-sm ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              <span>4.8/5 (147 votes)</span>
            </div>
            <div className="flex items-center gap-2">
              <span>👥</span>
              <span>3,591 plays</span>
            </div>
          </div>
        </header>

        <section className="mb-12">
          <div className={`rounded-2xl p-4 md:p-6 shadow-2xl border ${
            isDarkMode
              ? 'bg-slate-800/50 border-slate-700'
              : 'bg-white border-slate-200'
          }`}>
            <div id="game-container" className="relative w-full" style={{ paddingBottom: '75%' }}>
              {!gameLoaded ? (
                <div className={`absolute top-0 left-0 w-full h-full rounded-lg flex flex-col items-center justify-center ${
                  isDarkMode
                    ? 'bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900'
                    : 'bg-gradient-to-br from-sky-100 via-emerald-50 to-blue-100'
                }`}>
                  <div className="text-center">
                    <div className="mb-6">
                      <Image
                        src="/soflo-wheelie-life.webp"
                        alt="SoFlo Wheelie Life"
                        width={200}
                        height={200}
                        className="rounded-full mx-auto shadow-2xl border-4 border-emerald-500/30"
                      />
                    </div>
                    <h3 className={`text-3xl font-bold mb-4 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>SoFlo Wheelie Life</h3>
                    <p className={`mb-8 max-w-md mx-auto px-4 ${
                      isDarkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      Click the button below to start your wheelie adventure!
                    </p>
                    <button
                      onClick={() => setGameLoaded(true)}
                      className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto"
                    >
                      <span className="text-2xl">▶</span>
                      <span>Play Now</span>
                    </button>
                  </div>
                </div>
              ) : (
                <iframe
                  src="https://scratch.mit.edu/projects/1231016758/embed"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  title="Play SoFlo Wheelie Life Game"
                />
              )}
            </div>

            {/* Game Control Panel - Fullscreen + Social Share */}
            {gameLoaded && (
              <div className={`mt-4 flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg border ${cardInnerBg}`}>
                {/* Left: Fullscreen Button */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleFullscreen}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                      isDarkMode
                        ? 'bg-slate-700 hover:bg-slate-600 text-white'
                        : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {isFullscreen ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      )}
                    </svg>
                    <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
                  </button>

                  <div className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-lg ${
                    isDarkMode ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                    </svg>
                    <span className="text-sm font-medium">Press F11 for fullscreen</span>
                  </div>
                </div>

                {/* Right: Social Share */}
                <div className="relative">
                  <button
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                    </svg>
                    <span>Share Game</span>
                  </button>

                  {/* Share Menu Popup */}
                  {showShareMenu && (
                    <div className={`absolute right-0 mt-2 w-72 rounded-xl shadow-2xl border z-50 ${
                      isDarkMode
                        ? 'bg-slate-800 border-slate-700'
                        : 'bg-white border-slate-200'
                    }`}>
                      <div className={`p-4 border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                        <h3 className={`font-bold text-lg ${textPrimary}`}>Share to Social Media</h3>
                        <p className={`text-sm mt-1 ${textTertiary}`}>Challenge your friends!</p>
                      </div>

                      <div className="p-3 grid grid-cols-3 gap-2">
                        {/* Facebook */}
                        <button
                          onClick={() => shareToSocial('facebook')}
                          className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all hover:scale-105 ${
                            isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                          </div>
                          <span className={`text-xs font-medium ${textSecondary}`}>Facebook</span>
                        </button>

                        {/* Twitter */}
                        <button
                          onClick={() => shareToSocial('twitter')}
                          className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all hover:scale-105 ${
                            isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-[#1DA1F2] flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                          </div>
                          <span className={`text-xs font-medium ${textSecondary}`}>Twitter</span>
                        </button>

                        {/* WhatsApp */}
                        <button
                          onClick={() => shareToSocial('whatsapp')}
                          className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all hover:scale-105 ${
                            isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                            </svg>
                          </div>
                          <span className={`text-xs font-medium ${textSecondary}`}>WhatsApp</span>
                        </button>

                        {/* Telegram */}
                        <button
                          onClick={() => shareToSocial('telegram')}
                          className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all hover:scale-105 ${
                            isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-[#0088cc] flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                            </svg>
                          </div>
                          <span className={`text-xs font-medium ${textSecondary}`}>Telegram</span>
                        </button>

                        {/* Reddit */}
                        <button
                          onClick={() => shareToSocial('reddit')}
                          className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all hover:scale-105 ${
                            isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-[#FF4500] flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
                            </svg>
                          </div>
                          <span className={`text-xs font-medium ${textSecondary}`}>Reddit</span>
                        </button>

                        {/* LinkedIn */}
                        <button
                          onClick={() => shareToSocial('linkedin')}
                          className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all hover:scale-105 ${
                            isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-[#0077B5] flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                            </svg>
                          </div>
                          <span className={`text-xs font-medium ${textSecondary}`}>LinkedIn</span>
                        </button>
                      </div>

                      {/* Copy Link */}
                      <div className={`p-3 border-t ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                        <button
                          onClick={copyLink}
                          className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                            isDarkMode
                              ? 'bg-slate-700 hover:bg-slate-600 text-white'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                          }`}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          <span>Copy Link</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-4 ${textPrimary}`}>About SoFlo Wheelie Life Game</h2>
            <p className={`leading-relaxed mb-4 ${textSecondary}`}>
              SoFlo Wheelie Life is a thrilling South Florida wheelie life bike stunt game created by LucasTheSigmaMogger on Scratch (Project ID: 1231016758). This physics-based motorcycle game challenges you to perform endless wheelies, master your balance, and conquer the streets in this realistic and addictive motorcycle challenge.
            </p>
            <p className={`leading-relaxed mb-4 ${textSecondary}`}>
              The game features realistic physics that simulate motorcycle balance and wheelie mechanics with intuitive keyboard controls. Your objective is to maintain a wheelie for as long as possible while navigating through the South Florida streets.
            </p>
            <div className={`rounded-lg p-4 border mt-4 ${cardInnerBg}`}>
              <h3 className={`text-lg font-semibold mb-3 ${headingColor}`}>Game Information</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className={textTertiary}>Developer:</span>
                  <p className={`font-semibold ${textPrimary}`}>LucasTheSigmaMogger</p>
                </div>
                <div>
                  <span className={textTertiary}>Platform:</span>
                  <p className={`font-semibold ${textPrimary}`}>Scratch / Browser</p>
                </div>
                <div>
                  <span className={textTertiary}>Genre:</span>
                  <p className={`font-semibold ${textPrimary}`}>Motorcycle Stunt</p>
                </div>
                <div>
                  <span className={textTertiary}>Released:</span>
                  <p className={`font-semibold ${textPrimary}`}>October 2025</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <Image
              src="/soflo-wheelie-life.webp"
              alt="SoFlo Wheelie Life motorcycle wheelie game gameplay"
              width={600}
              height={400}
              className="rounded-lg w-full h-auto shadow-lg"
              priority
            />
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>How to Play SoFlo Wheelie Life</h2>
            <p className={`mb-6 ${textSecondary}`}>Master the art of motorcycle wheelies with this simple step-by-step guide:</p>

            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">1</div>
                <div>
                  <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Start Your Engine</h3>
                  <p className={textSecondary}>Click &apos;Play Now&apos; to launch the game. The game loads instantly in your browser - no download or installation required.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">2</div>
                <div>
                  <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Control Your Bike</h3>
                  <p className={`mb-3 ${textSecondary}`}>Use <kbd className={`px-2 py-1 rounded ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>D</kbd> to throttle and <kbd className={`px-2 py-1 rounded ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>A</kbd> to brake. The key is carefully balancing your throttle to maintain the wheelie as long as possible.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">3</div>
                <div>
                  <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Perform Tricks</h3>
                  <p className={textSecondary}>Use <kbd className={`px-2 py-1 rounded ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>W</kbd> <kbd className={`px-2 py-1 rounded ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>S</kbd> <kbd className={`px-2 py-1 rounded ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>E</kbd> <kbd className={`px-2 py-1 rounded ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>R</kbd> for tricks: W for seat stand, S for knee trick, E for hand drag, and R for no hands.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">4</div>
                <div>
                  <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Customize Your Ride</h3>
                  <p className={textSecondary}>Press <kbd className={`px-2 py-1 rounded ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>F</kbd> to change bikes and <kbd className={`px-2 py-1 rounded ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>G</kbd> to change helmets.</p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>Movement Controls</h3>
                <ul className={`space-y-2 ${textSecondary}`}>
                  <li className="flex items-center gap-2">
                    <kbd className={`px-2 py-1 rounded text-sm ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>D</kbd>
                    <span>Throttle / Accelerate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <kbd className={`px-2 py-1 rounded text-sm ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>A</kbd>
                    <span>Brake / Slow Down</span>
                  </li>
                </ul>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>Trick Controls</h3>
                <ul className={`space-y-2 ${textSecondary}`}>
                  <li className="flex items-center gap-2">
                    <kbd className={`px-2 py-1 rounded text-sm ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>W</kbd>
                    <span>Seat Stand</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <kbd className={`px-2 py-1 rounded text-sm ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>S</kbd>
                    <span>Knee Trick</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <kbd className={`px-2 py-1 rounded text-sm ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>E</kbd>
                    <span>Hand Drag</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <kbd className={`px-2 py-1 rounded text-sm ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>R</kbd>
                    <span>No Hands</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-2 ${textPrimary}`}>Game Features & Highlights</h2>
            <p className={`mb-6 ${textSecondary}`}>Discover all the exciting features that make SoFlo Wheelie Life the ultimate motorcycle wheelie experience.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className={`rounded-lg p-5 border hover:border-emerald-500/50 transition-colors ${cardInnerBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-600/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">⚙️</span>
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Realistic Physics</h3>
                <p className={textSecondary}>
                  Experience realistic physics that simulate motorcycle balance and wheelie mechanics. The game delivers authentic bike stunt gameplay.
                </p>
              </div>

              <div className={`rounded-lg p-5 border hover:border-emerald-500/50 transition-colors ${cardInnerBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-600/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">🏁</span>
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Skill-Based Challenge</h3>
                <p className={textSecondary}>
                  Master your balance and conquer the streets in this addictive motorcycle challenge that tests your skill and patience.
                </p>
              </div>

              <div className={`rounded-lg p-5 border hover:border-emerald-500/50 transition-colors ${cardInnerBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-600/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Endless Wheelie Action</h3>
                <p className={textSecondary}>
                  Perform endless wheelies and see how long you can maintain your balance. Challenge yourself to achieve longer wheelies.
                </p>
              </div>

              <div className={`rounded-lg p-5 border hover:border-emerald-500/50 transition-colors ${cardInnerBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-600/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Immersive Side-View Gameplay</h3>
                <p className={textSecondary}>
                  Experience side-scrolling motorbike stunt gameplay with authentic physics. Navigate through the urban environment.
                </p>
              </div>

              <div className={`rounded-lg p-5 border hover:border-emerald-500/50 transition-colors ${cardInnerBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-600/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">🌐</span>
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Browser-Based Gaming</h3>
                <p className={textSecondary}>
                  No downloads required! Play instantly in any modern web browser on desktop or mobile.
                </p>
              </div>

              <div className={`rounded-lg p-5 border hover:border-emerald-500/50 transition-colors ${cardInnerBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-600/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">🎮</span>
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>Created by LucasTheSigmaMogger</h3>
                <p className={textSecondary}>
                  Developed on Scratch (Project 1231016758), this game delivers smooth performance and realistic physics.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Detailed Game Controls</h2>
            <p className={`mb-6 ${textSecondary}`}>
              Understanding the control scheme is essential to mastering SoFlo Wheelie Life. Simple keyboard controls are easy to learn but require practice to master. Below is a comprehensive breakdown of all available controls in SoFlo Wheelie Life.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-4 ${headingColor}`}>Movement Controls</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <kbd className={`px-3 py-1 rounded font-mono text-sm ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>D</kbd>
                    <div>
                      <p className={`font-semibold ${textPrimary}`}>Throttle (Accelerate)</p>
                      <p className={`text-sm ${textTertiary}`}>Press D to accelerate and gain speed in SoFlo Wheelie Life. This is your primary forward movement control.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <kbd className={`px-3 py-1 rounded font-mono text-sm ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>A</kbd>
                    <div>
                      <p className={`font-semibold ${textPrimary}`}>Brake (Tilt Back)</p>
                      <p className={`text-sm ${textTertiary}`}>Press A to brake and tilt the bike backward. Combining D + A correctly lifts the front wheel into a wheelie.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-4 ${headingColor}`}>Trick Controls</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <kbd className={`px-3 py-1 rounded font-mono text-sm ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>W</kbd>
                    <p className={textSecondary}>Seat Stand - Stand on the seat while wheeling</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <kbd className={`px-3 py-1 rounded font-mono text-sm ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>S</kbd>
                    <p className={textSecondary}>Knee Trick - Perform a knee drag maneuver</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <kbd className={`px-3 py-1 rounded font-mono text-sm ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>E</kbd>
                    <p className={textSecondary}>Hand Drag - Drag your hand on the ground</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <kbd className={`px-3 py-1 rounded font-mono text-sm ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>R</kbd>
                    <p className={textSecondary}>No Hands - Release the handlebars for style points</p>
                  </div>
                </div>
              </div>

              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-4 ${headingColor}`}>Customization Controls</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <kbd className={`px-3 py-1 rounded font-mono text-sm ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>F</kbd>
                    <p className={textSecondary}>Change Bike - Cycle through different motorcycle models</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <kbd className={`px-3 py-1 rounded font-mono text-sm ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>G</kbd>
                    <p className={textSecondary}>Change Helmet - Swap helmets to express your rider personality</p>
                  </div>
                </div>
              </div>

              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-4 ${headingColor}`}>Pro Control Tips</h3>
                <ul className={`space-y-2 text-sm ${textSecondary}`}>
                  <li>• Pressing D alone drives straight - combine D + A to pop wheelies</li>
                  <li>• Use subtle throttle adjustments to maintain balance</li>
                  <li>• Practice tricks one at a time before combining them</li>
                  <li>• The minimal HUD keeps you focused on the challenge</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Pro Tips & Strategies</h2>
            <p className={`mb-6 ${textSecondary}`}>
              Want to become a wheelie master in SoFlo Wheelie Life? These expert strategies will help you improve your performance and achieve higher scores in SoFlo Wheelie Life.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${headingColor}`}>💡 Master the Balance</h3>
                <p className={textSecondary}>
                  The key to success is finding the perfect balance point. Use small throttle adjustments (D key) to maintain your wheelie angle. Too much throttle and you'll flip backward; too little and you'll drop the front wheel.
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${headingColor}`}>🎯 Start Slow, Build Up</h3>
                <p className={textSecondary}>
                  Don't rush into advanced tricks immediately. First, practice maintaining basic wheelies for longer durations. Once you're comfortable, gradually introduce tricks like seat stands and knee drags.
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${headingColor}`}>⚡ Timing is Everything</h3>
                <p className={textSecondary}>
                  Perfect your timing when initiating wheelies. Hit the throttle at just the right moment to lift the front wheel smoothly. Practice the rhythm of throttle-brake-throttle to maintain control.
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${headingColor}`}>🏍️ Experiment with Bikes</h3>
                <p className={textSecondary}>
                  Different bikes may have slightly different handling characteristics. Use the F key to try various motorcycles and find the one that suits your riding style best.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Customization & Personalization</h2>
            <p className={`mb-6 ${textSecondary}`}>
              Express your unique riding style with customization options. While the game focuses on skill-based wheelie challenges, you can personalize your experience with different bikes and helmets to match your South Florida street culture aesthetic.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>🏍️ Multiple Motorcycle Options</h3>
                <p className={textSecondary}>
                  Press F to cycle through different bike models in SoFlo Wheelie Life. Each motorcycle offers a unique visual style while maintaining the same realistic physics engine. Choose the bike that best represents your riding personality and street culture aesthetic. From classic street bikes to modern sport motorcycles, find the perfect ride for your SoFlo Wheelie Life sessions.
                </p>
              </div>
              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>🪖 Helmet Customization</h3>
                <p className={textSecondary}>
                  Press G to swap helmets and express your rider identity in SoFlo Wheelie Life. Different helmet styles add visual variety to your runs. Mix and match bikes and helmets to create your signature look as you master the streets of South Florida. Customization adds a personal touch to your SoFlo Wheelie Life gaming experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Scoring System & Objectives</h2>
            <p className={`mb-6 ${textSecondary}`}>
              Understanding how scoring works in SoFlo Wheelie Life will help you maximize your performance and climb the leaderboards. SoFlo Wheelie Life rewards both distance and style.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>📏 Distance-Based Scoring</h3>
                <p className={textSecondary}>
                  Your primary score in SoFlo Wheelie Life is based on how far you can ride while maintaining a wheelie. The longer you keep the front wheel up, the higher your score climbs. Focus on consistency and balance rather than pure speed to maximize your distance score in SoFlo Wheelie Life.
                </p>
              </div>
              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>🎪 Trick Combo Bonuses</h3>
                <p className={textSecondary}>
                  Performing tricks while wheeling in SoFlo Wheelie Life earns you bonus points. Chain multiple tricks together for combo multipliers. The more complex your trick combinations, the higher your bonus score. Master the art of combining seat stands, knee tricks, hand drags, and no-hands maneuvers for maximum points in SoFlo Wheelie Life.
                </p>
              </div>
              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>🎯 Main Objective</h3>
                <p className={textSecondary}>
                  The core objective of SoFlo Wheelie Life is simple: maintain a wheelie for as long as possible while navigating through the South Florida streets. There are no time limits, no levels to complete - just pure skill-based challenge. Beat your personal best and compete with friends for bragging rights.
                </p>
              </div>
              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>🏆 Endless Replayability</h3>
                <p className={textSecondary}>
                  The game offers endless replayability with its freeplay style. No boundaries, no restrictions - just keep riding and improving. Each run teaches you something new about balance and timing, making every attempt a learning opportunity to master the wheelie life scratch experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Common Challenges & Solutions</h2>
            <p className={`mb-6 ${textSecondary}`}>
              New players often face similar challenges when starting SoFlo Wheelie Life. Here are the most common issues in SoFlo Wheelie Life and how to overcome them.
            </p>
            <div className="space-y-4">
              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>Challenge: Flipping Backward</h3>
                <p className={textSecondary}>
                  <strong>Problem:</strong> Your bike flips backward and crashes when attempting wheelies in SoFlo Wheelie Life.
                </p>
                <p className={`mt-2 ${textSecondary}`}>
                  <strong>Solution:</strong> You're applying too much throttle in SoFlo Wheelie Life. Use gentler D key presses and balance with the A key. The key is finding the sweet spot where the bike stays balanced without over-rotating. Practice short wheelies first to develop a feel for the physics.
                </p>
              </div>

              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>Challenge: Front Wheel Drops Too Quickly</h3>
                <p className={textSecondary}>
                  <strong>Problem:</strong> You can't maintain the wheelie - the front wheel drops back down immediately.
                </p>
                <p className={`mt-2 ${textSecondary}`}>
                  <strong>Solution:</strong> You need more throttle input in SoFlo Wheelie Life. Press and hold D while using A to control the angle. The realistic physics in SoFlo Wheelie Life require constant throttle management. Don't be afraid to give it more gas while using the brake to control your balance.
                </p>
              </div>

              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>Challenge: Difficulty Performing Tricks</h3>
                <p className={textSecondary}>
                  <strong>Problem:</strong> You crash when trying to perform tricks while wheeling.
                </p>
                <p className={`mt-2 ${textSecondary}`}>
                  <strong>Solution:</strong> Master basic wheelies before attempting tricks. Once you can maintain a stable wheelie, practice adding one trick at a time. Start with the knee trick (S key) as it's the easiest, then progress to seat stands (W), hand drags (E), and no-hands (R). Always ensure your wheelie is stable before initiating a trick.
                </p>
              </div>

              <div className={`rounded-lg p-5 border ${cardInnerBg}`}>
                <h3 className={`text-xl font-semibold mb-3 ${headingColor}`}>Challenge: Inconsistent Performance</h3>
                <p className={textSecondary}>
                  <strong>Problem:</strong> Your wheelie duration varies wildly between runs in SoFlo Wheelie Life.
                </p>
                <p className={`mt-2 ${textSecondary}`}>
                  <strong>Solution:</strong> Focus on developing muscle memory through consistent practice in SoFlo Wheelie Life. Pay attention to the rhythm of your inputs - successful wheelies often follow a pattern of throttle-brake-throttle. Record your best runs mentally and try to replicate the timing. Consistency comes with practice in this skill-based game.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Why Choose This Wheelie Game?</h2>
            <p className={`leading-relaxed mb-4 ${textSecondary}`}>
              SoFlo Wheelie Life stands out as one of the most engaging motorcycle wheelie games available online. Unlike simple arcade games, it features physics-based gameplay that accurately simulates the challenge of balancing a motorcycle on one wheel. This creates a genuine sense of accomplishment when you nail that perfect wheelie.
            </p>
            <p className={`leading-relaxed mb-4 ${textSecondary}`}>
              The game's South Florida setting adds atmosphere and personality, with urban night visuals that immerse you in the street riding culture. Whether you're a fan of motorcycle games, stunt riding, or physics-based challenges, this wheelie game delivers an addictive experience that keeps you coming back for one more run.
            </p>
            <p className={`leading-relaxed mb-4 ${textSecondary}`}>
              What makes SoFlo Wheelie Life truly special is its authentic representation of South Florida's underground stunt scene. SoFlo Wheelie Life captures the essence of wheelie culture found in Miami and surrounding areas, where mastering the wheelie is considered an art form. This cultural authenticity combined with realistic physics creates an immersive SoFlo Wheelie Life experience.
            </p>
            <p className={`leading-relaxed ${textSecondary}`}>
              Best of all, SoFlo Wheelie Life is completely free and accessible. No downloads, no login requirements, no paywalls - just pure wheelie action whenever you want it. SoFlo Wheelie Life runs smoothly in modern web browsers and works across devices, making it perfect for quick gaming sessions or extended practice runs. Whether you're a beginner or an experienced rider, SoFlo Wheelie Life offers endless entertainment.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className={`rounded-xl p-6 border ${cardBg}`}>
            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>1. Is SoFlo Wheelie Life free to play?</h3>
                <p className={textSecondary}>
                  Yes! SoFlo Wheelie Life is completely free to play. No downloads, no registration, and no hidden costs. Just load the page and start playing instantly in your browser.
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>2. What are the game controls?</h3>
                <p className={textSecondary}>
                  Use D to accelerate, A to brake, W/S/E/R for tricks (seat stand, knee trick, hand drag, no hands), F to change bikes, and G to change helmets. Master these controls to perform the perfect wheelie!
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>3. Can I play on mobile devices?</h3>
                <p className={textSecondary}>
                  Yes! The game works on desktop computers, tablets, and mobile devices. However, the best experience is on desktop or tablet where keyboard controls are readily available.
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>4. Do I need to download SoFlo Wheelie Life?</h3>
                <p className={textSecondary}>
                  No downloads required! SoFlo Wheelie Life runs directly in your web browser. Just visit this page and click &apos;Play Now&apos; to start playing immediately.
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>5. What makes SoFlo Wheelie Life unique?</h3>
                <p className={textSecondary}>
                  SoFlo Wheelie Life features realistic physics that accurately simulate motorcycle balance mechanics. Combined with the South Florida setting, multiple customization options, and an advanced trick system, it offers an authentic wheelie experience.
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>6. Who created SoFlo Wheelie Life?</h3>
                <p className={textSecondary}>
                  The game was created by LucasTheSigmaMogger on Scratch (Project ID: 1231016758). It's inspired by the popular mobile Wheelie Life game and adapted for browser play with enhanced features.
                </p>
              </div>

              <div className={`rounded-lg p-4 border ${cardInnerBg}`}>
                <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>7. How do I perform a wheelie in the game?</h3>
                <p className={textSecondary}>
                  Press and hold the D key to accelerate and lift the front wheel. Use small throttle adjustments to maintain balance. The key is finding the perfect balance point where your bike stays upright without flipping backward.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-8 text-center border border-emerald-500">
            <h2 className="text-3xl font-bold text-white mb-4">Start Playing Now - Free Online Wheelie Game</h2>
            <p className="text-emerald-50 text-lg mb-6 max-w-2xl mx-auto">
              Join thousands of players experiencing the thrill of SoFlo Wheelie Life. No downloads, no registration - just pure motorcycle wheelie action!
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-emerald-700 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors shadow-lg"
            >
              ▶ Play SoFlo Wheelie Life Now
            </button>
          </div>
        </section>

        <footer className={`text-center py-8 border-t ${
          isDarkMode ? 'border-slate-700' : 'border-slate-300'
        }`}>
          <p className={`mb-2 ${textSecondary}`}>
            Ready to become a wheelie master? Start playing SoFlo Wheelie Life now!
          </p>
          <p className={`text-sm mb-3 ${textTertiary}`}>
            © 2025 SoFlo Wheelie Life. Free online motorcycle wheelie game.
          </p>
          <nav className={`text-sm ${textTertiary}`}>
            <a href="https://www.soflowheelie.online" className="hover:text-emerald-500 transition-colors">Home</a>
            {' | '}
            <a href="https://scratch.mit.edu/projects/1231016758/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors">Scratch Project</a>
            {' | '}
            <a href="/sitemap.xml" className="hover:text-emerald-500 transition-colors">Sitemap</a>
          </nav>
        </footer>

      </div>
    </main>
  );
}
