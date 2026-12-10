import { type Meta } from '@storybook/react';
import { loginFormFields } from '../login/login.config';
import CoreForm from './CoreForm';

export default {
  component: CoreForm,
  title: 'AntForm/CoreForm',

} as Meta;

export const MyStory = () => (
  <CoreForm
    title={"Default Form"}
    actions={[
      {
        children: "Cancel",
        type: "default"
      },

      {
        children: "Submit",
        type: "primary"
      },
    ]}
    fields={loginFormFields}
  />
);

export const ConfirmSubmitStory = () => (
  <CoreForm
    title={"User Submit"}
    actions={[
      {
        children: "Cancel",
        type: "default"
      },

      {
        children: "Submit",
        type: "primary",
        confirm: {
          title: "Form submission",
          description: "Submission is final, do you want to submit?",
          okText: "YES!",
          cancelText: "NO!"
        }
      },
    ]}
    fields={loginFormFields}
  />
);