import { useFormRegister } from "@hooks/useFormRegister.hook"
import { Link } from "react-router";

export default function RegisterForm() {
  const form = useFormRegister();
  const handleLoginForm = (e: React.SubmitEvent) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  };

  return (
    <>
      <section
        id="login-section"
        className="max-w-md w-full card border border-base-300 shadow-md bg-base-100"
      >
        <header className="p-6">
          <h4 className="text-2xl font-bold leading-relaxed">Register</h4>
          <p className="text-base-content/70 text-sm">
            Please enter your details to create an account.
          </p>
        </header>

        <form onSubmit={handleLoginForm} className="px-6 pb-6 py-3">
          <form.AppField
            name="fullName"
            children={(field) => (
              <field.TextFieldInput
                type="text"
                legend="Full Name"
                required={true}
                placeholder="John Doe"
              />
            )}
          />

          <form.AppField
            name="email"
            children={(field) => (
              <field.TextFieldInput
                type="email"
                legend="Email"
                required={true}
                placeholder="johndoe@mail.com"
              />
            )}
          />

          <form.AppField
            name="password"
            children={(field) => (
              <field.PasswordInput
                legend="Password"
                placeholder="Type your password here"
                label="Must be 8+ characters, includes uppercase and number."
                required={true}
              />
            )}
          />

          <div className="my-8 space-y-4 ">
            <form.ButtonSubmit actionName="Register With Email" />
          </div>

          <div className="text-center">
            <p className="text-sm">
              Already have an account?{" "}
              <Link className="text-primary font-semibold" to={"/login"}>
                Sign in now
              </Link>
            </p>
          </div>
        </form>
      </section>
    </>
  );
}
