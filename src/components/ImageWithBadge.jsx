export default function ImageWithBadge({
  src,
  alt,
  sample = false,
  eager = false,
  className = '',
  showBadge = true,
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#E8DDD0]">
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${className}`}
      />
      {showBadge && (
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md ${
            sample
              ? 'border border-[#D8B782]/60 bg-[#1B1917]/75 text-[#FAF6F0]'
              : 'border border-[#D8B782]/80 bg-[#163A6B]/85 text-[#FAF6F0]'
          }`}
        >
          {sample ? 'Sample Image' : 'Salon Photo · Maps'}
        </span>
      )}
    </div>
  );
}
