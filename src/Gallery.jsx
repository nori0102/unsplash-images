import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useGlobalContext } from "./contaxt";

const url = `https://api.unsplash.com/search/photos?client_id=${
  import.meta.env.VITE_API_KEY
}`;

export const Gallery = () => {
  const { search } = useGlobalContext();
  const { data, isPending, isError } = useQuery({
    queryKey: ["images", search],
    queryFn: async () => await axios.get(`${url}&query=${search}`),
  });
  //   console.log(data);

  if (isPending) {
    return (
      <section className="image-container">
        <h4>Loading...</h4>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="image-container">
        <h4>エラーがあります。...</h4>
      </section>
    );
  }

  const results = data.data.results;
  if (results.length < 1) {
    return (
      <section className="image-container">
        <h4>画像が見つかりません。</h4>
      </section>
    );
  }

  return (
    <section className="image-container">
      {results.map((item) => {
        console.log(item);

        return (
          <img
            src={item?.urls?.regular}
            key={item.id}
            alt={item.alternative_slugs.ja}
            className="img"
          />
        );
      })}
    </section>
  );
};
