"use server";

import { interpretOrderScript } from "@/ai/flows/intelligent-order-script-interpretation";
import { z } from "zod";

const formSchema = z.object({
  orderScript: z.string().min(10, "Order script must be at least 10 characters."),
});

type InterpretationState = {
  message: string;
  data: Awaited<ReturnType<typeof interpretOrderScript>> | null;
  errors: {
    orderScript?: string[];
  } | null;
}

export async function interpretScriptAction(
  prevState: InterpretationState,
  formData: FormData
): Promise<InterpretationState> {
  const validatedFields = formSchema.safeParse({
    orderScript: formData.get("orderScript"),
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid input provided.",
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
    };
  }

  try {
    const result = await interpretOrderScript({
      orderScript: validatedFields.data.orderScript,
    });

    if(!result.orderNumber && !result.customerName){
        throw new Error("Could not extract meaningful data.");
    }

    return {
      message: "Script interpreted successfully.",
      data: result,
      errors: null,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return {
      message: `Failed to interpret script: ${errorMessage}`,
      data: null,
      errors: null,
    };
  }
}
