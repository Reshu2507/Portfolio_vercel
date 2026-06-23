export function FloatingOrbs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="animate-float-orb absolute -left-32 top-10 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--violet), transparent 70%)' }}
      />
      <div
        className="animate-float-orb absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--cyan), transparent 70%)',
          animationDelay: '-6s',
        }}
      />
      <div
        className="animate-float-orb absolute bottom-0 left-1/3 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--violet), transparent 70%)',
          animationDelay: '-12s',
        }}
      />
    </div>
  )
}
