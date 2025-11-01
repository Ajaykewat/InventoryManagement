import React from "react";
import AuthLayout from "../../components/AuthLayout";

const inputFields = [
  {
    label: "Name",
    type: "text",
    placeholder: "Enter your name",
  },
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

function Registration() {
  return (
    <AuthLayout
      header="Create Account"
      message="Please fill in the form to register"
      inputs={inputFields}
      showBtn={true}
      btnName="Register"
    />
  );
}

export default Registration;
