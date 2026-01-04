import classes from '@/components/ui/Button/Button.module.css';
import { Button, createTheme } from '@mantine/core';

export const theme = createTheme({
  colors: {
    paleBlue: [
      '#ecf4ff',
      '#dce4f5',
      '#b9c7e2',
      '#94a8d0',
      '#748dc0',
      '#5f7cb7',
      '#5474b4',
      '#44639f',
      '#3a5890',
      '#2c4b80',
    ],
  },
  primaryColor: 'paleBlue',
  components: {
    Button: Button.extend({
      classNames: classes,
    }),
  },
});
