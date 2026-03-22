import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { LogOut } from "lucide-react";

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

const POSITIONS = [
  "Adviser",
  "President",
  "Chairperson",
  "Vice Chairperson",
  "Secretary General",
  "Assistant Secretary General",
  "AMBUSH",
];

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const [filterCommittee, setFilterCommittee] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [createFormData, setCreateFormData] = useState({
    fullName: "",
    studentNumber: "",
    committee: "",
    position: "",
    courseYearSection: "",
    age: "",
    contactNumber: "",
    address: "",
  });

  const { data: dutyLogs, refetch: refetchDutyLogs } = trpc.duty.getAll.useQuery({
    committee: filterCommittee || undefined,
    date: filterDate || undefined,
  });

  const { data: stats } = trpc.stats.getOfficerStats.useQuery();
  const { data: committeeStats } = trpc.stats.getCommitteeStats.useQuery();

  const createMutation = trpc.officer.register.useMutation({
    onSuccess: () => {
      toast.success("Officer created successfully!");
      setCreateFormData({
        fullName: "",
        studentNumber: "",
        committee: "",
        position: "",
        courseYearSection: "",
        age: "",
        contactNumber: "",
        address: "",
      });
      refetchDutyLogs();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleCreateOfficer = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      fullName: createFormData.fullName,
      studentNumber: createFormData.studentNumber,
      committee: createFormData.committee as any,
      position: createFormData.position,
      courseYearSection: createFormData.courseYearSection,
      age: parseInt(createFormData.age),
      contactNumber: createFormData.contactNumber,
      address: createFormData.address,
    });
  };

  return (
    <div className="min-h-screen" style={{
      background: "linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 50%, #BF6013 100%)",
    }}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-white/20" style={{
        background: "rgba(255, 255, 255, 0.1)",
      }}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-white font-bold text-lg">Admin Dashboard</h1>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/20"
              onClick={() => navigate("/manage-users")}
            >
              Manage Users
            </Button>
            <Button
              variant="ghost"
              className="text-white hover:bg-white/20"
              onClick={() => navigate("/committee-hours")}
            >
              Committee Hours
            </Button>
            <Button
              variant="ghost"
              className="text-white hover:bg-white/20"
              onClick={() => navigate("/")}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-0 text-white">
            <CardContent className="pt-6">
              <p className="text-gray-300 text-sm">Total Officers</p>
              <p className="text-4xl font-bold">{stats?.totalOfficers || 0}</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-0 text-white">
            <CardContent className="pt-6">
              <p className="text-gray-300 text-sm">Active Duties</p>
              <p className="text-4xl font-bold">{stats?.activeDuties || 0}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Create Officer Form */}
          <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg">
            <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-t-3xl">
              <CardTitle>Create Officer</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleCreateOfficer} className="space-y-3 max-h-96 overflow-y-auto">
                <div>
                  <Label className="text-xs">Full Name *</Label>
                  <Input
                    placeholder="Full name"
                    value={createFormData.fullName}
                    onChange={(e) => setCreateFormData({ ...createFormData, fullName: e.target.value })}
                    required
                    className="rounded-lg text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs">Student Number *</Label>
                  <Input
                    placeholder="Student number"
                    value={createFormData.studentNumber}
                    onChange={(e) => setCreateFormData({ ...createFormData, studentNumber: e.target.value })}
                    required
                    className="rounded-lg text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs">Committee *</Label>
                  <Select value={createFormData.committee} onValueChange={(v) => setCreateFormData({ ...createFormData, committee: v })}>
                    <SelectTrigger className="rounded-lg text-sm">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {COMMITTEES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Position *</Label>
                  <Select value={createFormData.position} onValueChange={(v) => setCreateFormData({ ...createFormData, position: v })}>
                    <SelectTrigger className="rounded-lg text-sm">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {POSITIONS.map((p) => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Course/Year/Section *</Label>
                  <Input
                    placeholder="e.g., BS IT 3-A"
                    value={createFormData.courseYearSection}
                    onChange={(e) => setCreateFormData({ ...createFormData, courseYearSection: e.target.value })}
                    required
                    className="rounded-lg text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs">Age *</Label>
                  <Input
                    type="number"
                    placeholder="Age"
                    value={createFormData.age}
                    onChange={(e) => setCreateFormData({ ...createFormData, age: e.target.value })}
                    required
                    className="rounded-lg text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs">Contact Number</Label>
                  <Input
                    placeholder="Contact"
                    value={createFormData.contactNumber}
                    onChange={(e) => setCreateFormData({ ...createFormData, contactNumber: e.target.value })}
                    className="rounded-lg text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs">Address</Label>
                  <Input
                    placeholder="Address"
                    value={createFormData.address}
                    onChange={(e) => setCreateFormData({ ...createFormData, address: e.target.value })}
                    className="rounded-lg text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-lg text-sm"
                  disabled={createMutation.isPending}
                >
                  {createMutation.isPending ? "Creating..." : "Create Officer"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Duty Logs */}
          <div className="lg:col-span-2">
            <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg">
              <CardHeader className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-t-3xl">
                <CardTitle>Duty Logs</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                {/* Filters */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <Label className="text-xs">Committee</Label>
                    <Select value={filterCommittee} onValueChange={setFilterCommittee}>
                      <SelectTrigger className="rounded-lg text-sm">
                        <SelectValue placeholder="All" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Committees</SelectItem>
                        {COMMITTEES.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs">Date</Label>
                    <Input
                      type="date"
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                      className="rounded-lg text-sm"
                    />
                  </div>
                </div>

                {/* Logs Table */}
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {!dutyLogs || dutyLogs.length === 0 ? (
                    <p className="text-center text-gray-500 py-4">No duty logs found</p>
                  ) : (
                    dutyLogs.map((log) => (
                      <div
                        key={log.id}
                        className="border border-gray-200 rounded-lg p-3 text-sm hover:bg-gray-50 transition"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-gray-900">{log.fullName}</p>
                            <p className="text-xs text-gray-600">{log.committee} • {log.position}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {log.timeIn} {log.timeOut ? `- ${log.timeOut}` : ""} ({typeof log.totalHours === 'number' ? (log.totalHours as number).toFixed(2) : log.totalHours || 0} hrs)
                            </p>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            log.status === "Ongoing"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}>
                            {log.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
