export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-black" />
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(34,197,94,0.1) 0px, rgba(34,197,94,0.1) 2px, transparent 2px, transparent 8px)",
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 600px at 15% 15%, rgba(34,197,94,0.2), transparent), radial-gradient(800px 400px at 85% 25%, rgba(249,115,22,0.15), transparent), radial-gradient(1000px 500px at 50% 85%, rgba(236,72,153,0.1), transparent)",
        }}
      />
    </div>
  );
}