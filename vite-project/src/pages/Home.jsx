import React from "react";
import { useTranslation } from "react-i18next";
import "./Home.css";

const Home = () => {
  const { t } = useTranslation();

  return (
    <main className="Home">
      <div className="login-container">
        {/* Header الفورم */}
        <div className="login-header">
          <h1>{t("login")}</h1>
          <p>{t("loginSubtitle")}</p>
        </div>

        {/* الفورم */}
        <form>
          {/* اسم المستخدم */}
          <div className="form-group">
            <label htmlFor="username">{t("username")}</label>
            <input type="text" id="username" name="username" required />
            <span className="error-message">{t("usernameError")}</span>
          </div>

          {/* كلمة المرور */}
          <div className="form-group password-field">
            <label htmlFor="password">{t("password")}</label>
            <input type="password" id="password" name="password" required />
            <button type="button" className="toggle-password">
              {/* أيقونة العين */}
            </button>
            <span className="error-message">{t("passwordError")}</span>
          </div>

          {/* خيارات الفورم */}
          <div className="form-options">
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">{t("rememberMe")}</label>
            </div>
            <a href="#" className="forgot-password">
              {t("forgetPassword")}
            </a>
          </div>

          {/* زر تسجيل الدخول */}
          <button type="submit" className="login-button">
            {t("loginButton")}
          </button>

          {/* رابط التسجيل */}
          <div className="register-link">
            {t("notMember")} <a href="#">{t("signup")}</a>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Home;
