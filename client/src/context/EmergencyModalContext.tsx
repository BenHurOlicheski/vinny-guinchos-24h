import React, { createContext, useContext, useState, ReactNode } from "react";

interface EmergencyModalContextType {
  isOpen: boolean;
  openEmergencyModal: () => void;
  closeEmergencyModal: () => void;
}

const EmergencyModalContext = createContext<EmergencyModalContextType | undefined>(undefined);

export const EmergencyModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openEmergencyModal = () => setIsOpen(true);
  const closeEmergencyModal = () => setIsOpen(false);

  return (
    <EmergencyModalContext.Provider value={{ isOpen, openEmergencyModal, closeEmergencyModal }}>
      {children}
    </EmergencyModalContext.Provider>
  );
};

export const useEmergencyModal = (): EmergencyModalContextType => {
  const context = useContext(EmergencyModalContext);
  if (!context) {
    throw new Error("useEmergencyModal deve ser usado dentro de um EmergencyModalProvider");
  }
  return context;
};
