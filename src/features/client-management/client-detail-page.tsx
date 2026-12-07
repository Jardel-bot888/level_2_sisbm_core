"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import Link from "next/link";

import { ArrowLeft, Building2, CreditCard, Pencil, Truck } from "lucide-react";

import { MetricCard, metricGridClass } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/query-state";
import { StatusBadge } from "@/components/status-badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { ClientFormDialog } from "./client-form-dialog";
import { useClientManagementState } from "./client-management-state";
import type { DemoAccessStatus, DemoClient, DemoClientDraft, DemoClientStatus } from "./demo-clients";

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

function DetailField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-muted-foreground text-xs">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}

function formatCreatedDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(value));
}

export function ClientDetailPage({ clientId }: { clientId: string }) {
  const { clients, setClients } = useClientManagementState();
  const [editOpen, setEditOpen] = useState(false);
  const client = clients.find((item) => item.id === clientId);

  function saveClient(values: DemoClientDraft) {
    setClients((current) =>
      current.map((item) => (item.id === clientId ? { ...item, ...values } : item)),
    );
  }

  if (!client) {
    return (
      <div className="flex flex-col gap-4">
        <EmptyState
          icon={<Building2 />}
          title="Client introuvable"
          description="Cette fiche n’existe pas dans les données de démonstration de la session."
          action={
            <Button variant="outline" asChild>
              <Link href="/dashboard/client-management">Retour à la gestion des clients</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <Button variant="ghost" size="sm" asChild className="-ml-2 self-start">
        <Link href="/dashboard/client-management" prefetch={false}>
          <ArrowLeft data-icon="inline-start" />
          Gestion des clients
        </Link>
      </Button>

      <PageHeader
        title={client.name}
        description={`Code ${client.code} · ${client.city || "Ville non renseignée"} · Client de votre portefeuille`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href={`/dashboard/client-space/${client.id}`}>
                Ouvrir l’espace client
              </Link>
            </Button>
            <Button variant="outline" onClick={() => setEditOpen(true)}>
              <Pencil data-icon="inline-start" />
              Modifier
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge tone={STATUS_TONES[client.status]}>Commercial : {STATUS_LABELS[client.status]}</StatusBadge>
        <StatusBadge tone={ACCESS_TONES[client.accessStatus]}>
          Accès client : {ACCESS_LABELS[client.accessStatus]}
        </StatusBadge>
      </div>

      <div className={metricGridClass}>
        <MetricCard
          icon={Building2}
          label="Offre de référence"
          value={client.offer}
          hint="Valeur indicative de démonstration."
        />
        <MetricCard icon={CreditCard} label="Souscriptions" value={client.subscriptionsCount} hint="Total fictif." />
        <MetricCard icon={Truck} label="Véhicules" value={client.vehiclesCount} hint="Total fictif du parc." />
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="!h-auto flex-wrap justify-start">
          <TabsTrigger value="overview">Identité</TabsTrigger>
          <TabsTrigger value="subscriptions">Offres et souscriptions</TabsTrigger>
          <TabsTrigger value="vehicles">Véhicules</TabsTrigger>
          <TabsTrigger value="contacts">Contacts et accès</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="pt-4">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Identité du client</CardTitle>
              <CardDescription>Informations de rattachement au portefeuille distributeur.</CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DetailField label="Raison sociale">{client.name}</DetailField>
                <DetailField label="Code client">
                  <span className="font-mono">{client.code}</span>
                </DetailField>
                <DetailField label="Ville">{client.city || "Non renseignée"}</DetailField>
                <DetailField label="Date d’ajout">{formatCreatedDate(client.createdAt)}</DetailField>
                <DetailField label="Statut commercial">
                  <StatusBadge tone={STATUS_TONES[client.status]}>{STATUS_LABELS[client.status]}</StatusBadge>
                </DetailField>
                <DetailField label="Accès à l’espace client">
                  <StatusBadge tone={ACCESS_TONES[client.accessStatus]}>
                    {ACCESS_LABELS[client.accessStatus]}
                  </StatusBadge>
                </DetailField>
              </dl>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscriptions" className="flex flex-col gap-4 pt-4">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Offre de référence</CardTitle>
              <CardDescription>Offre indicative, à confirmer avec les règles métier du distributeur.</CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DetailField label="Offre">{client.offer}</DetailField>
                <DetailField label="Souscriptions">{client.subscriptionsCount}</DetailField>
              </dl>
            </CardContent>
          </Card>
          <Alert>
            <AlertTitle>Détail des contrats indisponible</AlertTitle>
            <AlertDescription>
              Les périodes, renouvellements et montants seront affichés lorsque l’API de gestion des souscriptions sera
              disponible.
            </AlertDescription>
          </Alert>
        </TabsContent>

        <TabsContent value="vehicles" className="pt-4">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Parc du client</CardTitle>
              <CardDescription>Le détail des véhicules relève de la rubrique Gestion des véhicules.</CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DetailField label="Véhicules associés">{client.vehiclesCount}</DetailField>
                <DetailField label="Détail du parc">Disponible lorsque l’API véhicules sera reliée.</DetailField>
              </dl>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="flex flex-col gap-4 pt-4">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Responsable et coordonnées</CardTitle>
              <CardDescription>Coordonnées d’exemple, non vérifiées.</CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DetailField label="Responsable">{client.contactName || "Non renseigné"}</DetailField>
                <DetailField label="E-mail">{client.email || "Non renseigné"}</DetailField>
                <DetailField label="Téléphone">{client.phone || "Non renseigné"}</DetailField>
                <DetailField label="Ville">{client.city || "Non renseignée"}</DetailField>
              </dl>
            </CardContent>
          </Card>
          <Alert>
            <AlertTitle>Accès à l’espace client</AlertTitle>
            <AlertDescription>
              État indicatif du prototype :{" "}
              <strong>{ACCESS_LABELS[client.accessStatus]}</strong>. La gestion réelle des accès attend l’API dédiée.
            </AlertDescription>
          </Alert>
        </TabsContent>
      </Tabs>

      <Alert>
        <AlertDescription>
          Les informations de cette fiche sont fictives. Les ajouts et modifications restent temporaires dans cette
          session et ne sont pas envoyés au serveur.
        </AlertDescription>
      </Alert>

      <ClientFormDialog open={editOpen} onOpenChange={setEditOpen} client={client} onSave={saveClient} />
    </div>
  );
}
