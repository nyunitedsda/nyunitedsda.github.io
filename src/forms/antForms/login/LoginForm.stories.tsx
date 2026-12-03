import { type Meta } from '@storybook/react';
import LoginForm from './LoginForm';

export default {
  component: LoginForm,
  title: 'AntForm/LoginForm',

} as Meta;

export const MyStory = () => (
  <LoginForm />
);