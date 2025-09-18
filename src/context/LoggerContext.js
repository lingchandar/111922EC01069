import React, { createContext, useContext } from "react";


const LoggerContext = createContext();

function logEvent(event, data = {}) {
  const timestamp = new Date().toISOString();
  
  alert('[LOG] ${timestamp} - ${event} - ${JSON.stringify(data)}');
}

export function LoggerProvider({ children }) {
  return (
    <LoggerContext.Provider value={{ logEvent }}>
      {children}
    </LoggerContext.Provider>
  );
}

export function useLogger() {
  return useContext(LoggerContext);
}