"use client";

import { useMemo, useState } from "react";

import Link from "next/link";

import { Building2, Search } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/query-state";
import { StatusBadge } from "@/components/status-badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useClientManagementState } from "@/features/client-management/client-management-state";
import type { DemoAccessStatus, DemoClientStatus } from "@/features/client-management/demo-clients";

const STATUS_LABELS: Record<DemoClientStatus, string> = {
  active: "Actif",
  prospect: "Prospect",
  suspended: "Suspendu",
};

const STATUS_TONES = {
  active: "success",
  prospect: "warning",
  suspended: "neutral",
} as const;

const ACCESS_LABELS: Record<DemoAccessStatus, string> = {
  enabled: "Actif",
  disabled: "Désactivé",
};

const ACCESS_TONES = {
  enabled: "success",
  disabled: "orange",
} as const;

export function ClientSpaceDirectory() {
  const { clients } = useClientManagementState();
  const [search, setSearch] = useState("");

  const filteredClients = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fr");
    if (!query) return clients;

    return clients.filter((client) =>
      [client.code, client.name, client.contactName, client.email].some((value) =>
        value.toLocaleLowerCase("fr").includes(query),
      ),
    );
  }, [clients, search]);

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <PageHeader
        title="Espace clients"
        description="Choisissez un client de votre portefeuille pour consulter son espace opérationnel."
      />

      <Alert>
        <Building2 aria-hidden="true" />
        <AlertTitle>Espaces de démonstration</AlertTitle>
        <AlertDescription>
          Les clients et indicateurs sont fictifs et partagés avec la Gestion des clients. Les données opérationnelles
          seront reliées aux API distributeur lorsqu’elles seront disponibles.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader className="gap-4 border-b sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle>Clients de votre portefeuille</CardTitle>
            <CardDescription>
              Sélectionnez le nom d’un client pour ouvrir son espace. Les statuts restent visibles pour distinguer les
              clients actifs, prospects et suspendus.
            </CardDescription>
          </div>
          <InputGroup className="sm:max-w-sm">
            <InputGroupInput
              placeholder="Rechercher par client, code ou responsable…"
              aria-label="Rechercher un client"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
        </CardHeader>
        <CardContent className="pt-0">
          {filteredClients.length === 0 ? (
            <EmptyState
              icon={<Search />}
              title={clients.length === 0 ? "Aucun client" : "Aucun résultat"}
              description={
                clients.length === 0
                  ? "Les clients de votre portefeuille apparaîtront ici."
                  : "Aucun client ne correspond à cette recherche."
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Responsable</TableHead>
                    <TableHead>Véhicules</TableHead>
                    <TableHead>Souscriptions</TableHead>
                    <TableHead>Statut commercial</TableHead>
                    <TableHead>Accès client</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell>
                        <div className="flex min-w-40 flex-col gap-1">
                          <Link
                            href={`/dashboard/client-space/${client.id}`}
                            className="font-medium text-foreground underline-offset-4 hover:underline"
                          >
                            {client.name}
                          </Link>
                          <span className="font-mono text-muted-foreground text-xs">{client.code}</span>
                        </div>
                      </TableCell>
                      <TableCell>{client.contactName || "Non renseigné"}</TableCell>
                      <TableCell>{client.vehiclesCount}</TableCell>
                      <TableCell>{client.subscriptionsCount}</TableCell>
                      <TableCell>
                        <StatusBadge tone={STATUS_TONES[client.status]}>{STATUS_LABELS[client.status]}</StatusBadge>
                      </TableCell>
                      <TableCell>
                        <StatusBadge tone={ACCESS_TONES[client.accessStatus]}>
                          {ACCESS_LABELS[client.accessStatus]}
                        </StatusBadge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
