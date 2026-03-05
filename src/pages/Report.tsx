import { Camera } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ReportForm } from "@/components/report/ReportForm";

const Report = () => {
  return (
    <MainLayout>
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Camera className="h-6 w-6 text-primary" />
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            Citizen Report
          </h1>
        </div>
        <p className="text-muted-foreground max-w-md mx-auto">
          Be the eyes and ears of your community. Submit a field report to help keep your neighbors informed.
        </p>
      </div>

      {/* Report Form */}
      <ReportForm />
    </MainLayout>
  );
};

export default Report;
