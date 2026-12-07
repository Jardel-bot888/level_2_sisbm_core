import {
  BellRing,
  Building2,
  CalendarClock,
  CarFront,
  CreditCard,
  FileText,
  LayoutDashboard,
  MapPinned,
  Settings2,
  ShieldCheck,
  Users,
  UsersRound,
} from "lucide-react";

import type { NavGroup } from "@/navigation/types";

/** Navigation métier de l'espace distributeur (niveau 2). */
export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    items: [
      { id: "org-home", title: "Tableau de bord", url: "/dashboard", icon: LayoutDashboard },
      { id: "billing", title: "Facturation", url: "/dashboard/billing", icon: CreditCard },
      { id: "reports", title: "Rapport", url: "/dashboard/reports", icon: FileText },
    ],
  },
  {
    id: 2,
    label: "Offre et clients",
    collapsible: true,
    items: [
      { id: "client-space", title: "Espace clients", url: "/dashboard/client-space", icon: Building2 },
      { id: "client-management", title: "Gestion des clients", url: "/dashboard/client-management", icon: Users },
      {
        id: "supervision",
        title: "Supervision",
        icon: MapPinned,
        subItems: [
          { id: "fleet", title: "Carte et véhicules", url: "/dashboard/fleet", icon: MapPinned },
          { id: "clock", title: "Gestion horaire", url: "/dashboard/clock", icon: CalendarClock },
        ],
      },
      {
        id: "subscriptions",
        title: "Gestion des souscriptions",
        url: "/dashboard/subscriptions",
        icon: FileText,
      },
    ],
  },
  {
    id: 3,
    label: "Alertes et notifications",
    collapsible: true,
    items: [{ id: "alerts", title: "Centre des alertes", url: "/dashboard/alerts", icon: BellRing }],
  },
  {
    id: 4,
    label: "Parc et conducteurs",
    collapsible: true,
    items: [
      { id: "vehicles", title: "Gestion des véhicules", url: "/dashboard/vehicles", icon: CarFront },
      { id: "drivers", title: "Gestion des conducteurs", url: "/dashboard/driver", icon: UsersRound },
    ],
  },
  {
    id: 5,
    label: "Administration et habilitation",
    collapsible: true,
    items: [
      { id: "users", title: "Utilisateurs", url: "/dashboard/users", icon: Users },
      { id: "roles", title: "Rôles et permissions", url: "/dashboard/roles", icon: ShieldCheck },
    ],
  },
  {
    id: 6,
    label: "Paramètres",
    collapsible: true,
    items: [{ id: "trackers", title: "Trackers", url: "/dashboard/device", icon: Settings2 }],
  },
];
