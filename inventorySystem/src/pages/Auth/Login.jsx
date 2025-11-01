import React from "react";
import AuthLayout from "../../components/AuthLayout";

const inputFields = [
  {
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
  },
  {
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
  },
];

function Login() {
  return (
    <AuthLayout
      header="Login"
      message="Please fill in the form to continue"
      inputs={inputFields}
      showBtn={true}
      btnName="Register"
    />
  );
}

export default Login;
