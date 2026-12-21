"use client";

import { createContext, useContext, useState } from "react";

// The business model picked in the hero form also drives the "Biggest leak" text.
const ModelContext = createContext(null);
export const useModel = () => useContext(ModelContext);

export default function ModelProvider({ children }) {
  const [model, setModel] = useState("Lead-based");
  return <ModelContext.Provider value={{ model, setModel }}>{children}</ModelContext.Provider>;
}
