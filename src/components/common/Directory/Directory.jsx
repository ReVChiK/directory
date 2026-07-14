import "./directory.scss";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Search from "../Search/Search";

import DirectoryList from "@COMMON/DirectoryList/DirectoryList";
import DirectoryUser from "@COMMON/DirectoryUser/DirectoryUser";
import Loader from "@UI/Loader/Loader";

import SearchIcon from "@IMG/search_icon.svg";
import DirectoryAddress from "@IMG/directory_icon.svg";

export default function Directory() {
  // state
  const [searchValue, setSearchValue] = useState("");
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // ref
  const abortControllerRef = useRef(null);

  // variables
  const HOST = import.meta.env.VITE_SERVER_HOST || "localhost";
  const PORT = import.meta.env.VITE_SERVER_PORT || 3000;
  const API_URL = `http://${HOST}:${PORT}/api/users`;

  const filteredUsers = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    if (!query) return users;

    return users.filter((user) => {
      const name = String(user.name ?? "").toLowerCase();
      const post = String(user.post ?? "").toLowerCase();
      return name.includes(query) || post.includes(query);
    });
  }, [users, searchValue]);

  // handlers
  const handleSearchChange = useCallback((e) => {
    setSearchValue(e.target.value);
  }, []);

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
        setUsers(data);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load users");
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
    <section className="directory">
      <div className="directory__container container">
        <div className="directory__head">
          <div className="directory__aside">
            <h2 className="directory__title">Люди</h2>
            <p className="directory__description">
              Познакомьтесь с командой. Список всех сотрудников наших офисов по
              всему миру.
            </p>
          </div>
          <Search
            searchValue={searchValue}
            onChange={handleSearchChange}
            searchIcon={SearchIcon}
          />
        </div>
        {isLoading ? (
          <DirectoryList>
            <Loader />
            <Loader />
            <Loader />
          </DirectoryList>
        ) : (
          <DirectoryList>
            {filteredUsers.map((user) => (
              <DirectoryUser
                key={user.id}
                {...user}
                addressIcon={DirectoryAddress}
              />
            ))}
          </DirectoryList>
        )}
        {error && (
          <h2 className="directory__error">Пользователи не найдены!</h2>
        )}
      </div>
    </section>
  );
}
