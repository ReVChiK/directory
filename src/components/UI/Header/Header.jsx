import "./header.scss";
import Logo from "../Logo/Logo";
import Nav from "../Nav/Nav";

export default function Header() {
  return (
    <header className="header">
      <div className="header__container container">
        <div className="header__content">
          <Logo />
          <Nav />
        </div>
      </div>
    </header>
  );
}
