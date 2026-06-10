import ButtonSubmit from "@components/form/ButtonSubmit";
import PasswordInput from "@components/form/PasswordInput";
import TextFieldInput from "@components/form/TextInput";
import { fieldContext, formContext } from "@hooks/AppFormContext";
import { LoginFormSchema } from "@schemas/auth-form.schema";
import { createFormHook, revalidateLogic } from "@tanstack/react-form";
import { useSubmit } from "react-router";
import type { LoginFormType } from "~/types/auth.type";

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

const defaultValues: LoginFormType = {
  email: "",
  password: "",
};

export function useFormLogin() {
  const submit = useSubmit();

  const form = useAppForm({
    defaultValues,
    validationLogic: revalidateLogic({
      mode: "blur",
      modeAfterSubmission: "change",
    }),
    validators: {
      onDynamic: LoginFormSchema,
    },

    onSubmit: async ({ value }) => {
      submit(value, { method: "POST", action: "/login" });
      form.reset();
    },
  });

  return form;
}
