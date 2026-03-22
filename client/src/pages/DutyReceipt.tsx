import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Download, ArrowLeft } from "lucide-react";
import { useRef } from "react";

export default function DutyReceipt() {
  const [, navigate] = useLocation();
  const [match, params] = useRoute("/receipt/:logId");
  const receiptRef = useRef<HTMLDivElement>(null);

  const { data: dutyLog, isLoading } = trpc.duty.getById.useQuery(
    { logId: parseInt(params?.logId || "0") },
    { enabled: !!params?.logId }
  );

  const handlePrint = () => {
    if (receiptRef.current) {
      const printWindow = window.open("", "", "height=600,width=800");
      if (printWindow) {
        printWindow.document.write("<html><head><title>Duty Receipt</title>");
        printWindow.document.write("<style>");
        printWindow.document.write("body { font-family: Arial, sans-serif; padding: 20px; }");
        printWindow.document.write(".receipt { max-width: 600px; margin: 0 auto; border: 2px solid #333; padding: 20px; }");
        printWindow.document.write(".header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #333; padding-bottom: 10px; }");
        printWindow.document.write(".logo { font-size: 24px; font-weight: bold; color: #BF6013; }");
        printWindow.document.write(".title { font-size: 18px; font-weight: bold; margin-top: 10px; }");
        printWindow.document.write(".section { margin: 15px 0; }");
        printWindow.document.write(".label { font-weight: bold; color: #333; }");
        printWindow.document.write(".value { margin-left: 10px; }");
        printWindow.document.write(".footer { text-align: center; margin-top: 30px; border-top: 2px solid #333; padding-top: 10px; font-size: 12px; }");
        printWindow.document.write("</style></head><body>");
        printWindow.document.write(receiptRef.current.innerHTML);
        printWindow.document.write("</body></html>");
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{
        background: "linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 50%, #BF6013 100%)",
      }}>
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  if (!dutyLog) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{
        background: "linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 50%, #BF6013 100%)",
      }}>
        <Card className="bg-white/95 backdrop-blur border-0 rounded-3xl shadow-lg max-w-md w-full mx-4">
          <CardContent className="pt-8 text-center">
            <p className="text-gray-600">Duty log not found</p>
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
            <CardTitle>Duty Receipt</CardTitle>
          </CardHeader>
          <CardContent className="pt-8">
            <div ref={receiptRef} className="bg-white border-2 border-gray-800 p-8 rounded-lg">
              {/* Header */}
              <div className="text-center mb-6 pb-4 border-b-2 border-gray-800">
                <div className="text-3xl font-bold text-orange-600">SC</div>
                <p className="text-lg font-bold">CEIT-SC Office Duty Tracker</p>
                <p className="text-sm text-gray-600">Duty Receipt</p>
              </div>

              {/* Receipt Details */}
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-bold text-gray-700">Officer Name:</p>
                    <p className="text-gray-900">{dutyLog.fullName}</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-700">Student Number:</p>
                    <p className="text-gray-900">{dutyLog.studentNumber}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-bold text-gray-700">Committee:</p>
                    <p className="text-gray-900">{dutyLog.committee}</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-700">Position:</p>
                    <p className="text-gray-900">{dutyLog.position}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-bold text-gray-700">Duty Date:</p>
                    <p className="text-gray-900">
                      {new Date(dutyLog.dutyDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-700">Status:</p>
                    <p className="text-gray-900">{dutyLog.status}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t-2 border-b-2 border-gray-300 py-4 my-4">
                  <div>
                    <p className="font-bold text-gray-700">Time In:</p>
                    <p className="text-gray-900 text-lg font-bold">{dutyLog.timeIn}</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-700">Time Out:</p>
                    <p className="text-gray-900 text-lg font-bold">{dutyLog.timeOut || "N/A"}</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-700">Total Hours:</p>
                    <p className="text-orange-600 text-lg font-bold">
                      {typeof dutyLog.totalHours === 'number' ? (dutyLog.totalHours as number).toFixed(2) : dutyLog.totalHours || 0}
                    </p>
                  </div>
                </div>

                <div className="text-center text-xs text-gray-500 pt-4">
                  <p>Receipt ID: {dutyLog.id}</p>
                  <p>Generated: {new Date().toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <Button
                className="flex-1 bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-xl"
                onClick={handlePrint}
              >
                <Download className="w-4 h-4 mr-2" />
                Print/Download
              </Button>
              <Button
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={() => navigate("/")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
