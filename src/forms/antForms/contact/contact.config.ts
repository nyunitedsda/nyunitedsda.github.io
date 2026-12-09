import { CONTACT_EDITOR_CONSTANTS } from "@/constants";
import { checkboxField, type FieldConfig, inputField, required } from "../core";

const {
  CITY_LABEL,
  CONTACT_NAME,
  COUNTRY_LABEL,
  DEFAULT_CONTACT,
  EMAIL_LABEL,
  MAIL_ADDRESS_LABEL,
  MAILING_RECIPIENT_LABEL,
  PHONE_LABEL,
  STREET_LABEL,
  ZIP_CODE_LABEL,
} = CONTACT_EDITOR_CONSTANTS;

export const contactFormFields: FieldConfig[] = [
  inputField("contact_name", CONTACT_NAME, {
    rules: [required("Name"), { min: 1, type: "string" },],
    props: { placeholder: "Enter name" }
  }),
  inputField("email", EMAIL_LABEL, {
    rules: [required("Email"), { type: 'email' }],
    props: { type: "email", placeholder: "Enter email address" }
  }),
  inputField("phone", PHONE_LABEL, {
     rules: [required(PHONE_LABEL), { max: 10 }],
    props: { type: 'phone'}
  }),

  inputField("street", STREET_LABEL, {
     rules: [required(STREET_LABEL), {  max: 255 }],
    props: {placeholder: "Enter street address" }
  }),
  inputField("city", CITY_LABEL, {
     rules: [required(CITY_LABEL), { max: 100 }],
    props: {placeholder: "Enter city"}
  }),
  inputField("country", COUNTRY_LABEL, {
     rules: [required(COUNTRY_LABEL), { max: 50 }],
    props: {placeholder: "Enter country"}
  }),
  inputField("zip_code",ZIP_CODE_LABEL , {
     rules: [
      required(ZIP_CODE_LABEL), 
      { message: "ZIP code must be in a valid USA (12345 or 12345-6789) or Canada (A1A 1A1) format", max: 12 }
    ],
    props: {placeholder: "Enter ZIP/postal code"}
  }),  
  inputField("mailing_recipient", MAILING_RECIPIENT_LABEL, {
     rules: [ { max: 50 }],
    props: {placeholder: "Enter mailing recipient name"}
  }),
  inputField("mail_address", MAIL_ADDRESS_LABEL, {
     rules: [{max: 255}],
    props: {placeholder: "Enter mailing address"}
  }),
  checkboxField('is_default', DEFAULT_CONTACT)
];