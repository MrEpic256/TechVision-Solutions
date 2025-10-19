import { Sun, Moon, Waves } from 'lucide-react';
import { useTheme, type Theme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';

const themes = [
  { value: 'light' as Theme, icon: Sun, label: 'Light' },
  { value: 'dark' as Theme, icon: Moon, label: 'Dark' },
  { value: 'ocean' as Theme, icon: Waves, label: 'Ocean' },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-background p-1">
      {themes.map(({ value, icon: Icon, label }) => (
        <Button
          key={value}
          variant={theme === value ? 'primary' : 'ghost'}
          size="sm"
          onClick={() => setTheme(value)}
          className="h-8 w-8 p-0"
          aria-label={`Switch to ${label} theme`}
          title={`${label} theme`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </Button>
      ))}
    </div>
  );
}
