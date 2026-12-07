"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import type { DemoClient, DemoClientDraft, DemoClientStatus, DemoOffer } from "./demo-clients";

type ClientFormValues = DemoClientDraft;

const EMPTY_VALUES: ClientFormValues = {
  name: "",
  contactName: "",
  email: "",
  phone: "",
  city: "",
  offer: "À définir",
  status: "prospect",
};

const OFFERS: DemoOffer[] = ["À définir", "Essentiel", "Professionnel", "Entreprise"];
const STATUSES: { value: DemoClientStatus; label: string }[] = [
  { value: "active", label: "Actif" },
  { value: "prospect", label: "Prospect" },
  { value: "suspended", label: "Suspendu" },
];

export function ClientFormDialog({
  open,
  onOpenChange,
  client,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client?: DemoClient;
  onSave: (values: ClientFormValues) => void;
}) {
  const [values, setValues] = useState<ClientFormValues>(EMPTY_VALUES);

  useEffect(() => {
    if (!open) return;
    setValues(
      client
        ? {
            name: client.name,
            contactName: client.contactName,
            email: client.email,
            phone: client.phone,
            city: client.city,
            offer: client.offer,
            status: client.status,
          }
        : EMPTY_VALUES,
    );
  }, [open, client]);

  function update<K extends keyof ClientFormValues>(key: K, value: ClientFormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave({ ...values, name: values.name.trim() });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{client ? "Modifier le client (prototype)" : "Nouveau client (prototype)"}</DialogTitle>
          <DialogDescription>
            Les informations restent temporaires dans cette page. Aucun client n’est créé sur le serveur.
          </DialogDescription>
        </DialogHeader>

        <form id="demo-client-form" onSubmit={submit}>
          <FieldGroup className="gap-4">
            <Field className="gap-1.5">
              <FieldLabel htmlFor="demo-client-name">Raison sociale</FieldLabel>
              <Input
                id="demo-client-name"
                required
                maxLength={120}
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Ex. Transports Kassi"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field className="gap-1.5">
                <FieldLabel htmlFor="demo-client-contact">Contact principal</FieldLabel>
                <Input
                  id="demo-client-contact"
                  value={values.contactName}
                  onChange={(event) => update("contactName", event.target.value)}
                  placeholder="Nom du contact"
                />
              </Field>
              <Field className="gap-1.5">
                <FieldLabel htmlFor="demo-client-city">Ville</FieldLabel>
                <Input
                  id="demo-client-city"
                  value={values.city}
                  onChange={(event) => update("city", event.target.value)}
                  placeholder="Abidjan"
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field className="gap-1.5">
                <FieldLabel htmlFor="demo-client-email">E-mail</FieldLabel>
                <Input
                  id="demo-client-email"
                  type="email"
                  value={values.email}
                  onChange={(event) => update("email", event.target.value)}
                  placeholder="contact@exemple.ci"
                />
              </Field>
              <Field className="gap-1.5">
                <FieldLabel htmlFor="demo-client-phone">Téléphone</FieldLabel>
                <Input
                  id="demo-client-phone"
                  type="tel"
                  value={values.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  placeholder="+225 07 00 00 00 00"
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field className="gap-1.5">
                <FieldLabel htmlFor="demo-client-offer">Offre</FieldLabel>
                <Select value={values.offer} onValueChange={(value) => update("offer", value as DemoOffer)}>
                  <SelectTrigger id="demo-client-offer" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      {OFFERS.map((offer) => (
                        <SelectItem key={offer} value={offer}>
                          {offer}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field className="gap-1.5">
                <FieldLabel htmlFor="demo-client-status">Statut</FieldLabel>
                <Select value={values.status} onValueChange={(value) => update("status", value as DemoClientStatus)}>
                  <SelectTrigger id="demo-client-status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      {STATUSES.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </FieldGroup>
        </form>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button type="submit" form="demo-client-form">
            {client ? "Enregistrer dans le prototype" : "Ajouter au prototype"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
