import type { ButtonProps, PopconfirmProps } from "antd";
import type { Rule } from "antd/es/form";

export type FieldType =
  | 'input'
  | 'textarea'
  | 'select'
  | 'number'
  | 'checkbox'
  | 'date'
  | 'time'
  | 'datetime'
  | 'password';

export type FieldOptions = Partial<Omit<FieldConfig, 'name' | 'label' | 'type'>>;

export interface FieldConfig {
  name: string;
  label?: string;
  type: FieldType;
  rules?: Rule[];
  options?: { label: string; value: string | number }[];
  props?: Record<string, unknown>;
}

// Number: convenience shortcuts for the common InputNumber props
export interface NumberOptions extends FieldOptions {
  min?: number;
  max?: number;
  precision?: number;
  step?: number;
}

export interface DynamicFormProps<T> {
  fields: FieldConfig[];
  initialValues?: Partial<T>;
  onSubmit: (values: T) => Promise<void> | void;
  submitText?: string;
}

export interface ButtonAction extends ButtonProps {
  confirm?: PopconfirmProps;
}

export interface CoreFormProps {
  actions: ButtonAction[];
  fields: FieldConfig[];  
  initialValues?: Record<string, unknown>;
  title?: string;
}