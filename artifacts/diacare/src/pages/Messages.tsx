import { Sidebar } from "@/components/layout/Sidebar";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { messages } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Search } from "lucide-react";

export default function Messages() {
  const { user } = useAuth();
  const [activeChat, setActiveChat] = useState(messages[0]);
  const [inputText, setInputText] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { id: 1, text: "Hello, I wanted to review your latest HbA1c results.", sender: "them", time: "10:30 AM" },
    { id: 2, text: "The numbers look promising, but we should discuss your evening glucose levels.", sender: "them", time: "10:32 AM" },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    setChatHistory([...chatHistory, { id: Date.now(), text: inputText, sender: "me", time: "Just now" }]);
    setInputText("");
    
    // Mock reply
    setTimeout(() => {
      setChatHistory(prev => [...prev, { 
        id: Date.now(), 
        text: "I've received your message. I'll get back to you shortly.", 
        sender: "them", 
        time: "Just now" 
      }]);
    }, 1500);
  };

  if (!user) return null;

  return (
    <div className="flex h-screen bg-[#F9F8F6] overflow-hidden font-sans">
      <Sidebar role={user.role} />
      <div className="flex-1 flex overflow-hidden p-6 md:p-8 gap-6 animate-fade-up stagger-1">
        
        {/* Left Panel: Conversation List */}
        <div className="w-1/3 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h2 className="text-xl font-serif font-bold mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input placeholder="Search messages..." className="pl-9 bg-slate-50 border-transparent rounded-xl" />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                onClick={() => setActiveChat(msg)}
                className={`p-4 border-b border-slate-50 cursor-pointer transition-colors flex gap-3 ${
                  activeChat.id === msg.id ? 'bg-[#4A7c59]/5' : 'hover:bg-slate-50'
                }`}
              >
                <div className="relative">
                  <Avatar>
                    {msg.avatar ? <AvatarImage src={msg.avatar} /> : <AvatarFallback>{msg.from.slice(0,2)}</AvatarFallback>}
                  </Avatar>
                  {msg.unread && (
                    <div className="absolute top-0 right-0 w-3 h-3 bg-[#4A7c59] rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-semibold text-slate-800 text-sm truncate">{msg.from}</h4>
                    <span className="text-xs text-slate-400 shrink-0">{msg.time}</span>
                  </div>
                  <p className="text-xs font-medium text-slate-700 mb-0.5 truncate">{msg.subject}</p>
                  <p className="text-xs text-slate-500 truncate">{msg.preview}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Active Chat */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
            <Avatar>
              {activeChat.avatar ? <AvatarImage src={activeChat.avatar} /> : <AvatarFallback>{activeChat.from.slice(0,2)}</AvatarFallback>}
            </Avatar>
            <div>
              <h3 className="font-semibold text-slate-800">{activeChat.from}</h3>
              <p className="text-xs text-slate-500">{activeChat.fromRole}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="text-center">
              <span className="text-xs text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                Conversation started
              </span>
            </div>
            
            {chatHistory.map((msg) => {
              const isMe = msg.sender === "me";
              return (
                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                    isMe 
                      ? 'bg-[#4A7c59] text-white rounded-br-sm' 
                      : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                  }`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${isMe ? 'text-green-100' : 'text-slate-400'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 border-t border-slate-100">
            <form onSubmit={handleSend} className="flex gap-2">
              <Input 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message..." 
                className="flex-1 h-12 rounded-xl bg-slate-50 border-transparent focus-visible:bg-white"
              />
              <Button type="submit" disabled={!inputText.trim() || activeChat.fromRole === "System"} className="h-12 w-12 rounded-xl bg-[#4A7c59] hover:bg-[#3a6246] shrink-0 p-0">
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
