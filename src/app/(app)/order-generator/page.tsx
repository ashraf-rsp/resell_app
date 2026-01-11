import PageHeader from '@/components/page-header';
import OrderGeneratorClient from './_components/order-generator-client';
import { Card, CardContent } from '@/components/ui/card';

export default function OrderGeneratorPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Order Script Generator"
        description="Fill in the details to generate a formatted order script to send to your seller."
      />
      <Card>
        <CardContent className="pt-6">
          <OrderGeneratorClient />
        </CardContent>
      </Card>
    </div>
  );
}
