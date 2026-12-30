import React, { useState, useMemo } from 'react';
import { LogOut, Send } from 'lucide-react';
import type { ChatContact, ChatContactFilter, ChatMessage, ChatProduct } from '../types';
import {
  CHAT_PRODUCTS,
  CHAT_STAFF_AVATAR,
  INITIAL_CHAT_CONTACTS,
  INITIAL_CHAT_MESSAGES,
  filterChatContacts,
  filterChatProducts,
  summarizeChat,
} from '../data/messageChatData';
import { MessageChatSummaryStrip } from './MessageChatSummaryStrip';
import { MessageContactList } from './MessageContactList';
import { MessageProductPanel } from './MessageProductPanel';
import { MessageProfilePanel } from './MessageProfilePanel';

interface MessageChatProps {
  onNotice: (msg: string) => void;
}

// 发送时间取当前时刻（HH:MM），不再写死
const currentClockTime = (): string => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

export const MessageChat: React.FC<MessageChatProps> = ({ onNotice }) => {
  const [contacts, setContacts] = useState<ChatContact[]>(INITIAL_CHAT_CONTACTS);
  const [selectedContactId, setSelectedContactId] = useState<string>(INITIAL_CHAT_CONTACTS[0].id);
  const [rightPanelTab, setRightPanelTab] = useState<'profile' | 'products'>('profile');
  const [searchContact, setSearchContact] = useState('');
  const [contactFilter, setContactFilter] = useState<ChatContactFilter>('all');
  const [searchProduct, setSearchProduct] = useState('');
  const [inputText, setInputText] = useState('');
  const [messagesMap, setMessagesMap] =
    useState<Record<string, ChatMessage[]>>(INITIAL_CHAT_MESSAGES);

  const currentContact = useMemo(
    () => contacts.find((c) => c.id === selectedContactId) || contacts[0],
    [contacts, selectedContactId],
  );

  const currentMessages = useMemo(
    () => messagesMap[currentContact.id] || [],
    [messagesMap, currentContact.id],
  );

  const filteredContacts = useMemo(
    () => filterChatContacts(contacts, searchContact, contactFilter),
    [contacts, searchContact, contactFilter],
  );

  const filteredProducts = useMemo(
    () => filterChatProducts(CHAT_PRODUCTS, searchProduct),
    [searchProduct],
  );

  const summary = useMemo(
    () => summarizeChat(contacts, filteredContacts),
    [contacts, filteredContacts],
  );

  // 切换会话即视为已读：清掉该联系人未读数，汇总条随之联动
  const handleSelectContact = (contact: ChatContact) => {
    setSelectedContactId(contact.id);
    setContacts((prev) =>
      prev.map((c) => (c.id === contact.id ? { ...c, unreadCount: 0 } : c)),
    );
    onNotice(`已切换至与长者【${contact.name}】的会话`);
  };

  // 发送后回写会话列表的最后一条消息与时间
  const appendMessage = (message: ChatMessage, lastMessage: string) => {
    setMessagesMap((prev) => ({
      ...prev,
      [currentContact.id]: [...(prev[currentContact.id] || []), message],
    }));
    setContacts((prev) =>
      prev.map((c) =>
        c.id === currentContact.id ? { ...c, lastMessage, time: message.time } : c,
      ),
    );
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const text = inputText.trim();
    if (!text) return;
    appendMessage(
      { id: `m-${Date.now()}`, sender: 'staff', time: currentClockTime(), text },
      text,
    );
    setInputText('');
    onNotice(`已发送回复给【${currentContact.name}】`);
  };

  const handleSendProduct = (prod: ChatProduct) => {
    appendMessage(
      {
        id: `m-${Date.now()}`,
        sender: 'staff',
        time: currentClockTime(),
        productCard: { title: prod.title, price: prod.price, image: prod.image },
      },
      `[商品] ${prod.title}`,
    );
    onNotice(`已向【${currentContact.name}】推荐商品《${prod.title}》`);
  };

  const handleEndSession = () => {
    onNotice(`已结束与【${currentContact.name} (${currentContact.nickname})】的会话服务`);
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto text-xs">
      <MessageChatSummaryStrip summary={summary} />
      <div className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col h-[780px]">
        <div className="px-6 py-3.5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-4 bg-[#10b981] rounded-full"></span>
            <h1 className="text-sm font-semibold text-gray-800">会话</h1>
          </div>

          <div className="font-semibold text-gray-800 text-sm">{currentContact.nickname}</div>

          <div className="flex items-center space-x-6">
            <button
              type="button"
              onClick={handleEndSession}
              className="flex items-center space-x-1 text-[#10b981] hover:text-[#059669] font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span>结束会话</span>
            </button>

            <div className="flex items-center space-x-6 border-l border-gray-100 pl-6">
              <button
                type="button"
                onClick={() => setRightPanelTab('profile')}
                className={`pb-1 font-medium transition-colors relative ${
                  rightPanelTab === 'profile'
                    ? 'text-[#10b981]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                客户资料
                {rightPanelTab === 'profile' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#10b981] rounded-full"></span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setRightPanelTab('products')}
                className={`pb-1 font-medium transition-colors relative ${
                  rightPanelTab === 'products'
                    ? 'text-[#10b981]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                商品列表
                {rightPanelTab === 'products' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#10b981] rounded-full"></span>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <MessageContactList
            contacts={filteredContacts}
            currentContactId={currentContact.id}
            searchKeyword={searchContact}
            contactFilter={contactFilter}
            onSearchChange={setSearchContact}
            onFilterChange={setContactFilter}
            onSelect={handleSelectContact}
          />

          <div className="flex-1 flex flex-col bg-[#fafbfc]">
            <div className="flex-1 p-6 overflow-y-auto space-y-5">
              {currentMessages.length > 0 && (
                <div className="text-center">
                  <span className="inline-block px-3 py-0.5 bg-gray-200/60 rounded-full text-[10px] text-gray-500 font-mono">
                    {currentMessages[0].time}
                  </span>
                </div>
              )}
              {currentMessages.length === 0 && (
                <div className="text-center text-[11px] text-gray-400 py-6">暂无会话记录</div>
              )}

              {currentMessages.map((msg) => {
                if (msg.sender === 'user') {
                  return (
                    <div key={msg.id} className="flex items-start justify-end space-x-3">
                      <div className="max-w-md bg-[#10b981] text-white px-4 py-2.5 rounded-2xl rounded-tr-sm text-xs leading-relaxed shadow-sm">
                        {msg.text}
                      </div>
                      <img
                        src={currentContact.avatar}
                        alt={currentContact.name}
                        className="w-8 h-8 rounded-full object-cover border border-gray-100 flex-shrink-0"
                      />
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex items-start space-x-3">
                    <img
                      src={CHAT_STAFF_AVATAR}
                      alt="Doctor"
                      className="w-8 h-8 rounded-full object-cover border border-gray-100 flex-shrink-0"
                    />
                    <div className="space-y-1 max-w-md">
                      {msg.text && (
                        <div className="bg-white border border-gray-100 text-gray-800 px-4 py-2.5 rounded-2xl rounded-tl-sm text-xs leading-relaxed shadow-sm">
                          {msg.text}
                        </div>
                      )}
                      {msg.productCard && (
                        <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm flex items-center space-x-3 max-w-sm">
                          <img
                            src={msg.productCard.image}
                            alt={msg.productCard.title}
                            className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-800 truncate">
                              {msg.productCard.title}
                            </p>
                            <p className="text-emerald-600 font-bold mt-1 font-mono">
                              ¥{msg.productCard.price}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="请输入"
                  className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:border-[#10b981] focus:bg-white placeholder-gray-400"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="px-5 py-2.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-lg font-medium transition-colors disabled:opacity-40 flex items-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>发送</span>
                </button>
              </div>
            </form>
          </div>

          <div className="w-80 border-l border-gray-100 bg-white flex flex-col">
            {rightPanelTab === 'profile' ? (
              <MessageProfilePanel contact={currentContact} onNotice={onNotice} />
            ) : (
              <MessageProductPanel
                products={filteredProducts}
                searchKeyword={searchProduct}
                onSearchChange={setSearchProduct}
                onSend={handleSendProduct}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
