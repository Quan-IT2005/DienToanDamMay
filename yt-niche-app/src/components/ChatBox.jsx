import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  RefreshCw,
  Minimize2,
  BookOpen,
  Compass,
  Zap,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Square,
  Radio
} from 'lucide-react';

export default function ChatBox({ currentNicheData, isOpenExternal, onCloseExternal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Chào bạn! Tôi là **Cố Vấn Kênh YouTube** của TrendPulse.\n\nTôi hỗ trợ cả **Gõ chữ** và **Nói chuyện bằng giọng nói (Voice)**:\n• Giải đáp chính sách YouTube (Bật kiếm tiền YPP, bản quyền Fair Use, Reused Content).\n• Phân tích số liệu và chiến lược cho ngách bạn đang xem.\n• Gợi ý ý tưởng và công thức đặt tiêu đề triệu view.\n\nBạn có thể bấm vào biểu tượng Micro để nói chuyện trực tiếp với tôi nhé!',
      sources: [
        { title: 'Chính sách YouTube Partner Program', category: 'POLICY' },
        { title: 'Chiến lược tối ưu tiêu đề', category: 'STRATEGY' }
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Voice State (STT & TTS)
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceMode, setVoiceMode] = useState(true); // Tự động đọc câu trả lời
  const [speechSupported, setSpeechSupported] = useState(true);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);
  const audioRef = useRef(null);
  const speechQueueRef = useRef({ chunks: [], currentIndex: 0 });

  useEffect(() => {
    if (typeof isOpenExternal === 'boolean') {
      setIsOpen(isOpenExternal);
    }
  }, [isOpenExternal]);

  // Khởi tạo SpeechRecognition (STT)
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'vi-VN';

      recognition.onstart = () => {
        setIsListening(true);
        stopSpeaking(); // Dừng bot nói khi người dùng bắt đầu nói
      };

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setSpeechSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      stopSpeaking();
    };
  }, []);

  const handleClose = () => {
    stopSpeaking();
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
    setIsOpen(false);
    if (onCloseExternal) onCloseExternal();
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Hàm bẻ nhỏ toàn bộ văn bản câu trả lời thành từng câu để đọc trọn vẹn 100% nội dung
  const splitTextIntoSentences = (text, maxLen = 140) => {
    const clean = text
      .replace(/\*\*/g, '')
      .replace(/[#*•_`~-]/g, ' ')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/⚠️/g, 'Lưu ý')
      .replace(/\s+/g, ' ')
      .trim();

    if (!clean) return [];

    const rawTokens = clean.split(/(?<=[.?!;:\n])\s+/);
    const chunks = [];
    let current = "";

    for (const token of rawTokens) {
      if (!token.trim()) continue;
      if ((current + " " + token).trim().length <= maxLen) {
        current = (current + " " + token).trim();
      } else {
        if (current) chunks.push(current);
        if (token.length <= maxLen) {
          current = token;
        } else {
          const words = token.split(' ');
          let sub = "";
          for (const w of words) {
            if ((sub + " " + w).trim().length <= maxLen) {
              sub = (sub + " " + w).trim();
            } else {
              if (sub) chunks.push(sub);
              sub = w;
            }
          }
          current = sub;
        }
      }
    }
    if (current) chunks.push(current);
    return chunks;
  };

  const stopSpeaking = () => {
    speechQueueRef.current = { chunks: [], currentIndex: 0 };
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const playNextSpeechChunk = () => {
    const { chunks, currentIndex } = speechQueueRef.current;
    if (currentIndex >= chunks.length) {
      setIsSpeaking(false);
      return;
    }

    const chunkText = chunks[currentIndex];
    speechQueueRef.current.currentIndex = currentIndex + 1;

    try {
      const audio = new Audio(`/api/tts?text=${encodeURIComponent(chunkText)}`);
      // TỐC ĐỘ ĐỌC 1.25X THEO YÊU CẦU
      audio.playbackRate = 1.25;
      audioRef.current = audio;

      audio.onplay = () => setIsSpeaking(true);
      audio.onended = () => {
        playNextSpeechChunk();
      };
      audio.onerror = () => {
        playNextSpeechChunk();
      };

      audio.play().catch(() => {
        setIsSpeaking(false);
      });
    } catch {
      setIsSpeaking(false);
    }
  };

  const speakText = (text) => {
    stopSpeaking();
    if (!text) return;

    // Đọc toàn bộ nội dung từ đầu đến cuối
    const chunks = splitTextIntoSentences(text);
    if (chunks.length === 0) return;

    speechQueueRef.current = {
      chunks: chunks,
      currentIndex: 0
    };

    setIsSpeaking(true);
    playNextSpeechChunk();
  };

  // Toggle Voice Input (Mic)
  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói. Bạn hãy sử dụng Google Chrome hoặc Microsoft Edge nhé!');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      stopSpeaking();
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.warn('Mic start error:', err);
      }
    }
  };

  const getNicheContext = () => {
    if (!currentNicheData) return null;
    return {
      keyword: currentNicheData.keyword,
      regionCode: currentNicheData.regionCode,
      score: currentNicheData.metrics?.opportunityScore,
      verdict: currentNicheData.verdict?.title,
      rpmEstimate: currentNicheData.monetization?.predictedRpmRange,
      topVideos: (currentNicheData.competitorVideos || []).slice(0, 3).map(v => ({
        title: v.title,
        views: v.viewCountFormatted || v.viewCount,
        subs: v.subscriberCountFormatted || v.subscriberCount,
        outlier: v.outlierMultiplier
      }))
    };
  };

  const handleSend = async (customText) => {
    const query = (typeof customText === 'string' ? customText : input).trim();
    if (!query || loading) return;

    // Dừng mic nếu đang bật
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
    stopSpeaking();

    const newMessages = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: query,
          context: getNicheContext()
        })
      });

      if (!res.ok) {
        throw new Error('Máy chủ đang bận, bạn thử lại sau ít giây nhé.');
      }

      const data = await res.json();
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply,
          sources: data.sources || []
        }
      ]);

      // Nếu bật chế độ Voice Mode, tự động đọc to câu trả lời
      if (voiceMode && data.reply) {
        speakText(data.reply);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `⚠️ ${err.message}`,
          sources: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    '🚀 Cách lên xu hướng nhanh?',
    '💰 Điều kiện bật kiếm tiền YPP',
    '⚠️ Quy định Reused Content',
    '💡 Ý tưởng tiêu đề cho ngách này'
  ];

  return (
    <>
      {/* 1. NÚT NỔI Ở GÓC DƯỚI BÊN PHẢI MÀN HÌNH */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 999999,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 22px',
            background: 'linear-gradient(135deg, #00d0fd 0%, #6c98ff 60%, #00ff9c 100%)',
            color: '#000000',
            border: 'none',
            borderRadius: '50px',
            boxShadow: '0 8px 30px rgba(0, 208, 253, 0.45), 0 0 20px rgba(0, 255, 156, 0.3)',
            cursor: 'pointer',
            fontFamily: 'inherit',
            fontWeight: '700',
            letterSpacing: '0.5px',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0) scale(1)')}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Sparkles size={20} color="#000000" />
            <span
              style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '8px',
                height: '8px',
                backgroundColor: '#ffffff',
                borderRadius: '50%',
                boxShadow: '0 0 6px #ffffff'
              }}
            />
          </div>
          <div style={{ textAlign: 'left', lineHeight: '1.2' }}>
            <div style={{ fontSize: '13px', fontWeight: '800' }}>CỐ VẤN KÊNH</div>
            <div style={{ fontSize: '10px', opacity: 0.85, fontWeight: '600' }}>Hỗ trợ Chat & Giọng nói (Voice)</div>
          </div>
        </button>
      )}

      {/* 2. CỬA SỔ CHAT NỔI */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '430px',
            maxWidth: 'calc(100vw - 32px)',
            height: '630px',
            maxHeight: 'calc(100vh - 48px)',
            zIndex: 999999,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#0a0d14',
            border: '1px solid rgba(0, 208, 253, 0.35)',
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.85), 0 0 30px rgba(0, 208, 253, 0.15)',
            overflow: 'hidden',
            fontFamily: 'inherit'
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '12px 16px',
              backgroundColor: '#101522',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, rgba(0, 208, 253, 0.2) 0%, rgba(108, 152, 255, 0.2) 100%)',
                  border: '1px solid #00d0fd',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d0fd'
                }}
              >
                <Sparkles size={18} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '13.5px', fontWeight: '800', color: '#ffffff', letterSpacing: '0.3px' }}>
                    Cố Vấn Kênh YouTube
                  </span>
                  <span
                    style={{
                      fontSize: '9px',
                      padding: '2px 7px',
                      background: 'rgba(0, 255, 156, 0.15)',
                      color: '#00ff9c',
                      borderRadius: '12px',
                      border: '1px solid rgba(0, 255, 156, 0.35)',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <span style={{ width: '5px', height: '5px', backgroundColor: '#00ff9c', borderRadius: '50%' }}></span>
                    TRỰC TUYẾN
                  </span>
                </div>
                <div style={{ fontSize: '10.5px', color: '#8899a6', marginTop: '2px' }}>
                  Đàm thoại giọng nói 2 chiều • Chiến lược YouTube
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              {/* Nút Toggle Bật/Tắt Giọng Nói */}
              <button
                onClick={() => {
                  if (voiceMode && isSpeaking) stopSpeaking();
                  setVoiceMode(!voiceMode);
                }}
                title={voiceMode ? 'Tắt đọc giọng nói tự động' : 'Bật đọc giọng nói tự động'}
                style={{
                  background: voiceMode ? 'rgba(0, 208, 253, 0.15)' : 'transparent',
                  border: voiceMode ? '1px solid rgba(0, 208, 253, 0.4)' : 'none',
                  color: voiceMode ? '#00d0fd' : '#8899a6',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  fontWeight: '600',
                  transition: 'all 0.15s'
                }}
              >
                {voiceMode ? <Volume2 size={15} /> : <VolumeX size={15} />}
                <span style={{ fontSize: '10px' }}>{voiceMode ? 'Voice: Bật' : 'Voice: Tắt'}</span>
              </button>

              {/* Nút Làm mới */}
              <button
                onClick={() => {
                  stopSpeaking();
                  setMessages([messages[0]]);
                }}
                title="Làm mới đoạn chat"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#8899a6',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: '6px',
                  display: 'flex',
                  transition: 'color 0.15s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8899a6')}
              >
                <RefreshCw size={14} />
              </button>

              {/* Nút Thu nhỏ */}
              <button
                onClick={handleClose}
                title="Thu nhỏ"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#8899a6',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: '6px',
                  display: 'flex',
                  transition: 'color 0.15s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8899a6')}
              >
                <Minimize2 size={16} />
              </button>
            </div>
          </div>

          {/* Context Banner & Sound Status */}
          <div
            style={{
              padding: '8px 16px',
              backgroundColor: '#070a10',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              fontSize: '11px',
              color: '#8899a6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            {isSpeaking ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00d0fd' }}>
                <Radio size={13} style={{ animation: 'pulse 1s infinite' }} />
                <span>Cố Vấn đang trả lời bằng giọng nói...</span>
                <button
                  onClick={stopSpeaking}
                  style={{
                    marginLeft: '8px',
                    padding: '2px 6px',
                    backgroundColor: 'rgba(255, 84, 84, 0.2)',
                    color: '#ff5454',
                    border: '1px solid rgba(255, 84, 84, 0.4)',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '9.5px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  <Square size={9} /> Dừng đọc
                </button>
              </div>
            ) : isListening ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff5454' }}>
                <span style={{ width: '8px', height: '8px', backgroundColor: '#ff5454', borderRadius: '50%', animation: 'ping 1s infinite' }} />
                <span style={{ fontWeight: '700' }}>Đang lắng nghe giọng nói của bạn... Hãy nói câu hỏi!</span>
              </div>
            ) : currentNicheData?.keyword ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Compass size={13} color="#00ff9c" />
                <span>Đang bám sát ngách: <strong style={{ color: '#ffffff' }}>"{currentNicheData.keyword}"</strong></span>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Zap size={13} color="#00d0fd" />
                <span>Hỏi bằng văn bản hoặc bấm Micro để nói chuyện trực tiếp</span>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div
            style={{
              padding: '8px 12px',
              backgroundColor: '#0d111b',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              whiteSpace: 'nowrap'
            }}
          >
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                disabled={loading}
                onClick={() => handleSend(p)}
                style={{
                  padding: '5px 11px',
                  fontSize: '11px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  color: '#c0c8d5',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontWeight: '500',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#00d0fd';
                  e.currentTarget.style.color = '#00d0fd';
                  e.currentTarget.style.backgroundColor = 'rgba(0, 208, 253, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.color = '#c0c8d5';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                }}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Messages Area */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              fontSize: '12.5px'
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: '10px',
                  justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                {m.role === 'assistant' && (
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(0, 208, 253, 0.15)',
                      border: '1px solid rgba(0, 208, 253, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#00d0fd',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}
                  >
                    <Sparkles size={13} />
                  </div>
                )}

                <div style={{ maxWidth: '85%' }}>
                  <div
                    style={{
                      padding: '11px 15px',
                      borderRadius: '12px',
                      lineHeight: '1.55',
                      whiteSpace: 'pre-wrap',
                      backgroundColor: m.role === 'user' ? '#182438' : '#111622',
                      color: m.role === 'user' ? '#ffffff' : '#d2d9e4',
                      border: m.role === 'user' ? '1px solid #6c98ff' : '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    {m.content}
                  </div>

                  {/* Thanh điều khiển phụ của tin nhắn Assistant */}
                  {m.role === 'assistant' && (
                    <div
                      style={{
                        marginTop: '6px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        fontSize: '10.5px'
                      }}
                    >
                      {/* Nút đọc lại bằng giọng nói */}
                      <button
                        onClick={() => speakText(m.content)}
                        title="Đọc lại câu trả lời này"
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          color: '#8899a6',
                          borderRadius: '6px',
                          padding: '3px 8px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '10px'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#00d0fd')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '#8899a6')}
                      >
                        <Volume2 size={12} /> Nghe đọc
                      </button>

                      {/* Nguồn tài liệu tham chiếu */}
                      {m.sources && m.sources.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {m.sources.map((s, sIdx) => (
                            <span
                              key={sIdx}
                              style={{
                                padding: '2px 7px',
                                borderRadius: '4px',
                                fontSize: '9.5px',
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                color: '#00d0fd',
                                border: '1px solid rgba(0, 208, 253, 0.25)'
                              }}
                            >
                              {s.title}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {m.role === 'user' && (
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(108, 152, 255, 0.2)',
                      border: '1px solid rgba(108, 152, 255, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#6c98ff',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}
                  >
                    <User size={13} />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#00d0fd',
                  fontSize: '11.5px',
                  padding: '8px 14px',
                  backgroundColor: 'rgba(0, 208, 253, 0.06)',
                  borderRadius: '8px',
                  border: '1px solid rgba(0, 208, 253, 0.15)'
                }}
              >
                <RefreshCw size={13} style={{ animation: 'spin 1s linear infinite' }} />
                <span>Đợi xíu nhé, đang tìm câu trả lời cho bạn nè...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Form Input với nút Micro Voice */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              padding: '12px',
              backgroundColor: '#101522',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {/* Nút bấm Micro ghi âm giọng nói */}
            <button
              type="button"
              onClick={toggleListening}
              title={isListening ? 'Bấm để dừng nói và hoàn tất' : 'Bấm để nói bằng giọng nói (Voice)'}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                border: isListening ? '2px solid #ff5454' : '1px solid rgba(255, 255, 255, 0.15)',
                backgroundColor: isListening ? 'rgba(255, 84, 84, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                color: isListening ? '#ff5454' : '#00d0fd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: isListening ? '0 0 15px rgba(255, 84, 84, 0.5)' : 'none'
              }}
            >
              {isListening ? (
                <MicOff size={18} style={{ animation: 'bounce 0.8s infinite' }} />
              ) : (
                <Mic size={18} />
              )}
            </button>

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isListening ? 'Đang nghe bạn nói... (Nói xong hãy dừng hoặc gửi)' : 'Nhập câu hỏi hoặc bấm Micro để nói...'}
              disabled={loading}
              style={{
                flex: 1,
                backgroundColor: isListening ? 'rgba(255, 84, 84, 0.05)' : '#0a0d14',
                border: isListening ? '1px solid rgba(255, 84, 84, 0.4)' : '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '10px',
                padding: '10px 14px',
                fontSize: '12.5px',
                color: '#ffffff',
                outline: 'none',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => {
                if (!isListening) e.target.style.borderColor = '#00d0fd';
              }}
              onBlur={(e) => {
                if (!isListening) e.target.style.borderColor = 'rgba(255, 255, 255, 0.15)';
              }}
            />

            {/* Nút Gửi */}
            <button
              type="submit"
              disabled={loading || !input.trim()}
              title="Gửi câu hỏi"
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#00d0fd',
                color: '#000000',
                border: 'none',
                borderRadius: '10px',
                cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                opacity: loading || !input.trim() ? 0.4 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
