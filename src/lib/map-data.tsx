import { Link } from "react-router";
import { FileIcon } from "../icons/file";
import { FolderIcon } from "../icons/folder";
import type { ApiResponse } from "../types";
import { trimSlashes } from "./remove-slash";

export const mapData = (data: ApiResponse, prevKey = "") => {
  const level = Object.entries(data);

  return (
    <ul>
      {level.map(([key, children], i) => {
        const folderPath = trimSlashes(prevKey + "/" + key);

        return (
          <li key={i}>
            {children.type === "folder" && (
              <Link className="title" to={`/${folderPath}`}>
                <FolderIcon />
                {key}
              </Link>
            )}
            {children.type === "file" && (
              <div className="title">
                <FileIcon />
                {key}
              </div>
            )}
            {children.type === "folder" &&
              !!children.children &&
              mapData(children.children, folderPath)}
          </li>
        );
      })}
    </ul>
  );
};
