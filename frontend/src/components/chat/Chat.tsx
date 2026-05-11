import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User as UserIcon } from 'lucide-react';
import { io, Socket } from 'socket.io-client';
import { useStore } from '../../store/useStore';
import { cn } from '../common/Button';
import { VerifiedBadge } from '../common/VerifiedBadge';

export const Chat = () => {
  const { user } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConversation, setActiveConversation] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Socket
  useEffect(() => {
    if (user) {
      const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:3000');
      setSocket(newSocket);
      fetchConversations();
      
      const handleOpenChat = () => {
        setIsOpen(true);
        fetchConversations();
      };
      window.addEventListener('openChat', handleOpenChat);

      return () => { 
        newSocket.disconnect(); 
        window.removeEventListener('openChat', handleOpenChat);
      };
    }
  }, [user]);

  // Listen for messages
  useEffect(() => {
    if (socket && activeConversation) {
      socket.emit('join_conversation', activeConversation.id);
      
      const handleMessage = (message: any) => {
        if (message.conversationId === activeConversation.id) {
          setMessages(prev => [...prev, message]);
        }
      };

      socket.on('receive_message', handleMessage);
      return () => { socket.off('receive_message', handleMessage); };
    }
  }, [socket, activeConversation]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchConversations = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/chat/conversations`, {
        headers: { 'Authorization': `Bearer ${user?.token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setConversations(data);
      }
    } catch (error) {
      console.error('Fetch conversations error:', error);
    }
  };

  const fetchMessages = async (conversationId: string) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/chat/conversations/${conversationId}/messages`, {
        headers: { 'Authorization': `Bearer ${user?.token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (error) {
      console.error('Fetch messages error:', error);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket || !activeConversation || !user) return;

    socket.emit('send_message', {
      conversationId: activeConversation.id,
      senderId: user.id,
      content: newMessage.trim()
    });

    setNewMessage('');
  };

  const selectConversation = (conv: any) => {
    setActiveConversation(conv);
    fetchMessages(conv.id);
  };

  if (!user) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-luxury-gold text-luxury-black rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        {isOpen ? <X size={24} className="relative z-10" /> : <MessageSquare size={24} className="relative z-10" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-[400px] h-[600px] glass-panel border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {activeConversation ? (
                  <>
                    <button onClick={() => setActiveConversation(null)} className="text-white/40 hover:text-white mr-2">
                      ←
                    </button>
                    <img 
                      src={activeConversation.users.find((u: any) => u.id !== user.id)?.avatar || 'https://via.placeholder.com/40'} 
                      alt="" 
                      className="w-8 h-8 rounded-full border border-luxury-gold/50"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-white">{activeConversation.users.find((u: any) => u.id !== user.id)?.name || 'User'}</h4>
                        {activeConversation.users.find((u: any) => u.id !== user.id)?.isVerified && <VerifiedBadge size={12} />}
                      </div>
                      <span className="text-[9px] text-green-400 uppercase tracking-widest font-bold">Trực tuyến</span>
                    </div>
                  </>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white">Trò chuyện</span>
                )}
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden flex flex-col">
              {!activeConversation ? (
                /* Conversation List */
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                  {conversations.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
                      <MessageSquare size={48} className="mb-4" />
                      <p className="text-xs uppercase tracking-widest font-bold">Chưa có cuộc trò chuyện nào</p>
                    </div>
                  ) : (
                    conversations.map((conv) => {
                      const otherUser = conv.users.find((u: any) => u.id !== user.id);
                      return (
                        <div 
                          key={conv.id}
                          onClick={() => selectConversation(conv)}
                          className="p-3 rounded-lg bg-white/5 border border-transparent hover:border-luxury-gold/30 hover:bg-white/10 transition-all cursor-pointer flex items-center gap-3 group"
                        >
                          <img src={otherUser?.avatar || 'https://via.placeholder.com/40'} className="w-10 h-10 rounded-full" alt="" />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <h5 className="text-xs font-bold text-white group-hover:text-luxury-gold transition-colors truncate">
                                {otherUser?.name}
                              </h5>
                              <span className="text-[8px] text-white/20">
                                {new Date(conv.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-[10px] text-white/40 truncate">
                              {conv.messages[0]?.content || 'Bắt đầu trò chuyện...'}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                /* Chat Messages */
                <>
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg, i) => {
                      const isMine = msg.senderId === user.id;
                      return (
                        <div key={i} className={cn("flex", isMine ? "justify-end" : "justify-start")}>
                          <div className={cn(
                            "max-w-[80%] p-3 rounded-2xl text-[11px] leading-relaxed",
                            isMine 
                              ? "bg-luxury-gold text-luxury-black rounded-tr-none shadow-lg" 
                              : "bg-white/10 text-white rounded-tl-none border border-white/5"
                          )}>
                            {msg.content}
                            <span className={cn(
                              "text-[8px] mt-1 block",
                              isMine ? "text-luxury-black/40" : "text-white/20"
                            )}>
                              {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input */}
                  <form onSubmit={handleSendMessage} className="p-4 border-t border-white/5 bg-white/5 flex gap-2">
                    <input 
                      type="text"
                      placeholder="Nhập tin nhắn..."
                      className="flex-1 bg-white/5 border border-white/10 rounded py-2 px-4 text-xs text-white focus:outline-none focus:border-luxury-gold/50"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <button 
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="p-2 bg-luxury-gold text-luxury-black rounded hover:bg-luxury-gold/80 transition-colors disabled:opacity-50"
                    >
                      <Send size={16} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
