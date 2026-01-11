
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { Copy, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  customerName: z.string().min(2, "Customer name is required."),
  phoneNumber: z.string().min(1, "Phone number is required."),
  address: z.string().min(1, "Address is required."),
  sellerId: z.string().min(1, "Seller ID is required."),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1."),
  adminPrice: z.coerce.number().min(0, "Price must be a positive number."),
  deliveryCharge: z.coerce.number().min(0, "Charge must be a positive number."),
  other: z.string().optional(),
});

type OrderFormValues = z.infer<typeof formSchema>;

export default function OrderGeneratorForm() {
  const [generatedScript, setGeneratedScript] = useState("");
  const { toast } = useToast();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: "",
      phoneNumber: "",
      address: "",
      sellerId: "",
      quantity: 1,
      adminPrice: 0,
      deliveryCharge: 0,
      other: "",
    },
  });

  const { watch, getValues } = form;
  const watchedValues = watch();
  const quantity = Number(watchedValues.quantity) || 0;
  const adminPrice = Number(watchedValues.adminPrice) || 0;
  const deliveryCharge = Number(watchedValues.deliveryCharge) || 0;
  const totalDue = quantity * adminPrice + deliveryCharge;


  function onSubmit(values: OrderFormValues) {
    const script = `
New Order Details:
------------------
Customer Name: ${values.customerName}
Phone Number: ${values.phoneNumber}
Address: ${values.address}
Seller ID: ${values.sellerId}
------------------
Product Details:
Quantity: ${values.quantity}
Price per item: ${values.adminPrice.toFixed(2)}
------------------
Charges:
Delivery Charge: ${values.deliveryCharge.toFixed(2)}
Total Amount Due: ${(values.quantity * values.adminPrice + values.deliveryCharge).toFixed(2)}
------------------
${values.other ? `Other Details: ${values.other}` : ""}
`.trim();
    setGeneratedScript(script);
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedScript).then(() => {
      toast({ title: "Copied to clipboard!" });
    });
  };

  const sendToRecords = () => {
    const values = getValues();
    // Here you would typically send the data to a backend or state management
    console.log("Sending to records:", values);
    toast({
      title: "Order Sent!",
      description: `Order for ${values.customerName} has been sent to records.`,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Order Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="customerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Customer Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. John Doe" {...field} />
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
                      <Input placeholder="e.g. 555-123-4567" {...field} />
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
                      <Textarea placeholder="e.g. 123 Main St, Anytown, USA" {...field} />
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
                      <Input placeholder="e.g. SELLER-001" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Quantity</FormLabel>
                        <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(Number(e.target.value))} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="adminPrice"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Admin Price</FormLabel>
                        <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(Number(e.target.value))}/>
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
                        <Input type="number" {...field} onChange={e => field.onChange(Number(e.target.value))}/>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>

               <div className="p-4 bg-muted rounded-md text-lg font-bold">
                    Total Due: ৳{isNaN(totalDue) ? '0.00' : totalDue.toFixed(2)}
               </div>

              <FormField
                control={form.control}
                name="other"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Other Details</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Any special instructions..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex gap-2">
                <Button type="submit" className="flex-1">Generate Script</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={sendToRecords}
                  disabled={!generatedScript}
                  className="flex-1"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send to Records
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Generated Script</CardTitle>
          {generatedScript && (
            <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                <Copy className="h-4 w-4" />
            </Button>
          )}
        </CardHeader>
        <CardContent>
            <div className="p-4 bg-muted rounded-md min-h-[400px] whitespace-pre-wrap font-mono text-sm">
                {generatedScript || "Your generated script will appear here..."}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
