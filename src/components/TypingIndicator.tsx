import { Bot } from "lucide-react";

export const TypingIndicator = () => {
  return (
    <div className="flex gap-4 p-6 bg-chat-assistant">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-accent">
          <Bot className="w-5 h-5 text-accent-foreground" />
        </div>
      </div>
      <div className="flex-1 space-y-2">
        <div className="font-semibold text-sm text-muted-foreground">
          Alpaca
        </div>
        <div className="flex gap-1 items-center">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};
