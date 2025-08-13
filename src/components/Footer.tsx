import { useLanguage } from "../hooks/useLanguage";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 text-center text-xs text-gray-500">
      {t.footer}
    </footer>
  );
}