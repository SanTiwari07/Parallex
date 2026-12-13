import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Film } from "./Film";
const root = createRoot(document.getElementById("mount")!);
(window as any).draw = (frame: number) =>
  flushSync(() =>
    root.render(<Film frame={frame} qr={location.search === "?qr"} />),
  );
