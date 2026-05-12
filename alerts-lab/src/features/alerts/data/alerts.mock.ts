import type { SecurityAlert } from '../types/alerts.types';

export const mockAlerts: SecurityAlert[] = [
    {
      id: "alert-1",
      title: "Suspicious login attempt",
      description: "Login attempt detected from an unusual location.",
      severity: "critical",
      status: "open",
      source: "Authentication Service",
      createdAt: "2026-05-12T08:15:00Z",
      affectedUser: {
        id: "user-1",
        name: "Daniel Cohen",
        email: "daniel@example.com",
      },
    },
    {
      id: "alert-2",
      title: "Multiple failed password attempts",
      description: "User failed to login 7 times within 3 minutes.",
      severity: "high",
      status: "investigating",
      source: "Identity Provider",
      createdAt: "2026-05-12T09:40:00Z",
      affectedUser: {
        id: "user-2",
        name: "Maya Levi",
        email: "maya@example.com",
      },
    },
    {
      id: "alert-3",
      title: "New device detected",
      description: "A new device was used to access the account.",
      severity: "medium",
      status: "open",
      source: "Device Monitoring",
      createdAt: "2026-05-11T18:20:00Z",
      affectedUser: {
        id: "user-3",
        name: "Adam Bar",
        email: "adam@example.com",
      },
    },
    {
      id: "alert-4",
      title: "Policy violation",
      description: "User attempted to access restricted resources.",
      severity: "high",
      status: "open",
      source: "Access Control",
      createdAt: "2026-05-10T12:00:00Z",
      affectedUser: {
        id: "user-4",
        name: "Noa Shalev",
        email: "noa@example.com",
      },
    }
   ];
   