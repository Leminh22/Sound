const address = '28 Nguyễn Văn Bình, Quận 1, Thành phố Hồ Chí Minh, Việt Nam'
const query = encodeURIComponent(address)

export function StudioMap() {
  return (
    <section aria-label="Bản đồ SoundWave Studio" className="overflow-hidden rounded-lg border border-white/15 bg-surface">
      <iframe
        title="Google Maps — SoundWave Studio, 28 Nguyễn Văn Bình, Quận 1, TP.HCM"
        src={`https://maps.google.com/maps?q=${query}&z=16&output=embed`}
        className="h-64 w-full border-0 md:h-72"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div><h2 className="text-sm font-semibold">SoundWave Studio</h2><p className="mt-1 text-xs text-muted">28 Nguyễn Văn Bình, Quận 1, TP.HCM</p></div>
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-brand hover:underline">Chỉ đường trên Google Maps</a>
      </div>
      <p className="px-4 pb-3 text-[10px] text-muted">Bản đồ do Google Maps cung cấp. Có thể kéo, thu phóng hoặc mở chỉ đường.</p>
    </section>
  )
}
