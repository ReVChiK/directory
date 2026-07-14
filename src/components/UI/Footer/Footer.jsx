import { useState } from "react";
import "./footer.scss";

export default function Footer() {
  const [year, setYear] = useState(new Date());
  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__content">
          <div className="footer__text">
            © {year.getFullYear()} Каталог Inc.
          </div>
          <div className="footer__text">Только для внутреннего пользования</div>
        </div>
      </div>
    </footer>
  );
}
