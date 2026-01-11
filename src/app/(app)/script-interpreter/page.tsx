import PageHeader from '@/components/page-header';
import ScriptInterpreterClient from './_components/script-interpreter-client';
import { Card, CardContent } from '@/components/ui/card';

export default function ScriptInterpreterPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Intelligent Script Interpretation"
        description="Paste an order script to automatically extract details and populate sales records."
      />
      <Card>
        <CardContent className="pt-6">
          <ScriptInterpreterClient />
        </CardContent>
      </Card>
    </div>
  );
}
