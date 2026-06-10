import { Eye, EyeOff, KeyRound } from "lucide-react";
import { useState } from "react";
import { useFieldContext } from "~/hooks/AppFormContext";
import FieldErrors from "./FieldErrors";

export default function PasswordInput({
  legend,
  placeholder,
  label,
  required,
}: {
  legend: string;
  placeholder: string;
  label?: string;
  required: boolean;
}) {
  const [viewPassword, setViewPassword] = useState<boolean>(false);
  const { name, state, handleBlur, handleChange } = useFieldContext<string>();

  return (
    <>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">
          {legend} {required && <span className="text-error font-bold">*</span>}
        </legend>
        <div className="input focus-within:outline-primary/20 focus-within:border-primary/50 w-full">
          <KeyRound className="size-4 text-base-content/50" />
          <input
            type={viewPassword ? "text" : "password"}
            name={name}
            id={name}
            value={state.value}
            onBlur={handleBlur}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
          />
          <button
            type="button"
            className="btn-ghost btn-circle"
            onClick={() => setViewPassword(!viewPassword)}
          >
            {viewPassword ? (
              <EyeOff className="size-4 text-base-content/50" />
            ) : (
              <Eye className="size-4 text-base-content/50" />
            )}
          </button>
        </div>

        <FieldErrors meta={state.meta} label={label ? label : ""} />
      </fieldset>
    </>
  );
}
