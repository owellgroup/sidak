import { createContext, useContext, useState, type ReactNode } from 'react';

interface BookModalContextValue {
  isOpen: boolean;
  openBookModal: () => void;
  closeBookModal: () => void;
}

const BookModalContext = createContext<BookModalContextValue | null>(null);

export function BookModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <BookModalContext.Provider
      value={{
        isOpen,
        openBookModal: () => setIsOpen(true),
        closeBookModal: () => setIsOpen(false),
      }}
    >
      {children}
    </BookModalContext.Provider>
  );
}

export function useBookModal() {
  const context = useContext(BookModalContext);
  if (!context) {
    throw new Error('useBookModal must be used within BookModalProvider');
  }
  return context;
}
