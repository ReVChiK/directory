import "./navitem.scss";
import { Link } from "react-router-dom";

export default function NavItem({ text }) {
  return (
    <li className="nav__list-item">
      <Link to="/" className="nav__list-link">
        {text}
      </Link>
    </li>
  );
}
