export function ParticleField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 20 }).map((_, index) => (
        <span
          key={index}
          className="particle absolute h-1.5 w-1.5 rounded-full bg-cyan-300/80 shadow-[0_0_16px_rgba(34,211,238,0.75)]"
          style={{
            left: `${5 + (index % 10) * 9}%`,
            top: `${8 + (index % 6) * 14}%`,
            animationDelay: `${index * 0.35}s`,
            animationDuration: `${5 + (index % 4) * 2}s`,
          }}
        />
      ))}
    </div>
  );
}
