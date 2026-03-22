import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { User } from "lucide-react";

export default function OfficerProfile() {
  const [, navigate] = useLocation();
  const [match, params] = useRoute("/profile/:studentNumber");

  const { data: officer, isLoading } = trpc.officer.getByStudentNumber.useQuery(
    { studentNumber: params?.studentNumber || "" },
    { enabled: !!params?.studentNumber }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{
        background: "linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 50%, #BF6013 100%)",
      }}>
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  if (!officer) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{
        background: "linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 50%, #BF6013 100%)",
      }}>
        <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg max-w-md w-full mx-4">
          <CardContent className="pt-8 text-center">
            <p className="text-gray-600">Officer not found</p>
            <Button
              className="mt-4 w-full bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-xl"
              onClick={() => navigate("/")}
            >
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{
      background: "linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 50%, #BF6013 100%)",
    }}>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-t-3xl">
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Officer Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Full Name</p>
                  <p className="text-lg font-semibold text-gray-900">{officer.fullName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Student Number</p>
                  <p className="text-lg font-semibold text-gray-900">{officer.studentNumber}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Committee</p>
                  <p className="text-lg font-semibold text-gray-900">{officer.committee}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Position</p>
                  <p className="text-lg font-semibold text-gray-900">{officer.position}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Course/Year/Section</p>
                  <p className="text-lg font-semibold text-gray-900">{officer.courseYearSection}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Age</p>
                  <p className="text-lg font-semibold text-gray-900">{officer.age}</p>
                </div>
              </div>

              {officer.contactNumber && (
                <div>
                  <p className="text-sm text-gray-600">Contact Number</p>
                  <p className="text-lg font-semibold text-gray-900">{officer.contactNumber}</p>
                </div>
              )}

              {officer.address && (
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="text-lg font-semibold text-gray-900">{officer.address}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-gray-600">Member Since</p>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(officer.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <Button
              className="w-full mt-8 bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-xl"
              onClick={() => navigate("/")}
            >
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
