import React from "react";
import { getItemByManifestId, getThemes } from "./exhibit";

/** Curator's abstract and exhibit themes for a work page. */
export default function ExhibitNote({ manifest }: { manifest?: { id?: string; summary?: unknown } }) {
  const item = getItemByManifestId(manifest?.id);
  if (!item) return null;
  const themes = getThemes(item.uuid);
  // If the manifest gains its own summary, <Summary> shows that instead.
  const abstract = manifest?.summary ? [] : item.abstract;
  return (
    <div className="exhibit-note">
      {abstract.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {themes.length ? (
        <p className="exhibit-note__themes">
          <strong>Exhibit themes:</strong>{" "}
          {themes.map(({ slug, title }, i) => (
            <React.Fragment key={slug}>
              {i ? "; " : ""}
              <a href={`/browse/${slug}`}>{title}</a>
            </React.Fragment>
          ))}
        </p>
      ) : null}
    </div>
  );
}
