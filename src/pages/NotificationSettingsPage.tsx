import { Bell, Mail } from 'lucide-react'

export default function NotificationSettingsPage() {
  return (
    <section className="max-w-[760px]">
      <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.14em] text-cobalt"><Bell size={16} /> YOUR ACCOUNT</p>
      <h1 className="display mt-2 text-[clamp(34px,5vw,54px)]">Email preferences</h1>
      <p className="mt-3 max-w-[38rem] text-[17px] leading-relaxed text-muted">Choose how Lumie keeps you informed. Your letters and replies always remain in Lumie.</p>

      <div className="mt-9 rounded-2xl border-2 border-navy/10 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-saffron/40 text-navy"><Mail size={22} /></span>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-ink">Email notifications</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Email alerts are not enabled in this beta yet. New letters and replies will still appear in your Lumie inbox. Email delivery will be enabled after the delivery service is configured.
            </p>
            <p className="mt-4 text-sm font-semibold text-cobalt" role="status">In-app correspondence is available.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
