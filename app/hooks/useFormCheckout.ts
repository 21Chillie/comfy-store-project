import ButtonSubmit from "@components/form/ButtonSubmit";
import TextFieldInput from "@components/form/TextInput";
import { fieldContext, formContext } from "@hooks/AppFormContext";
import {
	type ShippingInfoFormType,
	shippingInfoForm,
} from "@schemas/checkout.schema";
import { createFormHook, revalidateLogic } from "@tanstack/react-form";
import { useSubmit } from "react-router";
import type { CheckoutMeta } from "~/types/checkout.type";

export const { useAppForm, withForm } = createFormHook({
	fieldContext,
	formContext,
	fieldComponents: {
		TextFieldInput,
	},
	formComponents: {
		ButtonSubmit,
	},
});

const defaultValues: ShippingInfoFormType = {
	name: "",
	address: "",
};

const defaultMeta: CheckoutMeta = {
	token: "",
	cartItems: [],
	chargeTotal: 0,
	numItemsInCart: 0,
	orderTotal: "",
};

export function useFormCheckout() {
	const submit = useSubmit();

	const form = useAppForm({
		defaultValues,
		validationLogic: revalidateLogic({
			mode: "blur",
			modeAfterSubmission: "change",
		}),
		validators: {
			onDynamic: shippingInfoForm,
		},

		onSubmitMeta: defaultMeta,

		onSubmit: async ({ value, meta }) => {
			const cartItems = meta.cartItems as unknown as string;
			const cartItemsStringify = JSON.stringify(cartItems);
			const bodyData = {
				...meta,
				cartItems: cartItemsStringify,
			};

			submit(
				{ ...value, ...bodyData },
				{ method: "POST", action: "/checkout" },
			);
			form.reset();
		},
	});

	return form;
}
