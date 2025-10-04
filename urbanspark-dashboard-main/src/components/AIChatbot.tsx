import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import knowledgeBase from "@/data/smartcityknowledge.json";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  category?: string;
  tags?: string[];
  sources?: string[];
  timestamp: Date;
}

const quickSuggestions = ["Traffic", "Energy", "IoT", "Sustainability"];

export default function AIChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Hello! I'm your Smart City AI assistant. Ask me about traffic, energy, IoT, sustainability, and more!",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const findAnswer = (userMessage: string): typeof knowledgeBase.knowledge[0] | null => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Find matching knowledge entry
    const match = knowledgeBase.knowledge.find((entry) =>
      entry.keywords.some((keyword) => lowerMessage.includes(keyword.toLowerCase()))
    );

    return match || null;
  };

  const handleSend = (message?: string) => {
    const textToSend = message || input.trim();
    if (!textToSend) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: textToSend,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Show typing indicator
    setIsTyping(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const match = findAnswer(textToSend);
      
      let botResponse: Message;
      
      if (match) {
        // Randomize answer selection
        const randomAnswer = match.answers[Math.floor(Math.random() * match.answers.length)];
        
        botResponse = {
          id: Date.now() + 1,
          text: randomAnswer,
          sender: "bot",
          category: match.category,
          tags: match.tags,
          sources: match.sources,
          timestamp: new Date(),
        };
      } else {
        // Default response
        botResponse = {
          id: Date.now() + 1,
          text: "I'm not sure about that. Try asking about traffic, energy, IoT, sustainability, safety, waste, water, or parking!",
          sender: "bot",
          timestamp: new Date(),
        };
      }

      setIsTyping(false);
      setMessages((prev) => [...prev, botResponse]);
    }, 1000 + Math.random() * 1000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 0,
        text: "Chat cleared. How can I help you?",
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <Card className="h-full flex flex-col bg-card border-border/50">
      <CardHeader className="border-b border-border/50">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            Smart City AI Assistant
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClearChat}
            className="hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        {/* Quick Suggestions */}
        <div className="p-4 border-b border-border/50 flex gap-2 flex-wrap">
          {quickSuggestions.map((suggestion) => (
            <Button
              key={suggestion}
              variant="outline"
              size="sm"
              onClick={() => handleSend(suggestion)}
              className="text-xs"
            >
              {suggestion}
            </Button>
          ))}
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex gap-3 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.sender === "user" ? "bg-primary/20" : "bg-secondary/20"
                    }`}
                  >
                    {msg.sender === "user" ? (
                      <User className="w-4 h-4 text-primary" />
                    ) : (
                      <Bot className="w-4 h-4 text-secondary" />
                    )}
                  </div>

                  <div className={`flex-1 ${msg.sender === "user" ? "text-right" : ""}`}>
                    <div
                      className={`inline-block p-3 rounded-lg ${
                        msg.sender === "user"
                          ? "bg-primary/10 text-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                    </div>

                    {msg.category && (
                      <div className="mt-2 flex gap-2 flex-wrap">
                        <Badge variant="secondary" className="text-xs">
                          {msg.category}
                        </Badge>
                        {msg.tags?.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {msg.sources && msg.sources.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Sources: {msg.sources.join(", ")}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-secondary" />
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-border/50">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about smart cities..."
              className="flex-1"
            />
            <Button onClick={() => handleSend()} size="icon">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
