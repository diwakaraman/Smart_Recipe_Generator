import { createContext, useContext, useMemo } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const demoUser = useMemo(
    () => ({
      userId: 'demo-user',
    }),
    []
  );

  return <UserContext.Provider value={demoUser}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);

