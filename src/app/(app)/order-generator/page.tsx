import PageHeader from "@/components/page-header";
import OrderGeneratorForm from "./_components/order-generator-form";

export default function OrderGeneratorPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Order Script Generator"
        description="Fill in the details to generate an order script."
      />
      <OrderGeneratorForm />
    </div>
  );
}
