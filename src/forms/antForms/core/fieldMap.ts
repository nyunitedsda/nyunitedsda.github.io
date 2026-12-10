import {
  Checkbox,
  DatePicker,
  Input,
  InputNumber,
  Select,
  TimePicker,
} from 'antd';
import type { ComponentType } from 'react';
import type { FieldType } from './types';

interface FieldMapEntry {
  component: ComponentType<any>;
  valuePropName?: string;
  defaultProps?: Record<string, unknown>;
}

const fullWidth = { width: '100%', zIndex: '10000 !important' };

export const fieldMap: Record<FieldType, FieldMapEntry> = {
  input: { component: Input },
  textarea: { component: Input.TextArea },
  password: {component: Input.Password},
  select: { component: Select },
  number: { component: InputNumber, defaultProps: { style: fullWidth } },
  checkbox: { component: Checkbox, valuePropName: 'checked' },
  date: {
    component: DatePicker,
    defaultProps: { style: fullWidth, format: 'YYYY-MM-DD' },
  },
  time: {
    component: TimePicker,
    defaultProps: { style: fullWidth, format: 'HH:mm' },
  },
  datetime: {
    component: DatePicker,
    defaultProps: { 
      style: {...fullWidth, zIndex: 10000}, 
      showTime: true, 
      format: 'YYYY-MM-DD HH:mm' 
    },
  },
};