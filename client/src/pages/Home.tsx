import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, CheckCircle, Clock, Users } from "lucide-react";
import { toast } from "sonner";
import { useLocation } from "wouter";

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

const PASSWORD_REQUIRED_POSITIONS = ["AMBUSH", "Vice Chairperson", "Secretary General", "Assistant Secretary General"];

export default function Home() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [loginStudentNumber, setLoginStudentNumber] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerData, setRegisterData] = useState({
    fullName: "",
    studentNumber: "",
    committee: "",
    position: "",
    courseYearSection: "",
    age: "",
    contactNumber: "",
    address: "",
  });

  const { data: stats } = trpc.stats.getOfficerStats.useQuery();
  const { data: dutyLogs, refetch: refetchDutyLogs } = trpc.duty.getTodaysDutyLogs.useQuery();
  
  const loginMutation = trpc.duty.loginForDuty.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      setLoginStudentNumber("");
      setLoginPassword("");
      refetchDutyLogs();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const registerMutation = trpc.officer.register.useMutation({
    onSuccess: () => {
      toast.success("Officer registered successfully!");
      setRegisterData({
        fullName: "",
        studentNumber: "",
        committee: "",
        position: "",
        courseYearSection: "",
        age: "",
        contactNumber: "",
        address: "",
      });
      setActiveTab("login");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({
      studentNumber: loginStudentNumber,
      password: loginPassword || undefined,
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate({
      fullName: registerData.fullName,
      studentNumber: registerData.studentNumber,
      committee: registerData.committee as any,
      position: registerData.position,
      courseYearSection: registerData.courseYearSection,
      age: parseInt(registerData.age),
      contactNumber: registerData.contactNumber,
      address: registerData.address,
    });
  };

  const handleLogout = (logId: number) => {
    const logoutMutation = trpc.duty.logoutFromDuty.useMutation({
      onSuccess: (data) => {
        toast.success(data.message);
        refetchDutyLogs();
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
    logoutMutation.mutate({ logId });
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
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center font-bold text-orange-600">
              SC
            </div>
            <h1 className="text-white font-bold text-lg">CEIT-SC Office Duty Tracker</h1>
          </div>
          <Button
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={() => navigate("/admin-login")}
          >
            Admin Portal
          </Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-0 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300 text-sm">Total Officers</p>
                  <p className="text-4xl font-bold">{stats?.totalOfficers || 0}</p>
                </div>
                <Users className="w-12 h-12 opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-0 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300 text-sm">Active Duties</p>
                  <p className="text-4xl font-bold">{stats?.activeDuties || 0}</p>
                </div>
                <Clock className="w-12 h-12 opacity-50" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-1">
            <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg">
              <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-t-3xl">
                <CardTitle>{activeTab === "login" ? "Log In for Duty" : "Register Officer"}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex gap-2 mb-6">
                  <Button
                    variant={activeTab === "login" ? "default" : "outline"}
                    onClick={() => setActiveTab("login")}
                    className="flex-1"
                  >
                    Login
                  </Button>
                  <Button
                    variant={activeTab === "register" ? "default" : "outline"}
                    onClick={() => setActiveTab("register")}
                    className="flex-1"
                  >
                    Register
                  </Button>
                </div>

                {activeTab === "login" ? (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <Label>Student Number *</Label>
                      <Input
                        placeholder="Enter your student number"
                        value={loginStudentNumber}
                        onChange={(e) => setLoginStudentNumber(e.target.value)}
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label>Password (if required)</Label>
                      <Input
                        type="password"
                        placeholder="Enter password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="rounded-xl"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-xl"
                      disabled={loginMutation.isPending}
                    >
                      {loginMutation.isPending ? "Logging in..." : "Start Duty"}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleRegister} className="space-y-4 max-h-96 overflow-y-auto">
                    <div>
                      <Label>Full Name *</Label>
                      <Input
                        placeholder="Full name"
                        value={registerData.fullName}
                        onChange={(e) => setRegisterData({ ...registerData, fullName: e.target.value })}
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label>Student Number *</Label>
                      <Input
                        placeholder="Student number"
                        value={registerData.studentNumber}
                        onChange={(e) => setRegisterData({ ...registerData, studentNumber: e.target.value })}
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label>Committee *</Label>
                      <Select value={registerData.committee} onValueChange={(v) => setRegisterData({ ...registerData, committee: v })}>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select committee" />
                        </SelectTrigger>
                        <SelectContent>
                          {COMMITTEES.map((c) => (
                            <SelectItem key={c} value={c}>{c}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Position *</Label>
                      <Select value={registerData.position} onValueChange={(v) => setRegisterData({ ...registerData, position: v })}>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select position" />
                        </SelectTrigger>
                        <SelectContent>
                          {POSITIONS.map((p) => (
                            <SelectItem key={p} value={p}>{p}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Course/Year/Section *</Label>
                      <Input
                        placeholder="e.g., BS IT 3-A"
                        value={registerData.courseYearSection}
                        onChange={(e) => setRegisterData({ ...registerData, courseYearSection: e.target.value })}
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label>Age *</Label>
                      <Input
                        type="number"
                        placeholder="Age"
                        value={registerData.age}
                        onChange={(e) => setRegisterData({ ...registerData, age: e.target.value })}
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label>Contact Number</Label>
                      <Input
                        placeholder="Contact number"
                        value={registerData.contactNumber}
                        onChange={(e) => setRegisterData({ ...registerData, contactNumber: e.target.value })}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label>Address</Label>
                      <Input
                        placeholder="Address"
                        value={registerData.address}
                        onChange={(e) => setRegisterData({ ...registerData, address: e.target.value })}
                        className="rounded-xl"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-xl"
                      disabled={registerMutation.isPending}
                    >
                      {registerMutation.isPending ? "Registering..." : "Register Officer"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Guidelines */}
            <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg mt-4">
              <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-t-3xl">
                <CardTitle className="text-base">How to Use</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 text-sm space-y-2">
                <p>✓ Log in using your student number</p>
                <p>✓ Password required for: AMBUSH, Vice Chairperson, Secretary General, Assistant Secretary General</p>
                <p>✓ Duty hours calculated automatically</p>
                <p>✓ Download receipt after logout</p>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Duty Logs */}
          <div className="lg:col-span-2">
            <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg">
              <CardHeader className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-t-3xl">
                <CardTitle>Today's Duty Logs</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                {!dutyLogs || dutyLogs.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No duty logs for today</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {dutyLogs.map((log) => (
                      <div
                        key={log.id}
                        className="border border-gray-200 rounded-xl p-4 hover:bg-gray-50 transition"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900">{log.fullName}</p>
                            <p className="text-sm text-gray-600">{log.committee}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {log.timeIn} {log.timeOut ? `- ${log.timeOut}` : ""} ({typeof log.totalHours === 'number' ? log.totalHours.toFixed(2) : log.totalHours || 0} hrs)
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              log.status === "Ongoing"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                            }`}>
                              {log.status}
                            </span>
                            {log.status === "Ongoing" && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleLogout(log.id)}
                                className="rounded-lg"
                              >
                                Logout
                              </Button>
                            )}
                            {log.status === "Completed" && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => navigate(`/receipt/${log.id}`)}
                                className="rounded-lg"
                              >
                                Receipt
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
