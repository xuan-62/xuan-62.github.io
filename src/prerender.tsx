import { renderToString } from "react-dom/server";
import Portfolio from "./pages/Portfolio";
import Timeline from "./pages/Timeline";
import Artwork from "./pages/Artwork";

export const pages = {
  "/": () => renderToString(<Portfolio/>),
  "/timeline/": () => renderToString(<Timeline/>),
  "/art/": () => renderToString(<Artwork/>),
};
