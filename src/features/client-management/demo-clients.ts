export type DemoClientStatus = "active" | "prospect" | "suspended";
export type DemoAccessStatus = "enabled" | "disabled";
export type DemoOffer = "À définir" | "Essentiel" | "Professionnel" | "Entreprise";

export interface DemoClient {
  id: string;
  code: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  vehiclesCount: number;
  subscriptionsCount: number;
  offer: DemoOffer;
  status: DemoClientStatus;
  accessStatus: DemoAccessStatus;
  createdAt: string;
}

export type DemoClientDraft = Pick<
  DemoClient,
  "name" | "contactName" | "email" | "phone" | "city" | "offer" | "status"
>;

export const DEMO_CLIENTS: DemoClient[] = [
  {
    id: "demo-client-1",
    code: "DEM-001",
    name: "Transports Kassi",
    contactName: "Awa Kassi",
    email: "awa.kassi@example.test",
    phone: "+225 07 00 00 10 01",
    city: "Abidjan",
    vehiclesCount: 18,
    subscriptionsCount: 2,
    offer: "Professionnel",
    status: "active",
    accessStatus: "enabled",
    createdAt: "2026-03-14T00:00:00.000Z",
  },
  {
    id: "demo-client-2",
    code: "DEM-002",
    name: "Logistique Naya",
    contactName: "Moussa Koné",
    email: "m.kone@example.test",
    phone: "+225 07 00 00 10 02",
    city: "Bouaké",
    vehiclesCount: 7,
    subscriptionsCount: 1,
    offer: "Essentiel",
    status: "active",
    accessStatus: "enabled",
    createdAt: "2026-05-02T00:00:00.000Z",
  },
  {
    id: "demo-client-3",
    code: "DEM-003",
    name: "Distribution Lagune",
    contactName: "Nadia Yao",
    email: "n.yao@example.test",
    phone: "+225 07 00 00 10 03",
    city: "Grand-Bassam",
    vehiclesCount: 12,
    subscriptionsCount: 0,
    offer: "Entreprise",
    status: "prospect",
    accessStatus: "disabled",
    createdAt: "2026-08-21T00:00:00.000Z",
  },
  {
    id: "demo-client-4",
    code: "DEM-004",
    name: "Services du Bandama",
    contactName: "Jean Traoré",
    email: "j.traore@example.test",
    phone: "+225 07 00 00 10 04",
    city: "Yamoussoukro",
    vehiclesCount: 4,
    subscriptionsCount: 1,
    offer: "À définir",
    status: "suspended",
    accessStatus: "disabled",
    createdAt: "2026-10-09T00:00:00.000Z",
  },
];
