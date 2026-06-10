import { useFormLogin } from "@hooks/useFormLogin.hook";
import { Link, useSubmit } from "react-router";

export default function LoginForm() {
  const form = useFormLogin();
  const submit = useSubmit();

  const handleLoginForm = (e: React.SubmitEvent) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  };

  return (
    <>
      <section
        id="login-section"
        className="card border-base-300 bg-base-100 w-full max-w-md border shadow-md"
      >
        <header className="p-6">
          <h4 className="text-2xl leading-relaxed font-bold">Login</h4>
          <p className="text-base-content/70 text-sm">
            Welcome back! Please enter your details.
          </p>
        </header>

        <form onSubmit={handleLoginForm} className="px-6 py-3 pb-6">
          <form.AppField
            name="email"
            children={(field) => (
              <field.TextFieldInput
                type="email"
                legend="Your Email"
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

          <div className="my-8 space-y-4">
            <form.ButtonSubmit actionName="Login with email" />
            <button
              className="btn btn-ghost btn-block"
              type="button"
              onClick={() =>
                submit(
                  { email: "test@test.com", password: "secret" },
                  { method: "POST", action: "/login" },
                )
              }
            >
              Try our demo
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm">
              Dont have an account?{" "}
              <Link className="text-primary font-semibold" to={"/register"}>
                Sign up now
              </Link>
            </p>
          </div>
        </form>
      </section>
    </>
  );
}
