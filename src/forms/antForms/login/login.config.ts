import { checkboxField, type FieldConfig, inputField, passwordField, required } from "../core";

export const loginFormFields: FieldConfig[] = [
  inputField("username", "Username", {
    rules: [
      required("Username"),
      { min: 3, type: "string" },
    ],
  }),
  passwordField("password", "Password", {
    rules: [
      required("Password"),
      { min: 3, type: "string" },
    ],
    props: { type: "password" }
  }),
  checkboxField("rememberMe", "Remember Me"),

];
