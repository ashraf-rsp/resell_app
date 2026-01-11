import PageHeader from "@/components/page-header";
import { salesRecords } from "@/lib/data";
import SalesRecordsClient from "./_components/sales-records-client";

export default function SalesRecordsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Sales Records"
        description="View, manage, and add new sales records to keep track of your business."
      />
      <SalesRecordsClient data={salesRecords} />
    </div>
  );
}
