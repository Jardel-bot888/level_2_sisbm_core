"use client";

import type { Dispatch, ReactNode, SetStateAction } from "react";

import { createContext, useContext, useMemo, useState } from "react";

import { DEMO_CLIENTS, type DemoClient } from "./demo-clients";

interface ClientManagementState {
  clients: DemoClient[];
  setClients: Dispatch<SetStateAction<DemoClient[]>>;
}

const ClientManagementContext = createContext<ClientManagementState | undefined>(undefined);

export function ClientManagementProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<DemoClient[]>(DEMO_CLIENTS);
  const value = useMemo(() => ({ clients, setClients }), [clients]);

  return <ClientManagementContext.Provider value={value}>{children}</ClientManagementContext.Provider>;
}

export function useClientManagementState() {
  const state = useContext(ClientManagementContext);
  if (!state) {
    throw new Error("useClientManagementState must be used within ClientManagementProvider.");
  }
  return state;
}
