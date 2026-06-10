import { useFormLogin } from "@hooks/useFormLogin.hook";
import { useNavigation } from "react-router";

export default function ButtonSubmit({ actionName }: { actionName: string }) {
  const form = useFormLogin();
  const navigation = useNavigation();
  const submittingProgress = navigation.state === "submitting";

  return (
    <>
      <form.Subscribe selector={(state) => [state.isSubmitting, state.canSubmit]}>
        {([isSubmitting, canSubmit]) => (
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={isSubmitting || !canSubmit}
          >
            {isSubmitting || submittingProgress || !canSubmit ? (
              <div className="flex items-center gap-1">
                <span className="loading loading-spinner loading-xs"></span>
                Loading
              </div>
            ) : (
              actionName
            )}
          </button>
        )}
      </form.Subscribe>
    </>
  );
}
