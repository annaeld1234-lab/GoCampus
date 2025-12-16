import React, { useState, useEffect, useRef } from 'react';
import { Bus, ChatMessage } from '../types';
import { getBuses, getBusById } from '../services/storageService';
import { askBusAssistant } from '../services/geminiService';
import { Map, RefreshCw, Send, MessageSquare, ExternalLink, User, Phone, Award, Signpost, Clock, ChevronDown, ChevronUp } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [selectedBusId, setSelectedBusId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [showSchedule, setShowSchedule] = useState(true);
  
  // Chat State
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hi! I can help you find your bus. Select a route and ask me anything!', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchBuses = () => {
    setLoading(true);
    // Simulate network fetch
    setTimeout(() => {
      setBuses(getBuses());
      setLoading(false);
    }, 400);
  };

  useEffect(() => {
    fetchBuses();
    const interval = setInterval(fetchBuses, 30000); // Auto-refresh every 30s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsAiThinking(true);

    const currentBus = selectedBusId ? getBusById(selectedBusId) : undefined;
    const responseText = await askBusAssistant(userMsg.text, currentBus);

    const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, aiMsg]);
    setIsAiThinking(false);
  };

  const selectedBus = buses.find(b => b.id === selectedBusId);

  return (
    <div className="max-w-md mx-auto p-4 space-y-4 pb-24">
      
      {/* Selection Area */}
      <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">Find My Bus</h2>
          <button 
            onClick={fetchBuses} 
            className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${loading ? 'animate-spin text-violet-500' : 'text-gray-500'}`}
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
        
        <select 
          value={selectedBusId}
          onChange={(e) => setSelectedBusId(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 outline-none bg-gray-50"
        >
          <option value="">-- Select Bus Route --</option>
          {buses.map(bus => (
            <option key={bus.id} value={bus.id}>
              {bus.name}
            </option>
          ))}
        </select>
      </div>

      {selectedBus && (
        <>
          {/* Driver & Route Info Card */}
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 space-y-4">
             <div>
               <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2 flex items-center gap-2">
                 <Signpost className="w-4 h-4" /> Route Details
               </h3>
               <p className="text-gray-800 font-medium">{selectedBus.route}</p>
             </div>
             
             {/* Bus Schedule Toggle */}
             <div className="border-t border-gray-100 pt-4">
               <button 
                  onClick={() => setShowSchedule(!showSchedule)}
                  className="w-full flex justify-between items-center text-sm font-semibold text-violet-700 hover:text-violet-800 transition-colors"
               >
                 <span className="flex items-center gap-2 uppercase tracking-wide text-gray-400">
                   <Clock className="w-4 h-4" /> Bus Schedule
                 </span>
                 {showSchedule ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
               </button>

               {showSchedule && (
                 <div className="mt-4 pl-2 space-y-0 relative">
                   {/* Vertical Line */}
                   <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-200"></div>
                   
                   {selectedBus.stops.map((stop, index) => (
                     <div key={stop.id} className="relative flex items-center gap-4 py-2">
                       {/* Dot */}
                       <div className={`w-5 h-5 rounded-full border-4 border-white shadow-sm z-10 flex-shrink-0 ${index === selectedBus.stops.length - 1 ? 'bg-red-500' : 'bg-violet-500'}`}></div>
                       
                       <div className="flex-1 bg-gray-50 p-2 rounded-lg border border-gray-100 flex justify-between items-center">
                         <span className="font-medium text-gray-700 text-sm">{stop.name}</span>
                         <span className="text-xs font-bold text-violet-600 bg-violet-50 px-2 py-1 rounded">{stop.arrivalTime}</span>
                       </div>
                     </div>
                   ))}
                 </div>
               )}
             </div>

             <div className="border-t border-gray-100 pt-4">
               <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-2">
                 <User className="w-4 h-4" /> Driver Information
               </h3>
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center text-violet-600 font-bold text-lg">
                    {selectedBus.driver.name.charAt(0)}
                 </div>
                 <div>
                   <p className="font-bold text-gray-900">{selectedBus.driver.name}</p>
                   <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {selectedBus.driver.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Award className="w-3 h-3" /> {selectedBus.driver.experience}
                      </span>
                   </div>
                 </div>
               </div>
             </div>
          </div>

          {/* Location Map Card */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-violet-100">
            <div className="bg-violet-600 p-4 text-white">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Map className="w-5 h-5" /> Current Location
              </h3>
            </div>
            
            <div className="p-6 text-center space-y-4">
              {selectedBus.lastLocation ? (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Last Updated</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {new Date(selectedBus.lastLocation.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(selectedBus.lastLocation.timestamp).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="py-2">
                     <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${selectedBus.lastLocation.latitude},${selectedBus.lastLocation.longitude}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center w-full py-3 px-4 bg-violet-50 text-violet-700 font-semibold rounded-lg hover:bg-violet-100 transition-colors border border-violet-200 gap-2"
                     >
                       <Map className="w-5 h-5" />
                       Open in Google Maps
                       <ExternalLink className="w-4 h-4 ml-1 opacity-50" />
                     </a>
                  </div>
                </>
              ) : (
                <div className="py-8 text-gray-400">
                  <Map className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>No location data available yet.</p>
                  <p className="text-sm">Driver hasn't started the route.</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* AI Assistant FAB / Panel */}
      <div className={`fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] transition-transform duration-300 z-40 rounded-t-2xl border-t border-gray-200 flex flex-col ${chatOpen ? 'h-[50vh]' : 'h-16'}`}>
        
        {/* Chat Header (Toggle) */}
        <div 
          onClick={() => setChatOpen(!chatOpen)}
          className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-gray-50"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center text-white">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm">Bus AI Assistant</h3>
              {!chatOpen && <p className="text-xs text-gray-500">Tap to ask for status...</p>}
            </div>
          </div>
          <div className={`transform transition-transform ${chatOpen ? 'rotate-180' : ''}`}>
             <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg>
          </div>
        </div>

        {/* Chat Body */}
        {chatOpen && (
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.role === 'user' ? 'bg-violet-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-700 rounded-bl-none shadow-sm'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isAiThinking && (
               <div className="flex justify-start">
               <div className="bg-white border border-gray-200 text-gray-500 text-xs px-4 py-2 rounded-2xl rounded-bl-none shadow-sm animate-pulse">
                 Checking bus status...
               </div>
             </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Chat Input */}
        {chatOpen && (
          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={selectedBusId ? "Ask about this bus..." : "Select a bus first..."}
              disabled={!selectedBusId}
              className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-50"
            />
            <button 
              onClick={handleSendMessage}
              disabled={!input.trim() || !selectedBusId || isAiThinking}
              className="bg-violet-600 text-white p-2 rounded-full hover:bg-violet-700 disabled:bg-gray-300 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
