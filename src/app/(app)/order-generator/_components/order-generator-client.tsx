"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Copy, FileText } from "lucide-react";
import { useEffect, useState } from "react";

const formSchema = z.object({
  orderNumber: z.string().min(1, "Order number is required."),
  customerName: z.string().min(2, "Customer name is required."),
  address: z.string().min(10, "Address is required."),
  phoneNumber: z.string().min(10, "A valid phone number is required."),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1."),
  adminPrice: z.coerce.number().min(0, "Price must be a positive number."),
  deliveryCharge: z.coerce.number().min(0, "Charge must be a positive number."),
  totalDue: z.coerce.number(),
  sellerId: z.string().min(1, "Seller ID is required."),
  commission: z.coerce.number().min(0, "Commission must be a positive number."),
  other: z.string().optional(),
});

type OrderFormValues = z.infer<typeof formSchema>;

export default function OrderGeneratorClient() {
  const [generatedScript, setGeneratedScript] = useState("");
  const { toast } = useToast();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      orderNumber: `RE-${Date.now().toString().slice(-6)}`,
      customerName: "",
      address: "",
      phoneNumber: "",
      quantity: 1,
      adminPrice: 0,
      deliveryCharge: 0,
      totalDue: 0,
      sellerId: "SELLER-001",
      commission: 0,
      other: "",
    },
  });

  const adminPrice = form.watch("adminPrice");
  const deliveryCharge = form.watch("deliveryCharge");

  useEffect(() => {
    form.setValue("totalDue", adminPrice + deliveryCharge);
  }, [adminPrice, deliveryCharge, form]);

  function onSubmit(values: OrderFormValues) {
    const script = `
ORDER DETAILS
---------------------------------
Order No: ${values.orderNumber}
Customer: ${values.customerName}
Address: ${values.address}
Phone: ${values.phoneNumber}
---------------------------------
Quantity: ${values.quantity}
Price: ${values.adminPrice}
Delivery: ${values.deliveryCharge}
TOTAL DUE: ${values.totalDue}
---------------------------------
Seller ID: ${values.sellerId}
My Commission: ${values.commission}
Other Info: ${values.other || "N/A"}
---------------------------------
    `.trim();
    setGeneratedScript(script);
    toast({
      title: "Script Generated!",
      description: "You can now copy the order script.",
    });
  }

  const copyToClipboard = () => {
    if (generatedScript) {
      navigator.clipboard.writeText(generatedScript);
      toast({
        title: "Copied to Clipboard!",
        description: "The order script has been copied.",
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-medium font-headline">Customer Details</h3>
            <FormField
              control={form.control}
              name="orderNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Order Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., ORD-12345" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="customerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Customer Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Textarea placeholder="123 Main St, Anytown, USA" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phoneNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="555-123-4567" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium font-headline">Order & Pricing</h3>
             <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="adminPrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Admin Price</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deliveryCharge"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery Charge</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
              control={form.control}
              name="totalDue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Due</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" readOnly {...field} className="bg-muted"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="sellerId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Seller ID</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., SELLER-001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="commission"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>My Commission (Profit)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="other"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Other Information</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., special delivery instructions" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="flex justify-end">
            <Button type="submit">
                <FileText className="mr-2" />
                Generate Script
            </Button>
        </div>
        
        {generatedScript && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium font-headline">Generated Script</h3>
            <div className="relative">
              <Textarea readOnly value={generatedScript} rows={15} className="bg-muted pr-12"/>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2"
                onClick={copyToClipboard}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </form>
    </Form>
  );
}
