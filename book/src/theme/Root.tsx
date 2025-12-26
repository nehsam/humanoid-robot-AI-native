import React, {useEffect, useState} from 'react';
import ChatWidget from '../components/ChatWidget';
import TranslateButton from '../components/TranslateButton/TranslateButton';

// App root wrapper. Adds a client-only floating translate button on docs pages.
export default function Root({children}: {children: React.ReactNode}) {
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    try {
      const check = () => {
        if (typeof window === 'undefined') return setShowFloating(false);
        setShowFloating(window.location.pathname.startsWith('/docs/'));
      };
      check();
      window.addEventListener('popstate', check);
      return () => window.removeEventListener('popstate', check);
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <>
      {children}
      <ChatWidget />
      {showFloating && (
        <div className="floating-translate-icon">
          <TranslateButton />
        </div>
      )}
    </>
  );
}