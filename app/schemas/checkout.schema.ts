import z from "zod";

export const shippingInfoForm = z.object({
	name: z.string().min(1, { error: "You must provide your name" }),
	address: z.string().min(1, { error: "You must provide address" }),
});

export type ShippingInfoFormType = z.infer<typeof shippingInfoForm>;

export const checkoutFormData = shippingInfoForm.extend({
	token: z.string().min(1, { error: "You must provide token" }),
});

export type CheckoutFormDataType = z.infer<typeof checkoutFormData>;
