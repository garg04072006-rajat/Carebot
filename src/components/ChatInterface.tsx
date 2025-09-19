import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, Bot } from "lucide-react";
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';
import { HealthCategories } from './HealthCategories';
import { useChatBot } from '@/hooks/useChatBot';
import carebotLogo from "@/assets/carebot-logo.png";

export function ChatInterface() {
  const [inputMessage, setInputMessage] = useState('');
  const [showCategories, setShowCategories] = useState(true);
  const { messages, isTyping, sendMessage } = useChatBot();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;
    
    setShowCategories(false);
    await sendMessage(inputMessage);
    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCategorySelect = (category: string) => {
    const categoryMessages = {
      'remedies': 'Show me home remedies for common health issues',
      'mental-health': 'I need help with stress and mental wellness',
      'diet': 'Give me guidance on healthy eating',
      'exercise': 'What exercise recommendations do you have?'
    };
    
    setInputMessage(categoryMessages[category] || '');
    setShowCategories(false);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <img src={carebotLogo} alt="CareBot" className="w-10 h-10 rounded-full" />
            <div>
              <h1 className="text-xl font-bold text-foreground">CareBot</h1>
              <p className="text-sm text-muted-foreground">Your AI Health Assistant</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Health Categories - shown initially */}
          {showCategories && messages.length === 1 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">How can I help you today?</h2>
              <HealthCategories onCategorySelect={handleCategorySelect} />
            </div>
          )}

          {/* Messages */}
          <div className="space-y-4">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message.text}
                isBot={message.isBot}
                timestamp={message.timestamp}
              />
            ))}
            
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-card border-t border-border shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about your health concerns..."
                className="border-border focus:border-primary/50 focus:ring-primary/20"
                disabled={isTyping}
              />
            </div>
            <Button 
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              variant="medical"
              size="icon"
              className="shrink-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            CareBot provides general health information. Always consult healthcare professionals for medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}