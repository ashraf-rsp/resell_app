import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { RecentSale } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";

type RecentSalesProps = {
    sales: RecentSale[];
}

export default function RecentSales({ sales }: RecentSalesProps) {
  const userAvatar = placeholderImages.find(img => img.id === 'user-avatar');

  return (
    <div className="space-y-8">
      {sales.map((sale, index) => (
        <div key={sale.id} className="flex items-center">
        <Avatar className="h-9 w-9">
            {/* The seed is modified by index to get different avatars */}
            <AvatarImage data-ai-hint={userAvatar?.imageHint} src={`https://picsum.photos/seed/${10 + index}/100/100`} alt="Avatar" />
            <AvatarFallback>{sale.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{sale.name}</p>
            <p className="text-sm text-muted-foreground">{sale.email}</p>
        </div>
        <div className="ml-auto font-medium">{sale.amount}</div>
        </div>
      ))}
    </div>
  );
}
