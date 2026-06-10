import FieldErrors from "@components/form/FieldErrors";
import { useFieldContext } from "@hooks/AppFormContext";
import { Mail, Search } from "lucide-react";

export default function TextFieldInput({
  type,
  legend,
  required,
  placeholder,
  label,
}: {
  type: "text" | "email" | "search";
  legend: string;
  required: boolean;
  placeholder: string;
  label?: string;
}) {
  const { name, state, handleBlur, handleChange } = useFieldContext<string>();

  return (
    <>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">
          {legend} {required && <span className="text-error font-bold">*</span>}
        </legend>
        <div className="input focus-within:outline-primary/20 focus-within:border-primary/50 w-full">
          {type === "email" && <Mail className="text-base-content/50 size-4" />}
          {type === "search" && <Search className="text-base-content/50 size-4" />}
          <input
            type={type}
            name={name}
            id={name}
            placeholder={placeholder}
            value={state.value}
            onBlur={handleBlur}
            onChange={(e) => handleChange(e.target.value)}
          />
        </div>

        <FieldErrors meta={state.meta} label={label} />
      </fieldset>
    </>
  );
}
