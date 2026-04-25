"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, User, Bot, Loader2 } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import Markdown from "react-markdown";

type Message = {
  role: "user" | "model";
  content: string;
};

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hi! I'm your TryNeo Health Guide. Whether it's about hairfall, glowing skin, or better digestion, I can help. Would you like a product recommendation or a link to our holistic video courses?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Gemini API Key is missing. Please configure it in your environment.");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const formattedHistory = messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
      }));

      formattedHistory.push({
        role: "user",
        parts: [{ text: userMessage }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: formattedHistory,
        config: {
          systemInstruction: `You are the official Virtual Health Assistant for TryNeo. 
TryNeo provides Ayurveda, Herbal, and Naturopathy-based solutions. 
Whenever someone asks about health issues (like hairfall, digestion, anxiety, skin issues), you should:
1. Provide a brief, holistic Ayurvedic/Naturopathic tip.
2. Strongly recommend the relevant TryNeo product (e.g., 'Neo Hair Regrowth Kit', 'Better Skin Solution', 'Healthy Gut Tea').
3. Recommend our Video Courses (e.g., 'TryNeo Masterclass: Reverse Hairfall', 'Holistic Glowing Skin Course').
4. Provide actionable links/buttons formatted in markdown. Use markdown heavily for readability.
Keep your responses very concise, warm, friendly, and structured.`,
          temperature: 0.7,
        },
      });

      const modelReply = response.text || "I'm having trouble connecting to my Ayurvedic knowledge base right now. Please try again.";
      setMessages((prev) => [...prev, { role: "model", content: modelReply }]);

    } catch (error) {
      console.error("Chat Error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "model", content: "Oops, something went wrong. Please check your API key configuration or try again shortly." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-[100] bg-green-700 text-white p-4 rounded-full shadow-[0_10px_20px_rgba(21,128,61,0.3)] hover:bg-green-800 transition-colors flex items-center justify-center group"
          >
            <MessageCircle className="w-7 h-7" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-medium group-hover:ml-2">
              Chat with Health Expert
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-[100] w-[90vw] sm:w-[400px] h-[600px] max-h-[85vh] bg-white rounded-3xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden"
          >
            <div className="bg-green-700 text-white p-4 flex justify-between items-center shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-green-50" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">TryNeo Guide</h3>
                  <p className="text-green-200 text-xs flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-gray-200" : "bg-green-100"}`}>
                    {msg.role === "user" ? <User className="w-5 h-5 text-gray-600" /> : <Bot className="w-5 h-5 text-green-700" />}
                  </div>
                  <div
                    className={`px-4 py-3 rounded-2xl max-w-[75%] ${
                      msg.role === "user"
                        ? "bg-green-700 text-white rounded-tr-sm"
                        : "bg-white border border-gray-100 shadow-sm text-gray-800 rounded-tl-sm prose prose-sm prose-green"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                    ) : (
                      <div className="markdown-body text-sm font-sans [&>p]:mb-2 [&>ul]:list-disc [&>ul]:pl-4 [&>a]:text-green-600 [&>a]:underline">
                         <Markdown>{msg.content}</Markdown>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 flex-row">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 text-green-700" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-white border border-gray-100 shadow-sm rounded-tl-sm flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-300 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-green-300 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                    <span className="w-2 h-2 bg-green-300 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-gray-100">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about your health..."
                  className="w-full bg-gray-100 text-gray-800 px-4 py-3 pr-12 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all font-medium text-sm border border-transparent"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 bg-green-700 hover:bg-green-800 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
