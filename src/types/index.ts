export type SaleRecord = {
  id: string;
  orderNumber: string;
  customerName: string;
  address: string;
  phoneNumber: string;
  quantity: number;
  adminPrice: number;
  deliveryCharge: number;
  totalDue: number;
  sellerId: string;
  commission: number; // This is reseller profit
  other?: string;
  date: string; // ISO string for simplicity
  status: "Pending" | "Completed" | "Cancelled";
};
