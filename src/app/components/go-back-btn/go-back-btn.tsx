'use client';

import './go-back-btn.css';
import { FaCaretUp } from 'react-icons/fa6';
import useWindowDimensions from '../../hooks/use-window-dimensions';

export default function GoBack() {
  const { width } = useWindowDimensions();

  return (
    <button
      type='button'
      aria-label='Scroll to top'
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`
        z-50
        go-back-btn
        fixed bottom-8 right-8 md:bottom-12 md:right-12
        bg-cyan-800 hover:bg-cyan-950 text-white font-bold cursor-pointer
        py-2 px-2 rounded-full opacity-75 hover:opacity-100 transition-opacity
        border-0 appearance-none outline-none focus:outline-none
        focus-visible:ring-2 focus-visible:ring-white/80
      `}
    >
      <FaCaretUp size={width > 768 ? '40px' : '25px'} />
    </button>
  );
}

// ${
//   isPageOnTop || !(scrollDirection && scrollDirection === 'up')
//     ? 'hidden'
//     : ''
// }
