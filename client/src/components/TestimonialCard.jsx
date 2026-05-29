export default function TestimonialCard({ name, role, quote, avatar }) {
  return (
    <div className="card flex flex-col gap-4">
      <div className="flex text-orange-400 text-lg select-none" aria-label="5 stars">
        {'★'.repeat(5)}
      </div>
      <p className="text-gray-300 text-sm leading-relaxed italic">"{quote}"</p>
      <div className="flex items-center gap-3 mt-auto pt-3 border-t border-gray-800">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {avatar || name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-100">{name}</p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  );
}
