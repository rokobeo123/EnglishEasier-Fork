import { Languages, Moon, Sun } from 'lucide-react';
import { useI18n, type Language } from '../i18n/I18nProvider';
import { useTheme } from '../theme/ThemeProvider';

export default function GlobalPreferences() {
  const { language, setLanguage, t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed right-4 top-4 z-[100] flex items-center gap-2">
      <button
        type="button"
        onClick={toggleTheme}
        className="preferences-control"
        title={`${t('common.theme')}: ${theme === 'light' ? t('common.light') : t('common.dark')}`}
      >
        {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </button>
      <label className="preferences-control flex items-center gap-2">
        <Languages className="h-4 w-4" />
        <span className="sr-only">{t('common.language')}</span>
        <select
          value={language}
          onChange={(event) => setLanguage(event.target.value as Language)}
          className="preferences-select"
          aria-label={t('common.language')}
        >
          <option value="vi">VI</option>
          <option value="en">EN</option>
          <option value="zh">中文</option>
        </select>
      </label>
    </div>
  );
}
