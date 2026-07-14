import "./directoryuser.scss";

import { Link } from "react-router-dom";

export default function DirectoryUser({
  id,
  avatar_url,
  name,
  post,
  addressIcon,
  city,
}) {
  return (
    <article className="directory__card">
      <img className="directory__image" src={avatar_url} alt="Изображение" />
      <div className="directory__information">
        <Link to={`/user/${id}`} className="directory__name">
          {name}
        </Link>
        <div className="directory__post">{post}</div>
        <div className="directory__address">
          <img
            className="directory__address-icon"
            src={addressIcon}
            alt="Иконка"
          />
          <div className="directory__address-text">{city}</div>
        </div>
      </div>
    </article>
  );
}
