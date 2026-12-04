import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Brand } from '../Brand/Brand';
import buttonStyles from '../Button/Button.module.css';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { href: '#freight', label: 'Грузоперевозки', hasMenu: true },
  { href: '#ved', label: 'Услуги ВЭД', hasMenu: true },
  { href: '#geography', label: 'География', hasMenu: false },
  { href: '#about', label: 'О компании', hasMenu: false },
  { href: '#cases', label: 'Кейсы', hasMenu: false },
] as const;

const BODY_MENU_CLASS = 'is-nav-open';
const DESKTOP_NAV_QUERY = '(min-width: 1024px)';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const navId = useId();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
  };

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_NAV_QUERY);
    const onViewportChange = () => {
      if (media.matches) {
        setIsMenuOpen(false);
      }
    };

    media.addEventListener('change', onViewportChange);

    return () => {
      media.removeEventListener('change', onViewportChange);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle(BODY_MENU_CLASS, isMenuOpen);

    return () => {
      document.body.classList.remove(BODY_MENU_CLASS);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const header = headerRef.current;
    const getFocusable = () => {
      if (!header) {
        return [];
      }

      return Array.from(
        header.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]):not([aria-hidden="true"])',
        ),
      ).filter(
        (element) =>
          element.tabIndex !== -1 &&
          element.getAttribute('aria-hidden') !== 'true',
      );
    };

    const firstNavLink = navRef.current?.querySelector<HTMLElement>('a[href]');
    firstNavLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const items = getFocusable();
      if (items.length === 0) {
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  const ctaClassName = [buttonStyles.button, buttonStyles.primary, styles.cta]
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.inner}>
        <Brand tone="onDark" onClick={closeMenu} />

        <nav
          ref={navRef}
          id={navId}
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
          aria-label="Основная навигация"
        >
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a className={styles.navLink} href={item.href} onClick={closeMenu}>
                  {item.label}
                  {item.hasMenu ? (
                    <ChevronDown className={styles.chevron} size={14} strokeWidth={2} aria-hidden />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
          <a className={`${ctaClassName} ${styles.ctaMobile}`} href="#contacts" onClick={closeMenu}>
            Оставить заявку
          </a>
        </nav>

        <div className={styles.actions}>
          <a
            className={`${ctaClassName} ${styles.ctaDesktop}`}
            href="#contacts"
            onClick={closeMenu}
          >
            Оставить заявку
          </a>
          <button
            ref={menuButtonRef}
            className={styles.menuButton}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls={navId}
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <button
          className={styles.backdrop}
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={closeMenu}
        />
      ) : null}
    </header>
  );
}
