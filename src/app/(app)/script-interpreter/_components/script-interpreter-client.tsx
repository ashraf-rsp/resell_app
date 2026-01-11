"use client";

import { useFormState } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { interpretScriptAction } from "../actions";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ScanText, Sparkles } from "lucide-radix";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const initialState = {
  message: "",
  data: null,
  errors: null,
};

function SubmitButton() {
  // `useFormStatus` is not yet available in the version of React being used.
  // We'll simulate the pending state. For a real app, upgrade React and use `useFormStatus`.
  return (
    <Button type="submit" className="w-full md:w-auto">
      <ScanText className="mr-2" />
      Interpret Script
    </Button>
  );
}

export default function ScriptInterpreterClient() {
  const [state, formAction] = useFormState(interpretScriptAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.data) {
      toast({
        title: "Success!",
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.message && state.errors) {
       toast({
        variant: 'destructive',
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <form ref={formRef} action={formAction} className="space-y-4">
        <div>
          <Label htmlFor="orderScript" className="text-base font-medium">Paste Order Script</Label>
          <Textarea
            id="orderScript"
            name="orderScript"
            rows={15}
            className="mt-2"
            placeholder="Paste the order script from your seller here..."
            required
          />
           {state.errors?.orderScript && (
            <p className="text-sm font-medium text-destructive mt-2">{state.errors.orderScript[0]}</p>
          )}
        </div>
        <div className="flex justify-end">
            <SubmitButton />
        </div>
      </form>
      <div className="space-y-6">
        <h3 className="text-lg font-medium font-headline flex items-center">
            <Sparkles className="mr-2 h-5 w-5 text-accent" />
            Extracted Information
        </h3>
        {state.data ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <Label htmlFor="res-orderNumber">Order Number</Label>
                    <Input id="res-orderNumber" readOnly value={state.data.orderNumber} />
                </div>
                 <div className="space-y-1">
                    <Label htmlFor="res-customerName">Customer Name</Label>
                    <Input id="res-customerName" readOnly value={state.data.customerName} />
                </div>
            </div>
            <div className="space-y-1">
                <Label htmlFor="res-address">Address</Label>
                <Input id="res-address" readOnly value={state.data.address} />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <Label htmlFor="res-phoneNumber">Phone Number</Label>
                    <Input id="res-phoneNumber" readOnly value={state.data.phoneNumber} />
                </div>
                <div className="space-y-1">
                    <Label htmlFor="res-quantity">Quantity</Label>
                    <Input id="res-quantity" readOnly value={state.data.quantity} />
                </div>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <Label htmlFor="res-adminPrice">Admin Price</Label>
                    <Input id="res-adminPrice" readOnly value={state.data.adminPrice} />
                </div>
                <div className="space-y-1">
                    <Label htmlFor="res-deliveryCharge">Delivery Charge</Label>
                    <Input id="res-deliveryCharge" readOnly value={state.data.deliveryCharge} />
                </div>
            </div>
            <div className="space-y-1">
                <Label htmlFor="res-totalDue">Total Due</Label>
                <Input id="res-totalDue" readOnly value={state.data.totalDue} />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <Label htmlFor="res-sellerId">Seller ID</Label>
                    <Input id="res-sellerId" readOnly value={state.data.sellerId} />
                </div>
                <div className="space-y-1">
                    <Label htmlFor="res-commission">Commission</Label>
                    <Input id="res-commission" readOnly value={state.data.commission} />
                </div>
            </div>
             <div className="space-y-1">
                <Label htmlFor="res-other">Other Info</Label>
                <Textarea id="res-other" readOnly value={state.data.other || 'N/A'} />
            </div>
             <Button className="w-full">Save to Sales Records</Button>
          </div>
        ) : (
            <Alert>
                <AlertTitle>Waiting for input</AlertTitle>
                <AlertDescription>
                    Paste an order script and click &quot;Interpret Script&quot; to see the AI-extracted details here.
                </AlertDescription>
            </Alert>
        )}
      </div>
    </div>
  );
}
