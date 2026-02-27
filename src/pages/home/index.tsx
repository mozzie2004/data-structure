import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchData } from "../../lib/fetch-data";
import { mapData } from "../../lib/map-data";
import { removeTrailingSlash, trimSlashes } from "../../lib/remove-slash";
import type { ApiResponse } from "../../types";

export const HomePage = () => {
  const { "*": params } = useParams();
  const [data, setData] = useState<ApiResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const folders = params ? removeTrailingSlash(params).split("/") : [];

    fetchData<ApiResponse>("/root")
      .then((res) => {
        setData(
          folders.reduce((a, b) => {
            return a[b].children || a;
          }, res),
        );
      })
      .catch(() => {
        setError("Something went wrong");
      });
  }, [params]);

  if (error) {
    return <div>{error}</div>;
  }

  if (!data) {
    return null;
  }

  return <div>{mapData(data, trimSlashes(params))}</div>;
};
