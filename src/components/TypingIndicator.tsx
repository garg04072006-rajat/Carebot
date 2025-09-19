import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot } from "lucide-react";
import carebotLogo from "@/assets/carebot-logo.png";

export function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-4 justify-start">
      <Avatar className="w-8 h-8 border-2 border-primary/20">
        <AvatarImage src={carebotLogo} alt="CareBot" />
        <AvatarFallback className="bg-primary/10">
          <Bot className="w-4 h-4 text-primary" />
        </AvatarFallback>
      </Avatar>
      
      <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
}