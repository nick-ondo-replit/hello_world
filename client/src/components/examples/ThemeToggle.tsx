import ThemeToggle from '../ThemeToggle';
import { ThemeProvider } from '@/hooks/useTheme';

export default function ThemeToggleExample() {
  return (
    <ThemeProvider>
      <div className="relative h-24 w-24">
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}
