import { Button, Flex, Form, Popconfirm, Space, Typography } from 'antd';
import { type FC, useMemo } from 'react';
import { fieldMap } from './fieldMap';
import type { ButtonAction, CoreFormProps } from './types';


const CoreForm: FC<CoreFormProps> = (props) => {
  const { actions, fields, initialValues, title } = props;

  const [form] = Form.useForm();

  const actionList: ButtonAction[] = useMemo(() => {
    return [
      ...actions
    ]
  }, [actions]);

  return (
    <Form
      form={form}
      initialValues={initialValues}
    >
      {/* Title */}
      <Flex>
        <Typography.Title level={2}>{title}</Typography.Title>
      </Flex>
      {/* Body */}
      <Form.Item>
        {fields.map(({ name, label, type, rules, options, props }) => {
          const { component: Component, valuePropName, defaultProps } = fieldMap[type];

          return (
            <Form.Item
              key={name}
              label={label}
              name={name}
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
      </Form.Item>
      {/* Actions */}
      <Form.Item
        wrapperCol={{ span: 21, offset: 0 }}

      >
        <Space >
          {
            actionList.map(({ confirm, ...btn }) => confirm ? (
              <Popconfirm
                {...confirm}
                key={btn.title}
                okText={confirm.okText ?? "Ok"}
                cancelText={confirm.cancelText ?? "Cancel"}
              >
                <Button {...btn} />
              </Popconfirm>
            ) : (
              < Button key={btn.title} {...btn} />
            ))
          }
        </Space>
      </Form.Item>
    </Form>
  );
};

export default CoreForm;