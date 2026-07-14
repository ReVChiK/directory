import "./logo.scss";
import { Link } from "react-router-dom";

import LogoIcon from "@IMG/logo_icon.svg";

export default function Logo() {
  return (
    <div className="header__logo">
      <Link to="/" className="header__logo-link">
        <img className="header__logo-image" src={LogoIcon} alt="Иконка" />
        <div className="header__logo-title">Каталог</div>
      </Link>
    </div>
  );
}
