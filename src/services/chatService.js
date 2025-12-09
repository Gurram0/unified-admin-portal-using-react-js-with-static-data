// Simple in-memory chat service for the demo app
const sampleChats = [
  { id: 1, name: 'Agent 11', last: 'On my way' },
  { id: 2, name: 'Agent 23', last: 'Need assistance' },
  { id: 3, name: 'Agent 7', last: 'Issue resolved' }
]

const initialMessages = {
  1: [
    { from: 'agent', text: 'Heading to Site B', ts: Date.now() - 1000 * 60 * 20 },
    { from: 'supervisor', text: 'Copy that, be safe', ts: Date.now() - 1000 * 60 * 18 }
  ],
  2: [
    { from: 'agent', text: 'Stuck in traffic', ts: Date.now() - 1000 * 60 * 60 }
  ],
  3: [
    { from: 'agent', text: 'False alarm', ts: Date.now() - 1000 * 60 * 120 }
  ]
}

let messages = { ...initialMessages }

export function getChats() {
  return Promise.resolve(sampleChats)
}

export function getMessages(chatId) {
  return Promise.resolve(messages[chatId] || [])
}

export function sendMessage(chatId, msg) {
  messages = { ...messages, [chatId]: [...(messages[chatId] || []), msg] }
  return Promise.resolve(msg)
}

export function resetMessages() {
  messages = { ...initialMessages }
}
