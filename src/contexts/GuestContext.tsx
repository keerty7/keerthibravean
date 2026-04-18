import React, { createContext, useContext, useState, useCallback } from 'react';

export type HouseholdGuest = {
  id: string;
  first_name: string;
  last_name: string;
  guest_type: 'wedding' | 'reception';
  invited_to_ceremony: boolean;
  invited_to_reception: boolean;
  max_additional_guests: number;
};

export type HouseholdData = {
  householdName: string;
  guests: HouseholdGuest[];
  invitedToCeremony: boolean;
  invitedToReception: boolean;
  primaryContactEmail: string | null;
  maxAdditionalGuests: number;
};

interface GuestContextType {
  isAuthenticated: boolean;
  household: HouseholdData | null;
  setHousehold: (data: HouseholdData) => void;
  logout: () => void;
  isInvitedToCeremony: boolean;
  isInvitedToReception: boolean;
}

const GuestContext = createContext<GuestContextType | undefined>(undefined);

export const GuestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [household, setHouseholdState] = useState<HouseholdData | null>(() => {
    const saved = localStorage.getItem('wedding_household');
    return saved ? JSON.parse(saved) : null;
  });

  const setHousehold = useCallback((data: HouseholdData) => {
    setHouseholdState(data);
    localStorage.setItem('wedding_household', JSON.stringify(data));
  }, []);

  const logout = useCallback(() => {
    setHouseholdState(null);
    localStorage.removeItem('wedding_household');
  }, []);

  return (
    <GuestContext.Provider value={{
      isAuthenticated: !!household,
      household,
      setHousehold,
      logout,
      isInvitedToCeremony: household?.invitedToCeremony ?? false,
      isInvitedToReception: household?.invitedToReception ?? false,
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
