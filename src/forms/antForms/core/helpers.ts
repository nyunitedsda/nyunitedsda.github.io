import type { Rule } from 'antd/es/form';
import type { FieldConfig, FieldOptions, FieldType, NumberOptions } from './types';

export const required = (label: string): Rule => ({
  required: true,
  message: `${label} is required`,
});

// Generic factory
const makeField =
  (type: FieldType) =>
  (name: string, label: string, opts: FieldOptions = {}): FieldConfig => ({
    name,
    label,
    type,
    ...opts,
  });

export const inputField = makeField('input');
export const textareaField = makeField('textarea');
export const dateField = makeField('date');
export const timeField = makeField('time');
export const dateTimeField = makeField('datetime');
export const passwordField = makeField('password');

export const selectField = (
  name: string,
  label: string,
  options: FieldConfig['options'],
  opts: FieldOptions = {}
): FieldConfig => ({ name, label, type: 'select', options, ...opts });


export const numberField = (
  name: string,
  label: string,
  { min, max, precision, step, props, ...opts }: NumberOptions = {}
): FieldConfig => ({
  name,
  label,
  type: 'number',
  props: { min, max, precision, step, ...props },
  ...opts,
});

// Checkbox: text is the checkbox's own label, shown next to the box
export const checkboxField = (
  name: string,
  text: string,
  { props, ...opts }: FieldOptions = {}
): FieldConfig => ({
  name,
  type: 'checkbox',
  props: { children: text, ...props },
  ...opts,
});