import React from 'react';
import { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';
import { useIonToast } from '@ionic/react';

export const SharedContext = createContext<{
  toast: (message: string) => Promise<any | undefined>;
  setActiveDate: React.Dispatch<any>;
  activeDate: string;
}>({
  toast: () => undefined,
  setActiveDate: () => undefined,
  activeDate: null,
});

export const SharedProvider: React.FC<PropsWithChildren> = ({ children }) => {
    // Simple alert function
    const [present] = useIonToast();
    const toast = async (message: string): Promise<any | undefined> => {
        present({
            message: message,
            duration: 1500,
            position: 'bottom',
        });
    }

    // Store date
    const [activeDate, setActiveDate] = useState<string>('w');

    return <SharedContext.Provider value={{ toast, setActiveDate, activeDate }}>
        {children}
    </SharedContext.Provider>;
}