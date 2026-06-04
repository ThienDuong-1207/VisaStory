'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import ConsultationModal from '@/components/ConsultationModal';

interface ModalContextValue {
  openModal: (defaultVisaType?: string) => void;
}

const ModalContext = createContext<ModalContextValue>({ openModal: () => {} });

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultVisaType, setDefaultVisaType] = useState<string | undefined>();

  const openModal = (visaType?: string) => {
    setDefaultVisaType(visaType);
    setIsOpen(true);
  };

  return (
    <ModalContext.Provider value={{ openModal }}>
      {children}
      <ConsultationModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        defaultVisaType={defaultVisaType}
      />
    </ModalContext.Provider>
  );
}

export const useModal = () => useContext(ModalContext);
