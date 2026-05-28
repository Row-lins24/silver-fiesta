import { useState, useEffect, createContext, useContext, useCallback } from 'react';

const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((msg, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  return (
    <ToastCtx.Provider value={{ add }}>
      {children}
      <div style={{position:'fixed',bottom:'2rem',left:'50%',transform:'translateX(-50%)',zIndex:999,display:'flex',flexDirection:'column',gap:'.5rem',pointerEvents:'none'}}>
        {toasts.map(t => (
          <div key={t.id} style={{
            background: t.type === 'error' ? '#8B2E2E' : 'var(--teal)',
            color:'var(--ivory)',padding:'.8rem 1.5rem',
            fontSize:'.75rem',fontWeight:400,letterSpacing:'.04em',
            borderRadius:'2px',
            animation:'fadeUp .3s var(--ease) forwards',
            whiteSpace:'nowrap',display:'flex',alignItems:'center',gap:'.6rem'
          }}>
            {t.type === 'success' && '✓'} {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => useContext(ToastCtx);
