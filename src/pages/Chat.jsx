import React, { useState, useRef, useEffect } from 'react'
import dayjs from 'dayjs'
import { getChats, getMessages, sendMessage } from '../services/chatService'

function ChatList({ chats, onSelect, selectedId }) {
  return (
    <div className="chat-list">
      {chats.map(c => (
        <div key={c.id} className={"chat-list-item " + (c.id === selectedId ? 'active' : '')} onClick={() => onSelect(c.id)}>
          <div className="chat-name">{c.name}</div>
          <div className="chat-last">{c.last}</div>
        </div>
      ))}
    </div>
  )
}

export default function ChatPage() {
  const [selected, setSelected] = useState(null)
  const [chats, setChats] = useState([])
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const endRef = useRef(null)
  const convoRef = useRef(null)

  useEffect(() => {
    getChats().then(list => {
      setChats(list)
      // set selected to first chat only if not already selected
      setSelected(prev => prev ?? (list[0]?.id ?? null))
    })
  }, [])

  useEffect(() => {
    if (selected == null) return
    getMessages(selected).then(list => setMessages(list))
  }, [selected])

  useEffect(() => {
    // auto-scroll when messages change — scroll the conversation container directly
    const el = convoRef.current
    if (el) {
      try {
        el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
      } catch (e) {
        // fallback
        el.scrollTop = el.scrollHeight
      }
    } else {
      endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, selected])

  async function send() {
    if (!input.trim() || selected == null) return
    const msg = { from: 'supervisor', text: input.trim(), ts: Date.now() }
    await sendMessage(selected, msg)
    const updated = await getMessages(selected)
    setMessages(updated)
    setInput('')
  }

  return (
    <div className="page chat-page">
      <h2>Chat</h2>
      <div className="chat-shell">
        <div className="left-pane">
          <ChatList chats={chats} onSelect={setSelected} selectedId={selected} />
        </div>

        <div className="right-pane">
          <div className="conversation" ref={convoRef}>
            {messages.map((m, i) => (
              <div key={i} className={"message " + (m.from === 'supervisor' ? 'out' : 'in')}>
                <div className="message-text">{m.text}</div>
                <div className="message-ts">{dayjs(m.ts).format('HH:mm')}</div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="message-input">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." onKeyDown={e => e.key === 'Enter' && send()} />
            <button onClick={send}>Send</button>
          </div>
        </div>
      </div>
    </div>
  )
}
