import type { FieldErrorPropsType } from "~/types/auth.type";
import { ZodError } from "zod";

export default function FieldErrors({ meta, label }: FieldErrorPropsType) {
  const { isTouched, errors } = meta;

  if (isTouched && errors.length > 0) {
    return (
      <div className="space-y-1">
        {errors.map(({ message }: ZodError) => (
          <p key={message} className="label whitespace-normal text-error">
            {message}
          </p>
        ))}
      </div>
    );
  }

  if (label) {
    return (
      <div className="space-y-1">
        <p className="label whitespace-normal">{label}</p>
      </div>
    );
  }

  return null;
}
