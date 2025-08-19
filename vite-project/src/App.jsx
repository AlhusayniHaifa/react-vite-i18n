import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from './i18n';
import cookies from 'js-cookie';
import Header from './components/Header';
import Home from './pages/Home';

function App() {
  const { t } = useTranslation();
  const lng = cookies.get('i18next') || 'en';

  useEffect(() => {
    window.document.dir = i18n.dir();
  }, [lng]);

  return (
    <>
      <Header />
      <Home />   {/* Home تشمل كل المحتوى الرئيسي */}
    </>
  );
}


export default App;






