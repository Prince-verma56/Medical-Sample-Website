/**
 * "Silk page" transition. Opacity-only fade on the content (so fixed elements keep
 * working) plus two silk layers that sweep upwards.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {["from-white via-teal-100 to-teal-300", "from-teal-200 via-cyan-200 to-blue-200"].map((tone, i) => (
        <div key={tone} aria-hidden className="silk-curtain" style={{ zIndex: 101 - i }}>
          <div className={`h-full bg-gradient-to-br ${tone}`} />
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`-mt-px block h-[12vh] w-full ${i ? "text-blue-200" : "text-teal-300"}`}>
            <path fill="currentColor" d="M0 0H1440V40C1200 130 960 10 720 60C480 110 240 100 0 30Z" />
          </svg>
        </div>
      ))}
      <div className="page-enter">{children}</div>
    </>
  );
}
