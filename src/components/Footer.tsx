export default function Footer({ onStaffClick, onPressReleaseClick }: { onStaffClick: () => void, onPressReleaseClick?: () => void }) {
  return (
    <footer className="bg-zinc-950 text-zinc-500 py-12 border-t border-zinc-900 text-center relative">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-serif text-2xl text-zinc-300 mb-4">Pacific Coast Audio and Video Architects</h2>
        <p className="font-light text-sm max-w-md mx-auto mb-8">
          Dedicated to the absolute pinnacle of audio engineering. 
          Specialised expertise for discerning enthusiasts.
        </p>
        <div className="text-xs uppercase tracking-widest text-zinc-600 flex flex-col sm:flex-row justify-center items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Pacific Coast Audio and Video Architects. All rights reserved.</span>
          <div className="flex gap-4">
            <button 
              onClick={onStaffClick}
              className="hover:text-zinc-300 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-600 rounded px-2 py-1"
            >
              Staff Access
            </button>
            <button 
              onClick={onPressReleaseClick}
              className="hover:text-zinc-300 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-600 rounded px-2 py-1"
            >
              Partner / Press Release
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

