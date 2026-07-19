import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

interface SwapButtonProps {
  onSwap: () => void;
}

export default function SwapButton({ onSwap }: SwapButtonProps) {
  const [rotation, setRotation] = useState(0);

  const handleActivate = () => {
    setRotation((prev) => prev + 180);
    onSwap();
  };

  return (
    <button
      type="button"
      onClick={handleActivate}
      aria-label="Swap source and target languages"
      title="Swap languages (Alt+S)"
      className="
        group inline-flex h-11 w-11 shrink-0 items-center justify-center
        rounded-full border border-brand-200 bg-white text-brand-600
        shadow-sm
        transition-all duration-150
        hover:border-brand-400 hover:bg-brand-50 hover:shadow-md
        focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2
        active:scale-95 active:shadow-none
      "
    >
      <ArrowLeftRight
        aria-hidden="true"
        className="h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{ transform: `rotate(${rotation}deg)` }}
      />
    </button>
  );
}
