import { Bot, Upload, FileText, X, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface AIAssistantProps {
  uploadedCV: File | null;
  setUploadedCV: (file: File | null) => void;
}

export function AIAssistant({ uploadedCV, setUploadedCV }: AIAssistantProps) {
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', message: 'Hello! I\'m your AI career assistant. How can I help you today?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setChatMessages([...chatMessages, { type: 'user', message: inputMessage }]);
      
      // Simulate AI response
      setTimeout(() => {
        setChatMessages(prev => [...prev, {
          type: 'bot',
          message: 'I can help you find the perfect job match based on your skills and experience. Would you like me to analyze your CV?'
        }]);
      }, 1000);
      
      setInputMessage('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedCV(file);
    }
  };

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Chatbot */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/20 backdrop-blur-lg rounded-2xl">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg text-white">AI Career Assistant</h3>
                <p className="text-sm text-blue-100">Powered by advanced AI</p>
              </div>
            </div>
          </div>

          <div className="h-80 overflow-y-auto p-6 bg-gray-50">
            <div className="space-y-4">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl ${
                      msg.type === 'user'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-none'
                        : 'bg-white text-gray-800 rounded-bl-none shadow-md'
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask me anything about your career..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              />
              <button
                onClick={handleSendMessage}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:shadow-lg transition-all hover:scale-105"
              >
                Send
              </button>
            </div>
          </div>
        </div>

        {/* CV Upload */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/20 backdrop-blur-lg rounded-2xl">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg text-white">Upload Your CV</h3>
                <p className="text-sm text-green-100">Let AI analyze your resume</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {!uploadedCV ? (
              <label className="block cursor-pointer">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="border-4 border-dashed border-gray-300 rounded-3xl p-12 text-center hover:border-green-500 hover:bg-green-50 transition-all duration-300 group">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-lg mb-2">Drop your CV here</h4>
                  <p className="text-sm text-gray-600 mb-4">or click to browse</p>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <FileText className="w-4 h-4" />
                    <span>PDF, DOC, DOCX (Max 10MB)</span>
                  </div>
                </div>
              </label>
            ) : (
              <div className="space-y-6">
                <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white rounded-xl shadow-md">
                        <FileText className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="text-sm text-gray-900">{uploadedCV.name}</h4>
                        <p className="text-xs text-gray-600">
                          {(uploadedCV.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setUploadedCV(null)}
                      className="p-2 hover:bg-white rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">CV uploaded successfully!</span>
                  </div>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl">
                  <h4 className="text-sm mb-3">AI Analysis</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Profile Strength</span>
                      <span className="text-green-600">85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <div className="pt-2 space-y-2 text-xs text-gray-600">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Skills matched: 12/15</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Experience level: Senior</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all hover:scale-[1.02]">
                  Get Personalized Recommendations
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
