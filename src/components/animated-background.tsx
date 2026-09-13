export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-40 -left-40 size-[42rem] rounded-full bg-accent/20 blur-3xl animate-drift motion-reduce:animate-none" />
      <div className="absolute top-1/3 -right-32 size-[36rem] rounded-full bg-accent-2/20 blur-3xl animate-drift-slow motion-reduce:animate-none" />
      <div className="absolute bottom-0 left-1/4 size-[30rem] rounded-full bg-accent-3/10 blur-3xl animate-drift motion-reduce:animate-none" />

      <svg
        className="absolute inset-0 size-full opacity-[0.25]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="currentColor"
              className="text-border"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <svg className="absolute inset-0 size-full" xmlns="http://www.w3.org/2000/svg">
        <g className="text-accent" stroke="currentColor" strokeWidth="1" opacity="0.15">
          <line x1="8%" y1="18%" x2="24%" y2="32%" />
          <line x1="24%" y1="32%" x2="46%" y2="14%" />
          <line x1="46%" y1="14%" x2="68%" y2="26%" />
          <line x1="68%" y1="26%" x2="88%" y2="12%" />
          <line x1="18%" y1="68%" x2="38%" y2="78%" />
          <line x1="38%" y1="78%" x2="62%" y2="64%" />
          <line x1="62%" y1="64%" x2="82%" y2="82%" />
        </g>
        <g className="fill-accent-3">
          <circle cx="8%" cy="18%" r="2.5" className="animate-pulse-node" />
          <circle cx="24%" cy="32%" r="2.5" className="animate-pulse-node [animation-delay:0.6s]" />
          <circle cx="46%" cy="14%" r="2.5" className="animate-pulse-node [animation-delay:1.2s]" />
          <circle cx="68%" cy="26%" r="2.5" className="animate-pulse-node [animation-delay:0.3s]" />
          <circle cx="88%" cy="12%" r="2.5" className="animate-pulse-node [animation-delay:1.6s]" />
          <circle cx="18%" cy="68%" r="2.5" className="animate-pulse-node [animation-delay:0.9s]" />
          <circle cx="38%" cy="78%" r="2.5" className="animate-pulse-node [animation-delay:2s]" />
          <circle cx="62%" cy="64%" r="2.5" className="animate-pulse-node [animation-delay:0.4s]" />
          <circle cx="82%" cy="82%" r="2.5" className="animate-pulse-node [animation-delay:1.4s]" />
        </g>
      </svg>
    </div>
  );
}
