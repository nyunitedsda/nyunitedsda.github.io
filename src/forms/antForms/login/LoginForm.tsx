import { message } from 'antd';
import { type FC, useCallback } from 'react';
import { useNavigate } from 'react-router';
import type { LoginCredentials } from '@/api';
import { routePaths, useAuthentication } from '@/hooks';
import { DynamicForm } from '../core';
import { loginFormFields } from './login.config';

const SIGN_IN = "Sign In";
const LOGIN_ERROR = "Login Failed";

const LoginForm: FC = () => {
  const { login } = useAuthentication();
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const handleSubmit = useCallback(async (values: LoginCredentials) =>
    await login(values)
      .then((data) => {
        data.message && messageApi.success(
          data.message,
          4,
        )
        navigate(routePaths.ADMIN_USERS, { replace: true });
      }).catch((e) => {
        console.error(`login Error: ${e}`);
        messageApi.error(
          e.message || LOGIN_ERROR,
          4,
        )
      })
    , [login, navigate, messageApi]);

  return (
    <>
      {contextHolder}
      <DynamicForm
        fields={loginFormFields}
        onSubmit={handleSubmit}
        submitText={SIGN_IN}
      />
    </>
  );
};

export default LoginForm;
