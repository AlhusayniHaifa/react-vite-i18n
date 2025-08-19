import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import './Header.css';

const Header = () => {
  const { t } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language || 'en');

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setCurrentLang(lng);
  };

  return (
    <header className="header">
      {/* يسار: اللوجو */}
      <div className="logo">
        <img
          src="/HI_logo_circular.png"
          alt="Logo"
          style={{ width: "50px", height: "auto" }}
        />
      </div>

      {/* وسط: الروابط (تطلع بالنص تمامًا) */}
      <nav className="nav">
        <a href="/">{t('home')}</a>
        <a href="/service">{t('service')}</a>
        <a href="/aboutUs">{t('aboutUs')}</a>
        <a href="/contactUs">{t('contactUs')}</a>
      </nav>

      {/* يمين: سويتش اللغة */}
      <div className="tools">
        <div className="language-switch">
          <span
            className={currentLang === 'ar' ? 'active' : ''}
            onClick={() => changeLanguage('ar')}
          >
            العربية
          </span>
          <span>|</span>
          <span
            className={currentLang === 'en' ? 'active' : ''}
            onClick={() => changeLanguage('en')}
          >
            English
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
