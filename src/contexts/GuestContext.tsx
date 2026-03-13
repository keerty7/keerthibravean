import React, { createContext, useContext, useState, useCallback } from 'react';

export type GuestType = 'wedding' | 'reception' | null;

interface GuestContextType {
  guestType: GuestType;
  isAuthenticated: boolean;
  guestName: string;
  setGuestAccess: (type: GuestType, name: string) => void;
  logout: () => void;
  isReceptionGuest: boolean;
  isWeddingGuest: boolean;
}

const GuestContext = createContext<GuestContextType | undefined>(undefined);

export const GuestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [guestType, setGuestType] = useState<GuestType>(() => {
    const saved = localStorage.getItem('wedding_guest_type');
    return saved as GuestType;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('wedding_authenticated') === 'true';
  });
  const [guestName, setGuestName] = useState(() => {
    return localStorage.getItem('wedding_guest_name') || '';
  });

  const setGuestAccess = useCallback((type: GuestType, name: string) => {
    setGuestType(type);
    setIsAuthenticated(true);
    setGuestName(name);
    localStorage.setItem('wedding_guest_type', type || '');
    localStorage.setItem('wedding_authenticated', 'true');
    localStorage.setItem('wedding_guest_name', name);
  }, []);

  const logout = useCallback(() => {
    setGuestType(null);
    setIsAuthenticated(false);
    setGuestName('');
    localStorage.removeItem('wedding_guest_type');
    localStorage.removeItem('wedding_authenticated');
    localStorage.removeItem('wedding_guest_name');
  }, []);

  return (
    <GuestContext.Provider value={{
      guestType,
      isAuthenticated,
      guestName,
      setGuestAccess,
      logout,
      isReceptionGuest: guestType === 'reception',
      isWeddingGuest: guestType === 'wedding',
    }}>
      {children}
    </GuestContext.Provider>
  );
};

export const useGuest = () => {
  const context = useContext(GuestContext);
  if (!context) throw new Error('useGuest must be used within GuestProvider');
  return context;
};
