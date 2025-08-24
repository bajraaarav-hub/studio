
'use client';

import { createContext, useContext, useState, useEffect, ReactNode, Dispatch, SetStateAction } from 'react';

interface SubscriptionContextType {
  hasSubscription: boolean;
  setHasSubscription: Dispatch<SetStateAction<boolean>>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [hasSubscription, setHasSubscription] = useState(false);

  useEffect(() => {
    // Check localStorage on initial client-side render
    const storedSubscription = localStorage.getItem('hasSubscription');
    if (storedSubscription === 'true') {
      setHasSubscription(true);
    }
  }, []);

  const value = { hasSubscription, setHasSubscription };

  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}
