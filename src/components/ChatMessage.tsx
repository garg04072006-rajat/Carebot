import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";
import carebotLogo from "@/assets/carebot-logo.png";

interface ChatMessageProps {
  message: string;
  isBot: boolean;
  timestamp?: string;
}

export function ChatMessage({ message, isBot, timestamp }: ChatMessageProps) {
  return (
    <div className={`flex gap-3 mb-4 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <Avatar className="w-8 h-8 border-2 border-primary/20">
          <AvatarImage src={carebotLogo} alt="CareBot" />
          <AvatarFallback className="bg-primary/10">
            <Bot className="w-4 h-4 text-primary" />
          </AvatarFallback>
        </Avatar>
      )}
      
      <div className={`max-w-[70%] ${isBot ? 'order-1' : 'order-2'}`}>
        <div
          className={`px-4 py-3 rounded-2xl shadow-sm ${
            isBot
              ? 'bg-card border border-border text-card-foreground rounded-bl-md'
              : 'bg-chat-user text-primary-foreground rounded-br-md'
          }`}
        >
          <p className="text-sm leading-relaxed">{message}</p>
        </div>
        {timestamp && (
          <p className="text-xs text-muted-foreground mt-1 px-2">
            {timestamp}
          </p>
        )}
      </div>
      
      {!isBot && (
        <Avatar className="w-8 h-8 border-2 border-primary/20 order-3">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <User className="w-4 h-4" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}