import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAppointments, updateAppointmentStatus } from "@/lib/api";
import type { Appointment } from "@shared/schema";
import { Calendar, Phone, Clock, User } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export default function Admin() {
  const queryClient = useQueryClient();

  const { data: appointments, isLoading } = useQuery({
    queryKey: ["appointments"],
    queryFn: getAppointments,
    refetchInterval: 30000,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      updateAppointmentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      toast.success("Appointment status updated");
    },
    onError: () => {
      toast.error("Failed to update status");
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "confirmed":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "cancelled":
        return "bg-slate-100 text-slate-700 border-slate-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const stats = appointments
    ? {
        total: appointments.length,
        pending: appointments.filter((a) => a.status === "pending").length,
        confirmed: appointments.filter((a) => a.status === "confirmed").length,
        completed: appointments.filter((a) => a.status === "completed").length,
      }
    : { total: 0, pending: 0, confirmed: 0, completed: 0 };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Appointment Dashboard
            </h1>
            <p className="text-slate-600">Manage patient bookings and consultations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">Total Bookings</p>
                  <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">Pending</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.pending}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">Confirmed</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.confirmed}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">Completed</p>
                  <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-slate-500">Loading appointments...</p>
            </div>
          ) : !appointments || appointments.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No appointments yet</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <Card key={appointment.id} data-testid={`card-appointment-${appointment.id}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <User className="w-4 h-4 text-slate-500" />
                              <h3 className="font-bold text-lg text-slate-900" data-testid={`text-patient-name-${appointment.id}`}>
                                {appointment.patientName}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                              <Phone className="w-4 h-4" />
                              <a 
                                href={`tel:${appointment.phoneNumber}`} 
                                className="hover:text-primary"
                                data-testid={`link-phone-${appointment.id}`}
                              >
                                {appointment.phoneNumber}
                              </a>
                            </div>
                          </div>
                          <Badge className={getStatusColor(appointment.status)} data-testid={`badge-status-${appointment.id}`}>
                            {appointment.status}
                          </Badge>
                        </div>

                        <p className="text-slate-600 bg-slate-50 p-3 rounded-lg" data-testid={`text-message-${appointment.id}`}>
                          {appointment.message}
                        </p>

                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Clock className="w-4 h-4" />
                          <span data-testid={`text-created-${appointment.id}`}>
                            {format(new Date(appointment.createdAt), "MMM dd, yyyy 'at' h:mm a")}
                          </span>
                        </div>
                      </div>

                      <div className="flex lg:flex-col gap-2 shrink-0">
                        {appointment.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() =>
                                updateStatusMutation.mutate({
                                  id: appointment.id,
                                  status: "confirmed",
                                })
                              }
                              disabled={updateStatusMutation.isPending}
                              data-testid={`button-confirm-${appointment.id}`}
                            >
                              Confirm
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                updateStatusMutation.mutate({
                                  id: appointment.id,
                                  status: "cancelled",
                                })
                              }
                              disabled={updateStatusMutation.isPending}
                              data-testid={`button-cancel-${appointment.id}`}
                            >
                              Cancel
                            </Button>
                          </>
                        )}
                        {appointment.status === "confirmed" && (
                          <Button
                            size="sm"
                            onClick={() =>
                              updateStatusMutation.mutate({
                                id: appointment.id,
                                status: "completed",
                              })
                            }
                            disabled={updateStatusMutation.isPending}
                            data-testid={`button-complete-${appointment.id}`}
                          >
                            Mark Complete
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
