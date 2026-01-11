import PageHeader from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { recentSales, salesData, stats } from '@/lib/data';
import { DollarSign, Package, Users, CreditCard } from 'lucide-react';
import SalesChart from './_components/sales-chart';
import RecentSales from './_components/recent-sales';

const iconMap = {
  revenue: <DollarSign className="h-4 w-4 text-muted-foreground" />,
  profit: <DollarSign className="h-4 w-4 text-muted-foreground" />,
  sales: <CreditCard className="h-4 w-4 text-muted-foreground" />,
  customers: <Users className="h-4 w-4 text-muted-foreground" />,
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Dashboard" description="Get a complete overview of your reselling business." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {iconMap[stat.icon as keyof typeof iconMap]}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4">
            <CardHeader>
                <CardTitle>Sales Overview</CardTitle>
            </CardHeader>
            <CardContent>
                <SalesChart data={salesData} />
            </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-3">
            <CardHeader>
                <CardTitle>Recent Sales</CardTitle>
            </CardHeader>
            <CardContent>
                <RecentSales sales={recentSales} />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
