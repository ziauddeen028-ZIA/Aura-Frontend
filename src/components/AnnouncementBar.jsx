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
      className="w-full overflow-hidden bg-stone-900 text-[#faf7f2] border-b border-stone-800 h-10 sm:h-[42px] flex items-center select-none"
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
                <span className="text-xs sm:text-sm font-medium tracking-wider whitespace-nowrap">
                  {msg}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[#c9a96e]/70 font-normal px-6 sm:px-8"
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
