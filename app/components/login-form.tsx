"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import JustValidate from "just-validate";

// import { validate } from "validate.js";
// (validate as any).validators.passwordStrength = function (value: string) {
//   if (value && value.length < 8) {
//     return "must be at least 8 characters long";
//   }
//   if (value && !/[A-Z]/.test(value)) {
//     return "must contain at least one uppercase letter";
//   }
//   if (value && !/[a-z]/.test(value)) {
//     return "must contain at least one lowercase letter";
//   }
//   if (value && !/[0-9]/.test(value)) {
//     return "must contain at least one number";
//   }
//   if (value && !/[!@#$%^&*]/.test(value)) {
//     return "must contain at least one special character";
//   }
// };

// const rules = {
//   username: {
//     presence: true,
//     length: {
//       minimum: 3,
//       maximum: 20,
//     },
//   },
//   password: {
//     presence: true,
//     length: {
//       minimum: 6,
//       maximum: 100,
//     },
//     passwordStrength: true,
//   },
// };
const handleSubmit = async (prevState: any, formData: FormData) => {
  const username = formData.get("username");
  const password = formData.get("password");

  const response = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (response.ok) {
    // Handle successful login
    return { success: "Login successful" };
  } else {
    // Handle login error
    return { error: "Login failed" };
  }
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="bg-blue-500 text-white p-2 rounded m-2"
      disabled={pending}
    >
      {pending ? "Logging in..." : "Login"}
    </button>
  );
}

export default function LoginForm() {
  // const [state, formAction] = useActionState(handleSubmit, null);
  //   const [formState, setFormState] = useState({
  //     username: "",
  //     password: "",
  //   });
  //  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    username?: string;
    password?: string;
  }>({});
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [validate, setValidate] = useState<JustValidate | null>(null);

  useEffect(() => {
    if (!formRef.current) return;
    const validator = new JustValidate(formRef.current);
    validator
      .addField("#username", [
        {
          rule: "required",
          errorMessage: "Username is required",
        },
        {
          rule: "maxNumber",
          value: 20,
          errorMessage: "Username must be at most 20 characters",
        },
        {
          rule: "minNumber",
          value: 3,
          errorMessage: "Username must be at least 3 characters",
        },
      ])
      .addField("#password", [
        {
          rule: "required",
          errorMessage: "Password is required",
        },
        {
          rule: "minNumber",
          value: 6,
          errorMessage: "Password must be at least 6 characters",
        },
        {
          rule: "maxNumber",
          value: 100,
          errorMessage: "Password must be at most 100 characters",
        },
      ]);
    setValidate(validator);
  }, [formRef]);

  function onsubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // if (!validate) return;
    // const errors = validate.validate();
    // setErrors(errors || {});
    // console.log("Username:", usernameRef?.current?.value);
    // console.log("Password:", passwordRef?.current?.value);
  }

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={onsubmit} id="login-form" ref={formRef}>
        <input
          ref={usernameRef}
          type="text"
          placeholder="Username"
          name="username"
          id="username"
        />
        {/* {errors.username && (
          <div className="text-red-500">{errors.username}</div>
        )} */}
        <br />
        <input
          ref={passwordRef}
          type="password"
          placeholder="Password"
          name="password"
          id="password"
        />
        {/* {errors.password && (
          <div className="text-red-500">{errors.password}</div>
        )} */}

        {/* <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded m-2"
        >
          Login
        </button> */}
        <br />
        <SubmitButton />
        {/* {state?.error && <div className="text-red-500">{state.error}</div>}
        {state?.success && (
          <div className="text-green-500">{state.success}</div>
        )} */}
      </form>
    </div>
  );
}
