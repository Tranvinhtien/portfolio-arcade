import { useState } from 'react'
import { motion } from 'motion/react'
import { contact } from '../data/portfolioData'
import { useUi } from '../context/UiContext'
import { ArrowUpIcon, CheckIcon, ExternalIcon, FacebookIcon, LockIcon, MailIcon, MapPinIcon, PhoneIcon, SendIcon } from './Icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'

function CopyBtn({ icon, label, value, onCopy }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2, scale: 1.035 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      onClick={() => onCopy(value)}
      className="flare-glow-card group relative flex w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-left hover:border-white/75 hover:bg-white/20"
    >
      <span aria-hidden="true" className="sheen-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 blur-sm transition-opacity group-hover:opacity-100" />
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#ffd21f] text-[#0a2a6e] shadow-sm">{icon}</span>
      <span className="min-w-0">
        <span className="block font-display text-[10px] font-semibold uppercase tracking-[0.25em] text-sky-200">{label}</span>
        <span className="block truncate font-display text-sm font-semibold sm:text-base">{value}</span>
      </span>
      <span className="ml-auto font-display text-[10px] uppercase tracking-wider text-[#ffd21f] opacity-0 transition group-hover:opacity-100">Copy</span>
    </motion.button>
  )
}

function PrivateFeedbackForm() {
  const { showToast, play } = useUi()
  const [name, setName] = useState('')
  const [replyTo, setReplyTo] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim() || status === 'sending') return
    setStatus('sending')
    play('click')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Góp ý Portfolio từ ${name.trim() || 'Người xem'}`,
          _captcha: 'false',
          name: name.trim() || '(Ẩn danh)',
          contact: replyTo.trim() || '(Không để lại)',
          message: message.trim(),
        }),
      })
      if (!res.ok) throw new Error('failed')
      setStatus('sent')
      setName('')
      setReplyTo('')
      setMessage('')
      showToast('Đã gửi góp ý riêng tới Trần Vĩnh Tiến!')
      play('start')
    } catch {
      setStatus('error')
      showToast('Gửi chưa thành công, thử lại nhé!')
    }
  }

  return (
    <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-white/25 bg-[#041a56]/60 p-5 text-left backdrop-blur-md sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[#ffd21f]">Góp ý riêng</p>
          <h3 className="mt-1 font-display text-xl font-bold uppercase sm:text-2xl">Để lại lời nhắn cho Tiến</h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-sky-100">
          <LockIcon className="h-3 w-3 text-[#ffd21f]" /> Bảo mật · Chỉ Tiến xem được
        </span>
      </div>

      {status === 'sent' ? (
        <div className="mt-5 flex flex-col items-center gap-3 rounded-xl border border-[#ffd21f]/50 bg-[#ffd21f]/10 px-4 py-6 text-center">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ffd21f] text-[#0a2a6e]">
            <CheckIcon className="h-5 w-5" />
          </span>
          <p className="font-display text-base font-bold uppercase text-[#ffd21f]">Cảm ơn bạn đã gửi góp ý!</p>
          <p className="text-xs text-sky-100 sm:text-sm">Nội dung đã được chuyển riêng về hộp thư của Trần Vĩnh Tiến.</p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-1 rounded-md border border-white/35 px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-wide hover:bg-white/15"
          >
            Gửi thêm ý kiến khác
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên hoặc Công ty (không bắt buộc)"
              className="w-full rounded-lg border border-white/30 bg-white/10 px-3.5 py-2.5 text-base text-white placeholder:text-sky-100/80 focus:border-[#ffd21f] focus:outline-none sm:text-sm"
            />
            <input
              type="text"
              value={replyTo}
              onChange={(e) => setReplyTo(e.target.value)}
              placeholder="Email / SĐT liên hệ lại (không bắt buộc)"
              className="w-full rounded-lg border border-white/30 bg-white/10 px-3.5 py-2.5 text-base text-white placeholder:text-sky-100/80 focus:border-[#ffd21f] focus:outline-none sm:text-sm"
            />
          </div>
          <textarea
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Nhập nhận xét, góp ý hoặc lời mời hợp tác của bạn..."
            className="w-full resize-y rounded-lg border border-white/30 bg-white/10 px-3.5 py-2.5 text-base text-white placeholder:text-sky-100/80 focus:border-[#ffd21f] focus:outline-none sm:text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-[11px] text-sky-200/80">Thông tin được gửi trực tiếp về email cá nhân, không hiển thị công khai.</p>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-lg bg-[#ffd21f] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#0a2a6e] shadow-[0_0_18px_rgba(255,210,31,.45)] transition hover:brightness-105 disabled:opacity-60"
            >
              <SendIcon className="h-3.5 w-3.5" />
              {status === 'sending' ? 'Đang gửi...' : 'Gửi ý kiến riêng'}
            </button>
          </div>
          {status === 'error' && (
            <p className="text-xs text-amber-300">Không thể kết nối máy chủ gửi mail lúc này. Bạn có thể copy email ở trên để gửi trực tiếp.</p>
          )}
        </form>
      )}
    </div>
  )
}

export default function Finale() {
  const { copy, scrollTop, play } = useUi()
  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-16 text-center text-[var(--ink)] sm:px-8 sm:pb-24 sm:pt-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-sky-200">Stage Clear</p>
        <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-wide sm:text-7xl">
          Thanks <span className="text-[#ffd21f]">for</span> Watching
        </h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.12 }}
          className="mt-6 inline-flex items-center gap-3 rounded-full border-2 border-[#ffd21f] bg-[#041a56]/70 px-5 py-2 shadow-[0_0_24px_rgba(255,210,31,.45)]"
        >
          <span className="font-display text-2xl font-bold text-[#ffd21f]">100%</span>
          <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] sm:text-sm">All Stages Cleared</span>
        </motion.div>
      </motion.div>

      <ul className="mx-auto mt-12 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
        <li><CopyBtn icon={<PhoneIcon className="h-5 w-5" />} label="Số điện thoại / Zalo" value={contact.phone} onCopy={copy} /></li>
        <li><CopyBtn icon={<MailIcon className="h-5 w-5" />} label="Email" value={contact.email} onCopy={copy} /></li>
        <li><CopyBtn icon={<FacebookIcon className="h-5 w-5" />} label="Facebook" value={contact.facebook} onCopy={copy} /></li>
        <li><CopyBtn icon={<MapPinIcon className="h-5 w-5" />} label="Khu vực" value={contact.area} onCopy={copy} /></li>
      </ul>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <GlassButton asChild size="lg" material="tinted" icon={<ExternalIcon className="h-4 w-4" />} className="bg-[#ffd21f] font-display text-sm font-bold uppercase tracking-wider text-[#0a2a6e]">
          <a href={contact.behance} target="_blank" rel="noopener noreferrer" onClick={() => play('click')}>
            Mở Behance
          </a>
        </GlassButton>
        <GlassButton size="lg" material="clear" icon={<ArrowUpIcon className="h-4 w-4" />} iconPosition="start" onClick={() => { play('start'); scrollTop() }} className="font-display text-sm font-bold uppercase tracking-wider text-white">
          Lên đầu trang
        </GlassButton>
      </div>

      <PrivateFeedbackForm />

      <p className="mt-12 text-xs text-sky-200/80">© 2026 Trần Vĩnh Tiến - Graphic Designer</p>
    </div>
  )
}
