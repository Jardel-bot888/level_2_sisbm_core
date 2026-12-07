"use client";

import { useMemo, useState } from "react";

import Link from "next/link";

import {
  Building2,
  CircleCheck,
  CirclePause,
  MapPin,
  Pencil,
  Plus,
  Search,
  UserRound,
} from "lucide-react";

import { MetricCard, metricGridClass } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/query-state";
import { StatusBadge } from "@/components/status-badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { ClientFormDialog } from "./client-form-dialog";
import { useClientManagementState } from "./client-management-state";
import {
  type DemoAccessStatus,
  type DemoClient,
  type DemoClientDraft,
  type DemoClientStatus,
} from "./demo-clients";

const ALL = "all";

type ClientFilter = typeof ALL | DemoClientStatus;
type AccessFilter = typeof ALL | DemoAccessStatus;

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

function formatCreatedDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value));
}

export function ClientManagement() {
  const { clients, setClients } = useClientManagementState();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ClientFilter>(ALL);
  const [offerFilter, setOfferFilter] = useState(ALL);
  const [accessFilter, setAccessFilter] = useState<AccessFilter>(ALL);
  const [createdFrom, setCreatedFrom] = useState("");
  const [createdTo, setCreatedTo] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<DemoClient | undefined>();

  const offers = [...new Set(clients.map((client) => client.offer))];

  const filteredClients = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fr");
    return clients.filter((client) => {
      const createdDate = client.createdAt.slice(0, 10);
      const matchesSearch =
        query.length === 0 ||
        [client.code, client.name, client.contactName, client.email].some((value) =>
          value.toLocaleLowerCase("fr").includes(query),
        );

      return (
        matchesSearch &&
        (statusFilter === ALL || client.status === statusFilter) &&
        (offerFilter === ALL || client.offer === offerFilter) &&
        (accessFilter === ALL || client.accessStatus === accessFilter) &&
        (!createdFrom || createdDate >= createdFrom) &&
        (!createdTo || createdDate <= createdTo)
      );
    });
  }, [accessFilter, clients, createdFrom, createdTo, offerFilter, search, statusFilter]);

  const activeCount = clients.filter((client) => client.status === "active").length;
  const prospectCount = clients.filter((client) => client.status === "prospect").length;
  const suspendedCount = clients.filter((client) => client.status === "suspended").length;
  const hasFilters =
    search.length > 0 ||
    statusFilter !== ALL ||
    offerFilter !== ALL ||
    accessFilter !== ALL ||
    createdFrom.length > 0 ||
    createdTo.length > 0;

  function resetFilters() {
    setSearch("");
    setStatusFilter(ALL);
    setOfferFilter(ALL);
    setAccessFilter(ALL);
    setCreatedFrom("");
    setCreatedTo("");
  }

  function openCreateDialog() {
    setEditingClient(undefined);
    setFormOpen(true);
  }

  function openEditDialog(client: DemoClient) {
    setEditingClient(client);
    setFormOpen(true);
  }

  function saveClient(values: DemoClientDraft) {
    if (editingClient) {
      setClients((current) =>
        current.map((client) => (client.id === editingClient.id ? { ...client, ...values } : client)),
      );
      return;
    }

    setClients((current) => {
      const sequence = current.length + 1;
      return [
        {
          ...values,
          id: `demo-client-${sequence}`,
          code: `DEM-${String(sequence).padStart(3, "0")}`,
          vehiclesCount: 0,
          subscriptionsCount: 0,
          accessStatus: "disabled",
          createdAt: new Date().toISOString(),
        },
        ...current,
      ];
    });
  }

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <PageHeader
        title="Gestion des clients"
        description="Suivez les clients de votre portefeuille, leurs offres, leurs souscriptions et leur parc."
        actions={
          <Button onClick={openCreateDialog}>
            <Plus data-icon="inline-start" />
            Nouveau client
          </Button>
        }
      />

      <Alert>
        <Building2 aria-hidden="true" />
        <AlertTitle>Prototype en attente des API</AlertTitle>
        <AlertDescription>
          Les données sont fictives. Les ajouts et modifications restent temporaires dans cette page et ne sont pas
          enregistrés sur le serveur.
        </AlertDescription>
      </Alert>

      <div className={metricGridClass}>
        <MetricCard
          icon={Building2}
          label="Clients du portefeuille"
          value={clients.length}
          hint="Tous statuts confondus."
        />
        <MetricCard icon={CircleCheck} label="Actifs" value={activeCount} hint="Clients actifs dans l’exemple." />
        <MetricCard icon={UserRound} label="Prospects" value={prospectCount} hint="Prospects du portefeuille fictif." />
        <MetricCard icon={CirclePause} label="Suspendus" value={suspendedCount} hint="Statut commercial suspendu." />
      </div>

      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <InputGroup className="md:max-w-lg">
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

        <div className="flex flex-1 flex-wrap items-center gap-2 xl:justify-end">
          <Select value={offerFilter} onValueChange={setOfferFilter}>
            <SelectTrigger size="sm">
              <span className="text-muted-foreground">Offre :</span>
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" align="end">
              <SelectGroup>
                <SelectItem value={ALL}>Toutes</SelectItem>
                {offers.map((offer) => (
                  <SelectItem key={offer} value={offer}>
                    {offer}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as ClientFilter)}>
            <SelectTrigger size="sm">
              <span className="text-muted-foreground">Statut :</span>
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" align="end">
              <SelectGroup>
                <SelectItem value={ALL}>Tous</SelectItem>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <span className="text-muted-foreground text-sm">Créé du</span>
          <Input
            type="date"
            aria-label="Créé à partir du"
            className="h-8 w-36"
            value={createdFrom}
            onChange={(event) => setCreatedFrom(event.target.value)}
          />
          <span className="text-muted-foreground text-sm">au</span>
          <Input
            type="date"
            aria-label="Créé jusqu’au"
            className="h-8 w-36"
            value={createdTo}
            onChange={(event) => setCreatedTo(event.target.value)}
          />

          <Select value={accessFilter} onValueChange={(value) => setAccessFilter(value as AccessFilter)}>
            <SelectTrigger size="sm">
              <span className="text-muted-foreground">Accès :</span>
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" align="end">
              <SelectGroup>
                <SelectItem value={ALL}>Tous</SelectItem>
                <SelectItem value="enabled">Actifs</SelectItem>
                <SelectItem value="disabled">Désactivés</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          {hasFilters ? (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              Effacer les filtres
            </Button>
          ) : null}
        </div>
      </div>

      <Card>
        <CardContent className="px-0 pt-0">
          <div className="border-b px-4 py-3 text-muted-foreground text-sm sm:px-6">
            {filteredClients.length} résultat{filteredClients.length === 1 ? "" : "s"} · portefeuille de démonstration
          </div>

          {filteredClients.length === 0 ? (
            <div className="px-4">
              <EmptyState
                icon={<Search />}
                title="Aucun client trouvé"
                description="Modifiez votre recherche ou ajustez les filtres."
                action={
                  hasFilters ? (
                    <Button variant="outline" size="sm" onClick={resetFilters}>
                      Effacer les filtres
                    </Button>
                  ) : undefined
                }
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table className="**:data-[slot='table-cell']:px-4 **:data-[slot='table-head']:px-4">
                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead className="hidden md:table-cell">Responsable</TableHead>
                    <TableHead className="hidden xl:table-cell">Téléphone</TableHead>
                    <TableHead className="hidden xl:table-cell">Offre</TableHead>
                    <TableHead className="hidden text-right lg:table-cell">Véhicules</TableHead>
                    <TableHead className="hidden text-right lg:table-cell">Souscriptions</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="hidden sm:table-cell">Accès client</TableHead>
                    <TableHead className="hidden 2xl:table-cell">Créé le</TableHead>
                    <TableHead className="w-12">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell>
                        <div className="flex min-w-44 flex-col gap-1">
                          <Link
                            href={`/dashboard/client-management/${client.id}`}
                            prefetch={false}
                            className="font-medium text-foreground hover:underline"
                          >
                            {client.name}
                          </Link>
                          <span className="flex items-center gap-1 text-muted-foreground text-xs">
                            <span className="font-mono">{client.code}</span>
                            <span aria-hidden="true">·</span>
                            <MapPin aria-hidden="true" />
                            {client.city || "Ville non renseignée"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex min-w-44 flex-col">
                          <span>{client.contactName || "Responsable non renseigné"}</span>
                          <span className="text-muted-foreground text-xs">{client.email || "E-mail non renseigné"}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden whitespace-nowrap xl:table-cell">{client.phone || "—"}</TableCell>
                      <TableCell className="hidden text-muted-foreground xl:table-cell">{client.offer}</TableCell>
                      <TableCell className="hidden text-right tabular-nums lg:table-cell">
                        {client.vehiclesCount}
                      </TableCell>
                      <TableCell className="hidden text-right tabular-nums lg:table-cell">
                        {client.subscriptionsCount}
                      </TableCell>
                      <TableCell>
                        <StatusBadge tone={STATUS_TONES[client.status]}>{STATUS_LABELS[client.status]}</StatusBadge>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <StatusBadge tone={ACCESS_TONES[client.accessStatus]}>
                          {ACCESS_LABELS[client.accessStatus]}
                        </StatusBadge>
                      </TableCell>
                      <TableCell className="hidden whitespace-nowrap text-muted-foreground 2xl:table-cell">
                        {formatCreatedDate(client.createdAt)}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Modifier ${client.name} dans le prototype`}
                            onClick={() => openEditDialog(client)}
                          >
                            <Pencil />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <ClientFormDialog open={formOpen} onOpenChange={setFormOpen} client={editingClient} onSave={saveClient} />
    </div>
  );
}
