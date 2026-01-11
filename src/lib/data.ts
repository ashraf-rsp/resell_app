import type { SaleRecord } from '@/types';

export const salesRecords: SaleRecord[] = [
  {
    id: "1",
    orderNumber: "RE-548123",
    customerName: "Alice Johnson",
    address: "123 Maple St, Springfield",
    phoneNumber: "555-0101",
    quantity: 1,
    adminPrice: 150,
    deliveryCharge: 10,
    totalDue: 160,
    sellerId: "SELLER-001",
    commission: 25,
    date: "2023-10-26T10:00:00Z",
    status: "Completed",
  },
  {
    id: "2",
    orderNumber: "RE-548124",
    customerName: "Bob Smith",
    address: "456 Oak Ave, Metropolis",
    phoneNumber: "555-0102",
    quantity: 2,
    adminPrice: 80,
    deliveryCharge: 15,
    totalDue: 175,
    sellerId: "SELLER-002",
    commission: 30,
    date: "2023-10-25T11:30:00Z",
    status: "Completed",
  },
  {
    id: "3",
    orderNumber: "RE-548125",
    customerName: "Charlie Brown",
    address: "789 Pine Ln, Gotham",
    phoneNumber: "555-0103",
    quantity: 1,
    adminPrice: 200,
    deliveryCharge: 0,
    totalDue: 200,
    sellerId: "SELLER-001",
    commission: 40,
    date: "2023-10-24T14:00:00Z",
    status: "Pending",
  },
  {
    id: "4",
    orderNumber: "RE-548126",
    customerName: "Diana Prince",
    address: "101 Themyscira Blvd",
    phoneNumber: "555-0104",
    quantity: 3,
    adminPrice: 50,
    deliveryCharge: 20,
    totalDue: 170,
    sellerId: "SELLER-003",
    commission: 20,
    date: "2023-10-23T09:00:00Z",
    status: "Cancelled",
  },
    {
    id: "5",
    orderNumber: "RE-548127",
    customerName: "Eve Adams",
    address: "21 Garden East, Eden",
    phoneNumber: "555-0105",
    quantity: 1,
    adminPrice: 300,
    deliveryCharge: 25,
    totalDue: 325,
    sellerId: "SELLER-001",
    commission: 50,
    date: "2023-10-22T16:45:00Z",
    status: "Completed",
  },
  {
    id: "6",
    orderNumber: "RE-548128",
    customerName: "Frank Castle",
    address: "Warehouse District, NY",
    phoneNumber: "555-0106",
    quantity: 10,
    adminPrice: 25,
    deliveryCharge: 30,
    totalDue: 280,
    sellerId: "SELLER-002",
    commission: 50,
    date: "2023-10-21T18:00:00Z",
    status: "Pending",
  },
];

export const users = [
    { id: "1", name: "Admin User", email: "admin@example.com", role: "Admin", joined: "2023-01-15" },
    { id: "2", name: "Reseller One", email: "reseller1@example.com", role: "Reseller", joined: "2023-02-20" },
    { id: "3", name: "Reseller Two", email: "reseller2@example.com", role: "Reseller", joined: "2023-03-10" },
];

export const stats = [
    { title: "Total Revenue", value: "৳12,345", change: "+20.1% from last month", icon: "revenue" },
    { title: "Total Profit", value: "৳4,567", change: "+18.3% from last month", icon: "profit" },
    { title: "Sales", value: "+890", change: "+15.5% from last month", icon: "sales" },
    { title: "New Customers", value: "+52", change: "+5% from last month", icon: "customers" },
];

export type SalesData = {
  name: string;
  total: number;
};

export const salesData: SalesData[] = [
  { name: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Feb", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Mar", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Apr", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "May", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Jun", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Jul", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Aug", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Sep", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Oct", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Nov", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Dec", total: Math.floor(Math.random() * 5000) + 1000 },
];

export type RecentSale = {
  id: string;
  name: string;
  email: string;
  amount: string;
};

export const recentSales: RecentSale[] = [
    { id: "1", name: "Olivia Martin", email: "olivia.martin@email.com", amount: "+৳1,999.00" },
    { id: "2", name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+৳39.00" },
    { id: "3", name: "Isabella Nguyen", email: "isabella.nguyen@email.com", amount: "+৳299.00" },
    { id: "4", name: "William Kim", email: "will@email.com", amount: "+৳99.00" },
    { id: "5", name: "Sofia Davis", email: "sofia.davis@email.com", amount: "+৳39.00" },
];
