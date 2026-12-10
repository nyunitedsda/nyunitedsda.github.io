import { type FieldConfig, inputField, required } from "@/forms/antForms";

export const blogFormFields: FieldConfig[] = [
  inputField("title", "Title", {
    rules: [
      required("Title")
    ]
  }),
  inputField("category", "Category"),
  inputField("img_src", "Image Source", {
    rules: [],
    props: { type: "string"}
  }),
  inputField("content", "Content", {
    rules: [
      required("Content"),
      { min: 10, type: "string" }
    ],
    props: { type: "string", }
  }),

];