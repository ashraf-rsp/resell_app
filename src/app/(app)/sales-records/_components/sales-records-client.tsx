"use client";

import * as React from "react";
import {
  CaretSortIcon,
  ChevronDownIcon,
  DotsHorizontalIcon,
} from "@radix-ui/react-icons";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";
import type { SaleRecord } from "@/types";
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';

const ActionsCell = ({ row }: { row: any }) => {
  const sale = row.original;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <DotsHorizontalIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => navigator.clipboard.writeText(sale.id)}>
          Copy Order ID
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>View customer</DropdownMenuItem>
        <DropdownMenuItem>View order details</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const columns: ColumnDef<SaleRecord>[] = [
  {
    accessorKey: "orderNumber",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Order #
        <CaretSortIcon className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="lowercase">{row.getValue("orderNumber")}</div>
    ),
  },
  {
    accessorKey: "customerName",
    header: "Customer",
    cell: ({ row }) => <div>{row.getValue("customerName")}</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const variant =
        status === "Completed"
          ? "default"
          : status === "Pending"
          ? "secondary"
          : "destructive";
      return (
        <Badge variant={variant} className="capitalize">
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => (
      <div>{format(new Date(row.getValue("date")), "MM/dd/yyyy")}</div>
    ),
  },
  {
    accessorKey: "totalDue",
    header: () => <div className="text-right">Total Due</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("totalDue"));
      const formatted = new Intl.NumberFormat("bn-BD", {
        style: "currency",
        currency: "BDT",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "commission",
    header: () => <div className="text-right">Profit</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("commission"));
      const formatted = new Intl.NumberFormat("bn-BD", {
        style: "currency",
        currency: "BDT",
      }).format(amount);
      return <div className="text-right font-medium text-green-600">{formatted}</div>;
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ActionsCell,
  },
];

export default function SalesRecordsClient() { // No longer accepts data prop
  const { user, loading: authLoading } = useAuth();
  const [salesRecords, setSalesRecords] = React.useState<SaleRecord[]>([]);
  const [loadingSales, setLoadingSales] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const fetchSalesRecords = React.useCallback(async () => {
    if (!user) {
      setLoadingSales(false);
      return;
    }
    console.log("Fetching sales records for UID:", user.uid);

    setLoadingSales(true);
    setError(null);
    try {
      const q = query(collection(db, 'sales'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const records: SaleRecord[] = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data() as Omit<SaleRecord, 'id'>,
        date: (doc.data().date?.toDate ? doc.data().date.toDate() : new Date()).toISOString(), // Convert Firestore Timestamp to string
      }));
      setSalesRecords(records);
    } catch (err) {
      console.error("Error fetching sales records:", err);
      setError("Failed to fetch sales records.");
    } finally {
      setLoadingSales(false);
    }
  }, [user]);

  React.useEffect(() => {
    if (!authLoading) {
      fetchSalesRecords();
    }
  }, [authLoading, fetchSalesRecords]);

  const handleAddRecord = async () => {
    if (!user) {
      setError("You must be logged in to add a sales record.");
      return;
    }
    setLoadingSales(true);
    setError(null);
    try {
      // Placeholder for a new sales record. In a real app, this would come from a form.
      const newRecord: Omit<SaleRecord, 'id'> = {
        orderNumber: `ORD-${Date.now()}`,
        customerName: 'New Customer',
        status: 'Pending',
        address: '123 Main St',
        phoneNumber: '555-123-4567',
        quantity: 1,
        adminPrice: 10.00,
        deliveryCharge: 5.00,
        date: serverTimestamp() as any, // Use serverTimestamp for consistency
        totalDue: Math.random() * 1000 + 100,
        commission: Math.random() * 50 + 10,
        userId: user.uid,
      };
      await addDoc(collection(db, 'sales'), newRecord);
      alert('Sales record added successfully!');
      fetchSalesRecords(); // Re-fetch records to update the list
    } catch (err) {
      console.error("Error adding sales record:", err);
      setError("Failed to add sales record.");
    } finally {
      setLoadingSales(false);
    }
  };


  const table = useReactTable({
    data: salesRecords,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  if (authLoading || loadingSales) {
    return <div className="w-full text-center py-8">Loading sales data...</div>;
  }

  if (error) {
    return <div className="w-full text-center py-8 text-red-500">{error}</div>;
  }

  if (!user) {
    return <div className="w-full text-center py-8 text-red-500">Please log in to view sales records.</div>;
  }

  console.log("SalesRecordsClient: user", user);
  console.log("SalesRecordsClient: error", error);

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filter by customer name..."
          value={
            (table.getColumn("customerName")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("customerName")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <div className="ml-auto flex items-center gap-2 bg-yellow-200"> {/* Added temporary background */}
            <Button onClick={handleAddRecord}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Record
            </Button>
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} of {salesRecords.length} row(s).
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
