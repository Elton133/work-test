"use client";

import { useState } from "react";
import { Card } from "../../../lib/components/ui/card";
import { Search, Send, Paperclip } from "lucide-react";

const conversations = [
  {
    id: 1,
    name: "Sarah Johnson",
    initials: "SJ",
    lastMessage: "Hi, I'm interested in your catering for my wedding..",
    time: "5m",
    isActive: true,
    color: "#da8814",
  },
  {
    id: 2,
    name: "Kwame Asante",
    initials: "KA",
    lastMessage: "Do you deliver to Kasoa?",
    time: "2h",
    isActive: false,
    color: "#8a38f5",
  },
  {
    id: 3,
    name: "Michael Osei",
    initials: "MO",
    lastMessage: "What are your rates for a corporate event?",
    time: "1d",
    isActive: false,
    color: "#547703",
  },
  {
    id: 4,
    name: "Grace Mensah",
    initials: "GM",
    lastMessage: "Thank you for the amazing cakes!",
    time: "2d",
    isActive: false,
    color: "#1e1e1e",
  },
];

const messages = [
  {
    id: 1,
    sender: "Sarah Johnson",
    text: "Hi! I'm interested in your catering services for my wedding in December. \nDo you have availability?",
    time: "10:25 AM",
    isVendor: false,
  },
  {
    id: 2,
    sender: "You",
    text: "Hello Sarah! Yes, we'd love to cater your wedding. What date in December are you looking at?",
    time: "10:30 AM",
    isVendor: true,
  },
];

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [messageText, setMessageText] = useState("");

  const currentConversation = conversations.find(
    (c) => c.id === selectedConversation
  );

  return (
    <div className="flex-1 p-4 lg:p-8 bg-white min-h-screen">
      <div className="flex flex-col lg:flex-row gap-0 h-[calc(100vh-120px)] lg:h-[535px] rounded-[12px] border border-[#d9d9d9]">
        {/* Conversations List */}
        <div className={`w-full lg:w-[542px] border-b lg:border-b-0 lg:border-r border-[#d9d9d9] flex flex-col ${selectedConversation ? 'hidden lg:flex' : 'flex'}`}>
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
                    className="w-[36px] h-[36px] rounded-full flex items-center justify-center text-white text-[18px] lg:text-[20px] font-semibold"
                    style={{ backgroundColor: conversation.color }}
                  >
                    {conversation.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-[16px] lg:text-[18px] font-medium text-black">
                        {conversation.name}
                      </h3>
                      <span className="text-[10px] text-[#0c0c0c]">
                        {conversation.time}
                      </span>
                    </div>
                    <p className="text-[12px] lg:text-[14px] text-black truncate">
                      {conversation.lastMessage}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 flex flex-col ${selectedConversation ? 'flex' : 'hidden lg:flex'}`}>
          {/* Chat Header */}
          <div className="p-4 border-b border-[#d9d9d9]">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedConversation(null)}
                className="lg:hidden text-black"
              >
                ←
              </button>
              <div
                className="w-[36px] h-[36px] rounded-full flex items-center justify-center text-white text-[18px] lg:text-[20px] font-semibold"
                style={{
                  backgroundColor: currentConversation?.color || "#da8814",
                }}
              >
                {currentConversation?.initials || "SJ"}
              </div>
              <div>
                <h3 className="text-[16px] lg:text-[18px] font-medium text-black">
                  {currentConversation?.name || "Sarah Johnson"}
                </h3>
                <p className="text-[10px] text-[#1e1e1e]">Active now</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 lg:gap-5 ${
                  message.isVendor ? "justify-end" : "justify-start"
                }`}
              >
                {!message.isVendor && (
                  <div
                    className="w-[27px] h-[27px] rounded-full flex items-center justify-center text-white text-[14px] lg:text-[16px] font-medium"
                    style={{
                      backgroundColor: currentConversation?.color || "#da8814",
                    }}
                  >
                    {currentConversation?.initials || "SJ"}
                  </div>
                )}
                <div
                  className={`max-w-[70%] lg:max-w-[288px] ${
                    message.isVendor ? "order-first" : ""
                  }`}
                >
                  <div
                    className={`rounded-[12px] p-3 lg:p-4 ${
                      message.isVendor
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
              className="flex-1 px-[13px] lg:px-[18px] py-[8px] lg:py-[10px] border border-[#d9d9d9] rounded-[12px] text-[12px] lg:text-[14px] outline-none"
            />
            <button className="bg-[#050a30] opacity-50 p-2 rounded-[8px] hover:opacity-75">
              <Send className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

