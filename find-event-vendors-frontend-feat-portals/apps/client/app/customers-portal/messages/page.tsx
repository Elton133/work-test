"use client";

import { useState } from "react";
import { Card } from "../../../lib/components/ui/card";
import { Search, Send, Paperclip, ArrowLeft } from "lucide-react";

const conversations = [
  {
    id: 1,
    name: "Bella Cakes",
    initials: "BC",
    lastMessage: "Hello Sarah! Yes, we'd love to cater your wedding.",
    time: "5m",
    isActive: true,
    color: "#600fd7",
    unreadCount: 0,
  },
  {
    id: 2,
    name: "Elite Catering Co.",
    initials: "EC",
    lastMessage: "The venue is available for your selected date",
    time: "30m",
    isActive: false,
    color: "#2b7fff",
    unreadCount: 2,
  },
  {
    id: 3,
    name: "Moments Studios",
    initials: "MS",
    lastMessage: "I would love to discuss your event photography needs",
    time: "6h",
    isActive: false,
    color: "#ad46ff",
    unreadCount: 0,
  },
  {
    id: 4,
    name: "Bloom & Petal",
    initials: "BP",
    lastMessage: "We can create a custom floral arrangement for...",
    time: "Yesterday",
    isActive: false,
    color: "#547703",
    unreadCount: 0,
  },
];

const messages = [
  {
    id: 1,
    sender: "You",
    text: "Hi! I'm interested in your catering services for my wedding in December. Do you have availability?",
    time: "10:25 AM",
    isCustomer: true,
  },
  {
    id: 2,
    sender: "Bella Cakes",
    text: "Hello Sarah! Yes, we'd love to cater your wedding. What date in December are you looking at?",
    time: "10:25 AM",
    isCustomer: false,
  },
];

export default function CustomerMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);
  const [messageText, setMessageText] = useState("");

  const currentConversation = conversations.find(
    (c) => c.id === selectedConversation
  );

  return (
    <div className="flex-1 bg-white min-h-screen">
      <div className="flex flex-col lg:flex-row gap-0 h-[calc(100vh-140px)] lg:h-[545px] rounded-[12px] border border-[#d9d9d9]">
        {/* Conversations List */}
        <div
          className={`w-full lg:w-[542px] border-b lg:border-b-0 lg:border-r border-[#d9d9d9] flex flex-col ${
            selectedConversation ? "hidden lg:flex" : "flex"
          }`}
        >
          {/* Search */}
          <div className="p-4 border-b border-[#d9d9d9]">
            <div className="flex items-center gap-2 px-5 py-3 border border-[#d9d9d9] rounded-[12px]">
              <Search className="w-[20px] h-[20px] lg:w-[23px] lg:h-[23px] text-[#9d9d9d]" />
              <input
                type="text"
                placeholder="Search messages..."
                className="flex-1 text-[12px] lg:text-[14px] text-[#9d9d9d] outline-none"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.id)}
                className={`p-4 border-b border-[#d9d9d9] cursor-pointer hover:bg-gray-50 ${
                  selectedConversation === conversation.id
                    ? "bg-[#f8f2ff]"
                    : "bg-white"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-[36px] h-[36px] rounded-full flex items-center justify-center text-white text-[18px] lg:text-[20px] font-semibold shrink-0"
                    style={{ backgroundColor: conversation.color }}
                  >
                    {conversation.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-[16px] lg:text-[18px] font-medium text-black">
                        {conversation.name}
                      </h3>
                      <span className="text-[10px] text-[#0c0c0c] shrink-0 ml-2">
                        {conversation.time}
                      </span>
                    </div>
                    <p className="text-[12px] lg:text-[14px] text-black truncate">
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unreadCount > 0 && (
                    <div className="w-[14px] h-[14px] bg-red-500 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-[10px] text-white font-bold">
                        {conversation.unreadCount}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div
          className={`flex-1 flex flex-col ${
            selectedConversation ? "flex" : "hidden lg:flex"
          }`}
        >
          {/* Chat Header */}
          <div className="p-4 border-b border-[#d9d9d9]">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedConversation(null)}
                className="lg:hidden text-black"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div
                className="w-[36px] h-[36px] rounded-full flex items-center justify-center text-white text-[18px] lg:text-[20px] font-semibold shrink-0"
                style={{
                  backgroundColor: currentConversation?.color || "#600fd7",
                }}
              >
                {currentConversation?.initials || "BC"}
              </div>
              <div className="flex-1">
                <h3 className="text-[16px] lg:text-[18px] font-medium text-black">
                  {currentConversation?.name || "Bella Cakes"}
                </h3>
                <p className="text-[10px] text-[#1e1e1e]">
                  {currentConversation?.isActive ? "Active now" : "Offline"}
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 lg:gap-5 ${
                  message.isCustomer ? "justify-end" : "justify-start"
                }`}
              >
                {!message.isCustomer && (
                  <div
                    className="w-[27px] h-[27px] rounded-full flex items-center justify-center text-white text-[14px] lg:text-[16px] font-medium shrink-0"
                    style={{
                      backgroundColor: currentConversation?.color || "#600fd7",
                    }}
                  >
                    {currentConversation?.initials || "BC"}
                  </div>
                )}
                <div
                  className={`max-w-[70%] lg:max-w-[288px] ${
                    message.isCustomer ? "order-first" : ""
                  }`}
                >
                  <div
                    className={`rounded-[12px] p-3 lg:p-4 ${
                      message.isCustomer
                        ? "bg-[#f8f2ff]"
                        : "bg-[#f2f2f2]"
                    }`}
                  >
                    <p className="text-[12px] lg:text-[14px] text-black whitespace-pre-wrap">
                      {message.text}
                    </p>
                  </div>
                  <p className="text-[9px] lg:text-[10px] text-black mt-1">
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-[#d9d9d9] flex items-center gap-2">
            <button className="p-2 rounded-[8px] hover:bg-gray-100">
              <Paperclip className="w-[18px] h-[18px] lg:w-[22px] lg:h-[22px]" />
            </button>
            <input
              type="text"
              placeholder="Type your message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="flex-1 px-[13px] py-[8px] lg:px-[18px] lg:py-[10px] border border-[#d9d9d9] rounded-[12px] text-[12px] lg:text-[14px] outline-none"
            />
            <button
              disabled={!messageText.trim()}
              className="bg-[#050a30] p-2 rounded-[8px] hover:opacity-75 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

