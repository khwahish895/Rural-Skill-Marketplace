import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Image, Paperclip, MoreVertical, Phone, Video, Search, Check, CheckCheck } from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

const contacts: Contact[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    avatar: 'https://picsum.photos/seed/artisan1/100/100',
    lastMessage: 'The blue pottery vase is ready for shipping!',
    time: '12:45 PM',
    unread: 2,
    online: true
  },
  {
    id: '2',
    name: 'Elena Petrova',
    avatar: 'https://picsum.photos/seed/artisan2/100/100',
    lastMessage: 'I can customize the pattern for you.',
    time: 'Yesterday',
    unread: 0,
    online: false
  },
  {
    id: '3',
    name: 'Kofi Mensah',
    avatar: 'https://picsum.photos/seed/artisan3/100/100',
    lastMessage: 'Let me know the dimensions of the table.',
    time: '2 days ago',
    unread: 0,
    online: true
  }
];

const initialMessages: Message[] = [
  { id: 'm1', senderId: 'user', text: 'Hello Aarav! I saw your blue pottery collection.', timestamp: '10:30 AM', status: 'read' },
  { id: 'm2', senderId: '1', text: 'Hi! Thank you for your interest. Which one did you like?', timestamp: '10:32 AM', status: 'read' },
  { id: 'm3', senderId: 'user', text: 'The geometric one with the copper highlights.', timestamp: '10:35 AM', status: 'read' },
  { id: 'm4', senderId: '1', text: 'Great choice! That one is actually ready for shipping.', timestamp: '10:40 AM', status: 'read' },
];

export default function Messaging() {
  const [activeContact, setActiveContact] = useState<Contact>(contacts[0]);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'user',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };
    
    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  return (
    <div className="h-[calc(100vh-160px)] flex gap-6">
      {/* Contacts Sidebar */}
      <div className="w-80 glass-panel flex flex-col overflow-hidden">
        <div className="p-6 border-b border-white/5">
          <h2 className="text-xl font-display font-bold mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input 
              type="text" 
              placeholder="Search contacts..."
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-copper/50"
            />
          </div>
        </div>
        
        <div className="flex-grow overflow-y-auto p-2 space-y-1">
          {contacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => setActiveContact(contact)}
              className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all ${
                activeContact.id === contact.id ? 'bg-copper/10 border border-copper/20' : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="relative">
                <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                {contact.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-midnight rounded-full" />}
              </div>
              <div className="flex-grow text-left min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-sm truncate">{contact.name}</span>
                  <span className="text-[10px] text-white/40">{contact.time}</span>
                </div>
                <p className="text-xs text-white/60 truncate">{contact.lastMessage}</p>
              </div>
              {contact.unread > 0 && (
                <div className="w-5 h-5 bg-copper rounded-full flex items-center justify-center text-[10px] font-bold">
                  {contact.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-grow glass-panel flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={activeContact.avatar} alt={activeContact.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
            <div>
              <h3 className="font-bold text-sm">{activeContact.name}</h3>
              <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">
                {activeContact.online ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/5 rounded-lg text-white/60 transition-colors"><Phone size={20} /></button>
            <button className="p-2 hover:bg-white/5 rounded-lg text-white/60 transition-colors"><Video size={20} /></button>
            <button className="p-2 hover:bg-white/5 rounded-lg text-white/60 transition-colors"><MoreVertical size={20} /></button>
          </div>
        </div>

        {/* Messages List */}
        <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const isUser = msg.senderId === 'user';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] p-4 rounded-2xl relative ${
                    isUser ? 'bg-copper text-white rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <div className={`flex items-center gap-1 mt-2 justify-end ${isUser ? 'text-white/60' : 'text-white/40'}`}>
                      <span className="text-[10px]">{msg.timestamp}</span>
                      {isUser && (
                        msg.status === 'read' ? <CheckCheck size={12} /> : <Check size={12} />
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Message Input */}
        <div className="p-6 border-t border-white/5">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg text-white/40 transition-colors"><Paperclip size={20} /></button>
              <button className="p-2 hover:bg-white/5 rounded-lg text-white/40 transition-colors"><Image size={20} /></button>
            </div>
            <div className="flex-grow relative">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="w-full pl-4 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-copper/50 transition-all"
              />
              <button 
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-copper text-white rounded-lg flex items-center justify-center hover:bg-copper-glow transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
