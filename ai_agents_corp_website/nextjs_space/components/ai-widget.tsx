"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AIWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView?.({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.();
    if (!input?.trim?.() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...(prev ?? []), userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...(messages ?? []), userMessage],
        }),
      });

      if (!response?.ok) {
        throw new Error('Failed to get response');
      }

      const reader = response?.body?.getReader?.();
      const decoder = new TextDecoder();
      let assistantMessage = '';
      let partialRead = '';

      setMessages((prev) => [...(prev ?? []), { role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader?.read?.() ?? { done: true, value: undefined };
        if (done) break;

        partialRead += decoder?.decode?.(value, { stream: true }) ?? '';
        let lines = partialRead?.split?.('\n') ?? [];
        partialRead = lines?.pop?.() ?? '';

        for (const line of lines) {
          if (line?.startsWith?.('data: ')) {
            const data = line?.slice?.(6);
            if (data === '[DONE]') {
              break;
            }
            try {
              const parsed = JSON.parse(data);
              const content = parsed?.choices?.[0]?.delta?.content ?? '';
              if (content) {
                assistantMessage += content;
                setMessages((prev) => {
                  const newMessages = [...(prev ?? [])];
                  const lastIndex = (newMessages?.length ?? 1) - 1;
                  if (newMessages?.[lastIndex]) {
                    newMessages[lastIndex] = {
                      role: 'assistant',
                      content: assistantMessage,
                    };
                  }
                  return newMessages;
                });
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...(prev?.slice?.(0, -1) ?? []),
        {
          role: 'assistant',
          content: 'Извините, произошла ошибка. Пожалуйста, попробуйте еще раз.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 shadow-lg flex items-center justify-center card-glow"
        style={{ display: isOpen ? 'none' : 'flex' }}
      >
        <Sparkles className="w-8 h-8 text-white" />
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-full max-w-md h-[600px] bg-card border border-border rounded-lg shadow-2xl flex flex-col card-glow"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-cyan-500/10 to-purple-600/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-cyan-400" />
                <div>
                  <h3 className="font-bold text-foreground">AI Ассистент</h3>
                  <p className="text-xs text-muted-foreground">Здесь, чтобы помочь</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {(messages?.length ?? 0) === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
                  <p className="text-sm">
                    Привет! Я — AI-ассистент ProtonAI.
                    <br />
                    Задайте мне вопрос о наших услугах!
                  </p>
                </div>
              )}
              {messages?.map?.((message, index) => (
                <div
                  key={index}
                  className={`flex ${message?.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message?.role === 'user'
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message?.content ?? ''}</p>
                  </div>
                </div>
              )) ?? []}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.1s' }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.2s' }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input ?? ''}
                  onChange={(e) => setInput(e?.target?.value ?? '')}
                  placeholder="Задайте вопрос..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-2 rounded-md bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <Button
                  type="submit"
                  disabled={isLoading || !input?.trim?.()}
                  className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}