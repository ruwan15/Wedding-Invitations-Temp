export default function AmbientGlow() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute left-1/4 top-1/3 h-40 w-40 rounded-full bg-orange-300/20 blur-3xl" />
      <div className="absolute right-1/4 bottom-1/3 h-52 w-52 rounded-full bg-pink-300/20 blur-3xl" />
    </div>
  );
}