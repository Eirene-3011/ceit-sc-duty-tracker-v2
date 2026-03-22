import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const COMMITTEES = [
  "Internal Affairs",
  "External Affairs",
  "Records and Documentation",
  "Finance and Budget Management",
  "Audit Planning and Risk Assessment",
  "Operations and Implementation",
  "Public Relations",
  "Business Affairs and Procurement",
  "Social and Environmental Awareness",
  "Sports, Culture, and the Arts",
  "Student Rights and Welfare",
  "Council Officer",
  "Others",
];

export default function ManageUsers() {
  const [, navigate] = useLocation();
  const [filterCommittee, setFilterCommittee] = useState("");
  
  const { data: officers } = trpc.officer.getAll.useQuery();

  const deleteMutation = trpc.officer.delete.useMutation({
    onSuccess: () => {
      toast.success("Officer deleted successfully");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const filteredOfficers = officers?.filter(
    (o) => !filterCommittee || o.committee === filterCommittee
  );

  return (
    <div className="min-h-screen" style={{
      background: "linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 50%, #BF6013 100%)",
    }}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-white/20" style={{
        background: "rgba(255, 255, 255, 0.1)",
      }}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-white font-bold text-lg">Manage Users</h1>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/20"
              onClick={() => navigate("/admin-dashboard")}
            >
              Dashboard
            </Button>
            <Button
              variant="ghost"
              className="text-white hover:bg-white/20"
              onClick={() => navigate("/")}
            >
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg">
          <CardHeader className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-t-3xl">
            <CardTitle>Officers</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="mb-4">
              <Label>Filter by Committee</Label>
              <Select value={filterCommittee} onValueChange={setFilterCommittee}>
                <SelectTrigger className="rounded-lg">
                  <SelectValue placeholder="All Committees" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Committees</SelectItem>
                  {COMMITTEES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {!filteredOfficers || filteredOfficers.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No officers found</p>
              ) : (
                filteredOfficers.map((officer) => (
                  <div
                    key={officer.id}
                    className="border border-gray-200 rounded-lg p-4 flex justify-between items-start hover:bg-gray-50 transition"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{officer.fullName}</p>
                      <p className="text-sm text-gray-600">{officer.studentNumber}</p>
                      <p className="text-xs text-gray-500 mt-1">{officer.committee} • {officer.position}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this officer?")) {
                          deleteMutation.mutate({ studentNumber: officer.studentNumber });
                        }
                      }}
                      className="rounded-lg"
                    >
                      Delete
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
