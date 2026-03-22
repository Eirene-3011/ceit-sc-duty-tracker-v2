import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useState } from "react";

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

export default function CommitteeHours() {
  const [, navigate] = useLocation();
  const [filterType, setFilterType] = useState<"all" | "daily" | "weekly" | "monthly">("all");
  const [filterValue, setFilterValue] = useState("");

  const { data: committeeStats } = trpc.stats.getCommitteeStats.useQuery();

  return (
    <div className="min-h-screen" style={{
      background: "linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 50%, #BF6013 100%)",
    }}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-white/20" style={{
        background: "rgba(255, 255, 255, 0.1)",
      }}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-white font-bold text-lg">Committee Hours Report</h1>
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
            <CardTitle>Committee Statistics</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {/* Filters */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <Label>Filter Type</Label>
                <Select value={filterType} onValueChange={(v: any) => setFilterType(v)}>
                  <SelectTrigger className="rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {filterType !== "all" && (
                <div>
                  <Label>
                    {filterType === "daily" && "Date"}
                    {filterType === "weekly" && "Week"}
                    {filterType === "monthly" && "Month"}
                  </Label>
                  <input
                    type={filterType === "daily" ? "date" : "month"}
                    value={filterValue}
                    onChange={(e) => setFilterValue(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Committee Stats */}
            <div className="space-y-3">
              {!committeeStats || committeeStats.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No committee data available</p>
              ) : (
                committeeStats.map((stat) => (
                  <div
                    key={stat.committee}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-900">{stat.committee}</p>
                        <p className="text-sm text-gray-600">{stat.count} officers</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-orange-600">-</p>
                        <p className="text-xs text-gray-500">hours</p>
                      </div>
                    </div>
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
