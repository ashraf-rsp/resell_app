// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview An AI agent for interpreting order scripts and extracting relevant details.
 *
 * - interpretOrderScript - A function that interprets the order script.
 * - InterpretOrderScriptInput - The input type for the interpretOrderScript function.
 * - InterpretOrderScriptOutput - The return type for the interpretOrderScript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterpretOrderScriptInputSchema = z.object({
  orderScript: z
    .string()
    .describe("The order script to interpret, containing order details."),
});
export type InterpretOrderScriptInput = z.infer<typeof InterpretOrderScriptInputSchema>;

const InterpretOrderScriptOutputSchema = z.object({
  orderNumber: z.string().describe('The order number.'),
  customerName: z.string().describe('The name of the customer.'),
  address: z.string().describe('The customer address.'),
  phoneNumber: z.string().describe('The customer phone number.'),
  quantity: z.number().describe('The quantity of the ordered items.'),
  adminPrice: z.number().describe('The admin price of the order.'),
  deliveryCharge: z.number().describe('The delivery charge for the order.'),
  totalDue: z.number().describe('The total amount due for the order.'),
  sellerId: z.string().describe('The ID of the seller.'),
  commission: z.number().describe('The commission for the reseller.'),
  other: z.string().optional().describe('Any other relevant information.'),
});
export type InterpretOrderScriptOutput = z.infer<typeof InterpretOrderScriptOutputSchema>;

export async function interpretOrderScript(
  input: InterpretOrderScriptInput
): Promise<InterpretOrderScriptOutput> {
  return interpretOrderScriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interpretOrderScriptPrompt',
  input: {schema: InterpretOrderScriptInputSchema},
  output: {schema: InterpretOrderScriptOutputSchema},
  prompt: `You are an AI assistant that extracts order details from a given order script.

  Please extract the following information from the order script:
  - orderNumber
  - customerName
  - address
  - phoneNumber
  - quantity
  - adminPrice
  - deliveryCharge
  - totalDue
  - sellerId
  - commission
  - other

  Order Script: {{{orderScript}}}

  Make sure that the extracted values are accurate and in the correct format, especially numeric values.
  If certain information is not present, use a default value of '' (empty string) for string fields and 0 for number fields.
  Output the information in JSON format.
  `,
});

const interpretOrderScriptFlow = ai.defineFlow(
  {
    name: 'interpretOrderScriptFlow',
    inputSchema: InterpretOrderScriptInputSchema,
    outputSchema: InterpretOrderScriptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
