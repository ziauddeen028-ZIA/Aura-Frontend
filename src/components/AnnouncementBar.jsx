const messages = [
  '⚡ Buy Any 3 Oversized T-Shirts for ₹1199 Only',
  '🚚 Free Shipping All Over India',
  '🔥 Buy Any 3 T-Shirts for ₹899 Only',
]

const trackItems = [...messages, ...messages]

export default function AnnouncementBar() {
  return (
    <div
      role="region"
      aria-label="Promotional announcements"
      className="w-full overflow-hidden bg-gradient-to-r from-[#09122c] via-[#1b3688] to-[#09122c] text-white h-10 sm:h-[42px] flex items-center select-none"
    >
      <div className="animate-announcement-marquee">
        {[0, 1].map(groupIndex => (
          <div
            key={groupIndex}
            aria-hidden={groupIndex === 1}
            className="flex items-center shrink-0"
          >
            {trackItems.map((msg, idx) => (
              <div
                key={`${groupIndex}-${idx}`}
                className="flex items-center shrink-0"
              >
                <span className="text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap">
                  {msg}
                </span>
                <span
                  aria-hidden="true"
                  className="text-white/50 font-normal px-6 sm:px-8"
                >
                  |
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
