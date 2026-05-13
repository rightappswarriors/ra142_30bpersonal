import React, { createContext, useContext, useState } from "react";

type AuthContextType = {
  employeeId: string | null;
  pin: string | null;
  login: (id: string, pin: string) => void;
  logout: () => void;
  updateAuthData: (data: { employeeId?: string; pin?: string }) => void;
};

const AuthContext = createContext<AuthContextType>({
  employeeId: null,
  pin: null,
  login: () => {},
  logout: () => {},
  updateAuthData: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [employeeId, setEmployeeId] = useState<string | null>(null);
  const [pin, setPin] = useState<string | null>(null);

  const login = (id: string, pinCode: string) => {
    setEmployeeId(id);
    setPin(pinCode);
  };

  const logout = () => {
    setEmployeeId(null);
    setPin(null);
  };

  const updateAuthData = (data: { employeeId?: string; pin?: string }) => {
    if (data.employeeId) setEmployeeId(data.employeeId);
    if (data.pin) setPin(data.pin);
  };

  return (
    <AuthContext.Provider value={{ employeeId, pin, login, logout, updateAuthData }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
