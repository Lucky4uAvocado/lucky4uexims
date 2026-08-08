export default function GroupBadge() {
  return (
    <div className="bg-[#05110C] border-b border-[#1A2E24] text-[#A3B8A5] text-[11px] font-mono tracking-[0.2em] uppercase py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
          <span>A LUCKY 4U GROUP COMPANY</span>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-[#7E9382] font-sans tracking-widest">
          <span className="hover:text-white transition-colors cursor-default">HOLDINGS</span>
          <span>•</span>
          <span className="hover:text-white transition-colors cursor-default">AVOCADO</span>
          <span>•</span>
          <span className="hover:text-white transition-colors cursor-default">TRADERS</span>
          <span>•</span>
          <span className="text-[#C5A059] font-medium">EXIMS PVT. LTD.</span>
        </div>
      </div>
    </div>
  )
}
