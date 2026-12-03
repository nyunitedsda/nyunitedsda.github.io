import { Button, Form } from 'antd';
import { fieldMap } from './fieldMap';
import type { DynamicFormProps } from './types';

function DynamicForm<T extends object>(fProps: DynamicFormProps<T>) {
  const { fields, initialValues, onSubmit, submitText = 'Submit' } = fProps;
  const [form] = Form.useForm<T>();

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onSubmit}
    >
      {fields.map(({ name, label, type, rules, options, props }) => {
        const { component: Component, valuePropName, defaultProps } = fieldMap[type];
        return (
          <Form.Item
            key={name}
            name={name}
            label={label}
            rules={rules}
            valuePropName={valuePropName}
          >
            <Component
              {...(options && { options })}
              {...defaultProps}
              {...props}
            />
          </Form.Item>
        );
      })}
      <Button type="primary" htmlType="submit" size='medium'>
        {submitText}
      </Button>
    </Form>
  );
}

export default DynamicForm;