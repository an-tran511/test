import { ThemeIcon, UnstyledButton } from '@mantine/core';
import { ChevronLeft } from 'lucide-react';
import classes from './ModuleIcon.module.css';

interface ModuleMainIconProps {
  icon: React.ReactNode; // module icon
  onBack?: () => void;
}

export function ModuleMainIcon({ icon, onBack }: ModuleMainIconProps) {
  return (
    <UnstyledButton className={classes.root} onClick={onBack}>
      <ThemeIcon variant="white" size="lg">
        <span className={`${classes.icon} ${classes.primary}`}>{icon}</span>

        <span className={`${classes.icon} ${classes.secondary}`}>
          <ChevronLeft size={24} color="black" />
        </span>
      </ThemeIcon>
    </UnstyledButton>
  );
}
