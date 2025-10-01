import Home from '../../pages/Home';
import { ThemeProvider } from '@/hooks/useTheme';

export default function HomeExample() {
  return (
    <ThemeProvider>
      <Home />
    </ThemeProvider>
  );
}
