import "./nav.scss";
import NavItem from "./NavItem/NavItem";
import NavList from "./NavList/NavList";

export default function Nav() {
  return (
    <nav className="nav">
      <NavList>
        <NavItem text="Люди" />
        <NavItem text="Команда" />
      </NavList>
    </nav>
  );
}
