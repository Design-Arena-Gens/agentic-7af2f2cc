'use client'

import { useState, useRef, useEffect } from 'react'
import styles from './page.module.css'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! 👋 Welcome to our Video Editing Service!\n\nI can help you with:\n• Pricing & Packages 💰\n• Services & Features 🎬\n• Turnaround Time ⏱️\n• Portfolio Examples 📹\n• Place an Order 📝\n\nWhat would you like to know?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase()

    if (msg.includes('price') || msg.includes('cost') || msg.includes('pricing') || msg.includes('package')) {
      return `💰 **Our Pricing Packages:**\n\n✨ **Basic Package - $99**\n• Up to 5 minutes of footage\n• Color correction\n• Basic transitions\n• Background music\n• 3-day delivery\n\n🎬 **Professional Package - $249**\n• Up to 15 minutes of footage\n• Advanced color grading\n• Custom transitions & effects\n• Sound design & mixing\n• Motion graphics\n• 5-day delivery\n\n🚀 **Premium Package - $499**\n• Up to 30 minutes of footage\n• Cinema-grade color grading\n• Advanced VFX & animations\n• Professional audio mastering\n• Custom graphics & titles\n• 2 rounds of revisions\n• 7-day delivery\n\nNeed a custom quote? Just let me know your project details!`
    }

    if (msg.includes('service') || msg.includes('what do you') || msg.includes('features')) {
      return `🎬 **Our Video Editing Services:**\n\n📹 Corporate Videos\n🎥 YouTube Content\n📱 Social Media Videos (TikTok, Instagram Reels)\n🎞️ Wedding & Events\n🎓 Educational Content\n🎮 Gaming Montages\n📺 Commercials & Ads\n🎪 Promotional Videos\n\n**Features We Offer:**\n✅ Color Correction & Grading\n✅ Audio Enhancement\n✅ Subtitles & Captions\n✅ Motion Graphics\n✅ Visual Effects\n✅ Green Screen Editing\n✅ Multi-cam Editing\n✅ Speed Ramping\n\nWhat type of video are you working on?`
    }

    if (msg.includes('time') || msg.includes('turnaround') || msg.includes('how long') || msg.includes('delivery')) {
      return `⏱️ **Turnaround Times:**\n\n⚡ **Express (24-48 hours)** - +50% fee\n🚀 **Standard:**\n• Basic Package: 3 days\n• Professional: 5 days\n• Premium: 7 days\n\n📅 **Rush Projects:** We can accommodate urgent requests! Just let us know your deadline.\n\n✨ **Revisions:** Included in all packages\n• Basic: 1 revision\n• Professional: 2 revisions\n• Premium: 3 revisions\n\nNeed it faster? Ask about our Express service!`
    }

    if (msg.includes('portfolio') || msg.includes('example') || msg.includes('work') || msg.includes('sample')) {
      return `📹 **Our Portfolio:**\n\nCheck out our recent work:\n\n🎬 Corporate Explainer Videos\n• Tech startup product demos\n• Training & onboarding videos\n\n📱 Social Media Content\n• Viral Instagram Reels (5M+ views)\n• TikTok ads for major brands\n\n🎥 YouTube Creators\n• Beauty & lifestyle vlogs\n• Tech reviews & unboxings\n• Gaming montages\n\n💍 Special Events\n• Cinematic wedding films\n• Birthday & celebration videos\n\n🔗 **View Full Portfolio:** videoedits.pro/portfolio\n\nWant to see examples for your specific project type?`
    }

    if (msg.includes('order') || msg.includes('hire') || msg.includes('book') || msg.includes('start') || msg.includes('get started')) {
      return `📝 **Let's Get Started!**\n\nTo place an order, I'll need:\n\n1️⃣ **Project Type:**\n   (YouTube, Social Media, Corporate, Event, etc.)\n\n2️⃣ **Footage Length:**\n   (How much raw footage do you have?)\n\n3️⃣ **Desired Final Length:**\n   (How long should the edited video be?)\n\n4️⃣ **Package:**\n   (Basic, Professional, or Premium)\n\n5️⃣ **Special Requirements:**\n   (Music preferences, style references, etc.)\n\n6️⃣ **Deadline:**\n   (When do you need it?)\n\n📧 **Contact Options:**\n• Email: orders@videoedits.pro\n• WhatsApp: +1 (555) 123-4567\n• Website: videoedits.pro/order\n\nJust reply with your project details and I'll help you get started!`
    }

    if (msg.includes('contact') || msg.includes('email') || msg.includes('phone') || msg.includes('reach')) {
      return `📞 **Get in Touch:**\n\n💬 WhatsApp: +1 (555) 123-4567\n📧 Email: hello@videoedits.pro\n🌐 Website: videoedits.pro\n📱 Instagram: @videoedits.pro\n\n⏰ **Business Hours:**\nMon-Fri: 9 AM - 6 PM EST\nSat: 10 AM - 4 PM EST\nSun: Closed\n\n💬 This chat is monitored 24/7 for urgent requests!\n\nHow can I help you today?`
    }

    if (msg.includes('payment') || msg.includes('pay') || msg.includes('method')) {
      return `💳 **Payment Methods:**\n\n✅ Credit/Debit Cards (Visa, Mastercard, Amex)\n✅ PayPal\n✅ Bank Transfer\n✅ Crypto (BTC, ETH, USDT)\n✅ Stripe\n\n**Payment Terms:**\n• 50% deposit to start\n• 50% upon completion\n• Money-back guarantee if not satisfied\n\n🔒 All payments are secure and encrypted.\n\nReady to get started?`
    }

    if (msg.includes('revision') || msg.includes('change') || msg.includes('edit')) {
      return `🔄 **Revisions Policy:**\n\n✨ **Included Revisions:**\n• Basic: 1 free revision\n• Professional: 2 free revisions\n• Premium: 3 free revisions\n\n📝 **What's Covered:**\n✅ Timing adjustments\n✅ Color tweaks\n✅ Text/title changes\n✅ Music replacements\n✅ Minor cuts/additions\n\n⚠️ **Additional Revisions:**\n$50 per major revision round\n\n⏱️ **Revision Turnaround:**\n24-48 hours for minor changes\n\nWe want you to love your final video!`
    }

    if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
      return `Hey there! 👋 Great to hear from you!\n\nHow can I help you with your video editing needs today?\n\nFeel free to ask about:\n• Pricing 💰\n• Services 🎬\n• Turnaround times ⏱️\n• Portfolio 📹\n• Placing an order 📝`
    }

    if (msg.includes('thank') || msg.includes('thanks')) {
      return `You're very welcome! 😊\n\nIs there anything else you'd like to know about our video editing services?\n\nI'm here to help! 💪`
    }

    // Default response
    return `I'd be happy to help! 😊\n\nI can assist you with:\n\n💰 **Pricing** - Get quotes for your project\n🎬 **Services** - Learn what we offer\n⏱️ **Turnaround Time** - Delivery schedules\n📹 **Portfolio** - See our work\n📝 **Orders** - Start your project\n📞 **Contact** - Get in touch with us\n\nWhat would you like to know more about?`
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatMessageText = (text: string) => {
    return text.split('\n').map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ))
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.logo}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect width="40" height="40" rx="20" fill="#25D366"/>
                <path d="M20 10C14.48 10 10 14.48 10 20C10 21.82 10.49 23.53 11.35 25L10.08 29.92L15.2 28.68C16.61 29.44 18.25 29.88 20 29.88C25.52 29.88 30 25.4 30 19.88C30 14.36 25.52 10 20 10ZM25.36 24.5C25.13 25.2 23.93 25.78 23.34 25.88C22.86 25.96 22.26 25.99 21.6 25.78C21.17 25.64 20.62 25.46 19.94 25.16C17.14 23.95 15.3 21.16 15.16 20.98C15.02 20.8 14 19.5 14 18.16C14 16.82 14.7 16.16 14.96 15.88C15.22 15.6 15.54 15.52 15.76 15.52C15.86 15.52 15.96 15.52 16.04 15.52C16.3 15.52 16.44 15.54 16.62 15.98C16.88 16.58 17.5 17.92 17.58 18.08C17.66 18.24 17.7 18.42 17.6 18.6C17.5 18.78 17.46 18.9 17.32 19.06C17.18 19.22 17.02 19.42 16.9 19.54C16.76 19.68 16.62 19.84 16.78 20.1C16.94 20.36 17.5 21.28 18.32 22C19.38 22.94 20.26 23.24 20.52 23.36C20.78 23.48 20.96 23.46 21.12 23.28C21.28 23.1 21.86 22.44 22.04 22.18C22.22 21.92 22.4 21.96 22.64 22.04C22.88 22.12 24.22 22.78 24.48 22.9C24.74 23.02 24.92 23.08 25 23.18C25.08 23.36 25.08 23.96 24.82 24.56L25.36 24.5Z" fill="white"/>
              </svg>
            </div>
            <div className={styles.headerText}>
              <h1>Video Editing Service</h1>
              <p className={styles.status}>
                <span className={styles.onlineDot}></span>
                Online
              </p>
            </div>
          </div>
        </div>

        <div className={styles.messages}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`${styles.message} ${
                message.sender === 'user' ? styles.userMessage : styles.botMessage
              }`}
            >
              <div className={styles.messageContent}>
                <div className={styles.messageText}>
                  {formatMessageText(message.text)}
                </div>
                <div className={styles.messageTime}>
                  {message.timestamp.toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                  })}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className={`${styles.message} ${styles.botMessage}`}>
              <div className={styles.messageContent}>
                <div className={styles.typing}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className={styles.inputContainer}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className={styles.input}
          />
          <button
            onClick={handleSend}
            className={styles.sendButton}
            disabled={!input.trim()}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
    </main>
  )
}
