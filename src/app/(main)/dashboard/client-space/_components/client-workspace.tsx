"use client";

import Link from "next/link";

import {
  BellRing,
  Building2,
  CalendarClock,
  CarFront,
  CreditCard,
  FileText,
  LayoutDashboard,
  MapPinned,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/query-state";
import { StatusBadge } from "@/components/status-badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useClientManagementState } from "@/features/client-management/client-management-state";

const WORKSPACE_MODULES = [
  {
    value: "vehicles",
    label: "Carte et véhicules",
    icon: CarFront,
    description: "Suivi de la flotte, positions et état des véhicules rattachés à ce client.",
  },
  {
    value: "schedules",
    label: "Gestion horaire",
    icon: CalendarClock,
    description: "Horaires et plages de fonctionnement configurés pour ce client.",
  },
  {
    value: "zones",
    label: "Zones géographiques",
    icon: MapPinned,
    description: "Zones et périmètres géographiques associés au parc du client.",
  },
  {
    value: "speed",
    label: "Contrôle de vitesse",
    icon: ShieldCheck,
    description: "Paramètres et événements de contrôle de vitesse pour ce client.",
  },
  {
    value: "rules",
    label: "Moteur de règles",
    icon: ShieldCheck,
    description: "Règles métier et notifications appliquées au périmètre du client.",
  },
  {
    value: "drivers",
    label: "Conducteurs",
    icon: UsersRound,
    description: "Conducteurs rattachés au client et informations de suivi associées.",
  },
  {
    value: "reports",
    label: "Rapports",
    icon: FileText,
    description: "Rapports opérationnels disponibles pour le client sélectionné.",
  },
  {
    value: "incidents",
    label: "Incidents",
    icon: BellRing,
    description: "Déclarations et suivi des incidents concernant ce client.",
  },
] as const;

const STATUS_LABELS = {
  active: "Actif",
  prospect: "Prospect",
  suspended: "Suspendu",
} as const;

const STATUS_TONES = {
  active: "success",
  prospect: "warning",
  suspended: "neutral",
} as const;

function PendingModule({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <Alert>
          <AlertTitle>En attente de l’API distributeur</AlertTitle>
          <AlertDescription>
            Cette vue sera chargée avec les données du client sélectionné. Les écrans globaux du distributeur ne sont
            pas réutilisés ici afin de ne pas afficher les données d’un autre périmètre.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

export function ClientWorkspace({ clientId }: { clientId: string }) {
  const { clients } = useClientManagementState();
  const client = clients.find((item) => item.id === clientId);

  if (!client) {
    return (
      <EmptyState
        icon={<Building2 />}
        title="Client introuvable"
        description="Ce client n’existe pas dans les données de démonstration de la session."
        action={
          <Button variant="outline" asChild>
            <Link href="/dashboard/client-space">Retour à l’espace clients</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <Button variant="ghost" size="sm" asChild className="-ml-2 self-start">
        <Link href="/dashboard/client-space" prefetch={false}>
          <Building2 data-icon="inline-start" />
          Espace clients
        </Link>
      </Button>

      <PageHeader
        title={client.name}
        description={`Espace opérationnel · ${client.code} · ${client.city || "Ville non renseignée"}`}
      >
        <StatusBadge tone={STATUS_TONES[client.status]}>{STATUS_LABELS[client.status]}</StatusBadge>
      </PageHeader>

      <Alert>
        <Building2 aria-hidden="true" />
        <AlertTitle>Prototype en attente des API distributeur</AlertTitle>
        <AlertDescription>
          Cet espace est distinct de la fiche commerciale. Les indicateurs ci-dessous sont fictifs; les vues
          opérationnelles ne sont pas encore reliées à une API. En production, le serveur devra vérifier que ce client
          appartient au portefeuille du distributeur connecté.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <MetricCard
          icon={CarFront}
          label="Véhicules associés"
          value={client.vehiclesCount}
          hint="Valeur indicative de démonstration."
        />
        <MetricCard
          icon={CreditCard}
          label="Souscriptions"
          value={client.subscriptionsCount}
          hint="Total fictif issu du portefeuille."
        />
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="!h-auto flex-wrap justify-start">
          <TabsTrigger value="overview">
            <LayoutDashboard data-icon="inline-start" />
            Vue d’ensemble
          </TabsTrigger>
          {WORKSPACE_MODULES.map(({ value, label, icon: Icon }) => (
            <TabsTrigger key={value} value={value}>
              <Icon data-icon="inline-start" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="pt-4">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Vue d’ensemble du client</CardTitle>
              <CardDescription>
                Le périmètre est limité au client choisi. Les données affichées sont des exemples et ne proviennent pas
                d’un service opérationnel.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <dt className="text-muted-foreground text-xs">Client</dt>
                  <dd className="font-medium">{client.name}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-muted-foreground text-xs">Responsable</dt>
                  <dd className="font-medium">{client.contactName || "Non renseigné"}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-muted-foreground text-xs">Offre de référence</dt>
                  <dd className="font-medium">{client.offer}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-muted-foreground text-xs">Ville</dt>
                  <dd className="font-medium">{client.city || "Non renseignée"}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </TabsContent>

        {WORKSPACE_MODULES.map((module) => (
          <TabsContent key={module.value} value={module.value} className="pt-4">
            <PendingModule title={module.label} description={module.description} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
