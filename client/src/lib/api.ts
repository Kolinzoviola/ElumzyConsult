import type { Appointment, InsertAppointment } from "@shared/schema";

export async function createAppointment(data: InsertAppointment): Promise<Appointment> {
  const response = await fetch("/api/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create appointment");
  }

  return response.json();
}

export async function getAppointments(): Promise<Appointment[]> {
  const response = await fetch("/api/appointments");
  
  if (!response.ok) {
    throw new Error("Failed to fetch appointments");
  }

  return response.json();
}

export async function updateAppointmentStatus(id: number, status: string): Promise<Appointment> {
  const response = await fetch(`/api/appointments/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to update appointment");
  }

  return response.json();
}
