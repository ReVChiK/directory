import "./user.scss";

import { useState, useRef, useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";

import { ConvertDate } from "../../utils/utils";

import Header from "@UI/Header/Header";
import Footer from "@UI/Footer/Footer";
import Loader from "@UI/Loader/Loader";

import BackIcon from "@IMG/back_icon.svg";

import ActivityIcon from "@IMG/activity_icon.svg";
import CityIcon from "@IMG/city_icon.svg";
import EmailIcon from "@IMG/email_icon.svg";
import BirthdayIcon from "@IMG/birthday_icon.svg";

export default function User() {
  //state
  const [user, setUser] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const params = useParams();

  // ref
  const abortControllerRef = useRef(null);

  // variables
  const HOST = import.meta.env.VITE_SERVER_HOST || "localhost";
  const PORT = import.meta.env.VITE_SERVER_PORT || 3000;
  const API_URL = `http://${HOST}:${PORT}/api/users`;

  const userId = useMemo(() => {
    const id = parseInt(params.id ?? "", 10);
    return Number.isFinite(id) ? id : null;
  }, [params.id]);

  const currentUser = useMemo(() => {
    if (userId == null) return null;
    return user.find((u) => u.id === userId) ?? null;
  }, [user, userId]);

  // effects
  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setError(null);

    fetch(API_URL, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}:${res.statusText}`);
        }
        const data = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected API response format");
        }

        return data;
      })
      .then((data) => {
        setUser(data);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load user");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <>
      <Header />
      <section className="user">
        <div className="user__container container">
          <Link to="/" className="user__link">
            <img className="user__link-image" src={BackIcon} alt="Иконка" />
            <div className="user__link-text">Назад</div>
          </Link>
          {isLoading ? (
            <Loader />
          ) : error ? (
            <div className="user__error">Ошибка: {error}</div>
          ) : userId == null ? (
            <div className="user__error">Неккоректный ID пользователя</div>
          ) : !currentUser ? (
            <div className="user__error">Пользователь не найден!</div>
          ) : (
            <div className="user__information">
              <img
                className="user__preview"
                src={currentUser.avatar_url}
                alt="Изображение"
              />
              <div className="user__content">
                <h2 className="user__name">
                  {`${currentUser.surname} ${currentUser.name}`}
                </h2>
                <h3 className="user__post">{currentUser.post}</h3>
                <div className="user__layout">
                  <div className="user__activity user__layout-item">
                    <img
                      className="user__activity-image user__layout-image"
                      src={ActivityIcon}
                      alt="Иконка"
                    />
                    <div className="user__activity-text user__layout-text">
                      {currentUser.activity}
                    </div>
                  </div>
                  <div className="user__city user__layout-item">
                    <img
                      className="user__city-image user__layout-image"
                      src={CityIcon}
                      alt="Иконка"
                    />
                    <div className="user__city-text user__layout-text">
                      {currentUser.city}
                    </div>
                  </div>
                  <div className="user__email user__layout-item">
                    <img
                      className="user__email-image user__layout-image"
                      src={EmailIcon}
                      alt="Иконка"
                    />
                    <div className="user__email-text user__layout-text">
                      {currentUser.email}
                    </div>
                  </div>
                  <div className="user__birthday user__layout-item">
                    <img
                      className="user__birthday-image user__layout-image"
                      src={BirthdayIcon}
                      alt="Иконка"
                    />
                    <div className="user__birthday-text user__layout-text">
                      {ConvertDate(currentUser.birthday, "-")}
                    </div>
                  </div>
                </div>
                <div className="user__about">
                  <h2 className="user__about-title">Описание</h2>
                  <p className="user__about-description">
                    {currentUser.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
