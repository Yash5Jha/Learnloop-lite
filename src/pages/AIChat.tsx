import React, { useState, useEffect, useRef } from 'react';
import { api } from '../services/api';

interface Message {
    type: 'user' | 'ai';
    text: string;
}

const AIChat: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [isStreaming, setIsStreaming] = useState<boolean>(false);
    const messagesEndRef = useRef<null | HTMLDivElement>(null);
    const inputRef = useRef<null | HTMLInputElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isStreaming) return;

        const userMessage: Message = { type: 'user', text: prompt };
        setMessages(prev => [...prev, userMessage, { type: 'ai', text: '' }]);
        setIsStreaming(true);
        
        const eventSource = new EventSource(`${api.defaults.baseURL}/ai/chat-stream?query=${encodeURIComponent(prompt)}`);

        eventSource.onmessage = (event) => {
            if (event.data) {
                setMessages((prevMessages) => {
                    const newMessages = [...prevMessages];
                    const lastMessage = newMessages[newMessages.length - 1];
                    
                    if (lastMessage && lastMessage.type === 'ai') {
                        lastMessage.text += event.data;
                    }
                    
                    return newMessages;
                });
            }
        };

        eventSource.onerror = () => {
            eventSource.close();
            setIsStreaming(false);
        };
        
        setPrompt('');
    };

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] max-w-2xl mx-auto p-4 border-t md:border-none md:rounded-lg bg-white md:shadow-lg">
            <h1 className="text-2xl font-bold mb-4 text-center">AI Assistant</h1>
            <div className="flex-1 overflow-y-auto mb-4 p-2 bg-base-200 rounded">
                {messages.length === 0 && (
                    <div className="text-center text-gray-500 h-full flex items-center justify-center">
                        <p>Ask me anything about your courses!</p>
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div key={index} className={`chat ${msg.type === 'user' ? 'chat-end' : 'chat-start'}`}>
                        <div className={`chat-bubble ${msg.type === 'user' ? 'chat-bubble-primary' : ''}`}>
                            {msg.text}
                            {isStreaming && msg.type === 'ai' && index === messages.length - 1 && (
                                <span className="loading loading-dots loading-xs ml-2"></span>
                            )}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
                {/* --- THIS IS THE CORRECTED LINE --- */}
                <input ref={inputRef} type="text" value={prompt} onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask a question..." className="input input-bordered flex-1" disabled={isStreaming} />
                <button type="submit" className="btn btn-primary" disabled={isStreaming}>Send</button>
            </form>
        </div>
    );
};

export default AIChat;