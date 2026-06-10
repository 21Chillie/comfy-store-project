import ButtonSubmit from "@components/form/ButtonSubmit";
import PasswordInput from "@components/form/PasswordInput";
import TextFieldInput from "@components/form/TextInput";
import { fieldContext, formContext } from "@hooks/AppFormContext";
import { RegisterFormSchema } from "@schemas/auth-form.schema";
import { createFormHook, revalidateLogic } from "@tanstack/react-form";
import { useSubmit } from "react-router";
import type { RegisterFormType } from "~/types/auth.type";

export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    TextFieldInput,
    PasswordInput,
  },
  formComponents: {
    ButtonSubmit,
  },
});

const defaultValues: RegisterFormType = {
  fullName: "",
  email: "",
  password: "",
};

export function useFormRegister() {
  const submit = useSubmit();

  const form = useAppForm({
    defaultValues,
    validationLogic: revalidateLogic({
      mode: "blur",
      modeAfterSubmission: "change",
    }),
    validators: {
      onDynamic: RegisterFormSchema,
    },

    onSubmit: async ({ value }) => {
      submit(value, { method: "POST", action: "/register" });
      form.reset();
    },
  });

  return form;
}
