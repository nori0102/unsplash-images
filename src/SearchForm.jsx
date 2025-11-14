import React, { useEffect } from "react";
import { useGlobalContext } from "./contaxt";

export const SearchForm = () => {
  const { setSearch } = useGlobalContext();
  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(e.target.elements);
    const searchValue = e.target.elements.search.value.trim();
    if (!searchValue) return;
    setSearch(searchValue);
  };

  return (
    <section>
      <h1 className="title">unsplash images</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="search"
          placeholder="入力してください。"
          className="form-input search-input"
        />
        <button type="submit" className="btn">
          検索
        </button>
      </form>
    </section>
  );
};
