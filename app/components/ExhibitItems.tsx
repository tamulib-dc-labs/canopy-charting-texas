import React from "react";
import { getBrowse, getItem } from "./exhibit";

type ExhibitItemsProps = {
  /** Item UUIDs to show, in order. */
  items?: string[];
  /** Or: a browse category slug, to show everything in it. */
  browse?: string;
  /** Float a single item beside `children` instead of showing a grid. */
  side?: "left" | "right";
  children?: React.ReactNode;
};

/** Exhibit items as linked figures: a grid, or one figure beside text. */
export default function ExhibitItems({ items, browse, side, children }: ExhibitItemsProps) {
  const uuids = browse ? getBrowse(browse).items : items || [];
  const figures = uuids.map((uuid) => {
    const { title, issued, image, href } = getItem(uuid);
    return (
      <a className="exhibit-item" href={href} key={uuid}>
        <figure>
          <img src={`${image}/full/!600,600/0/default.jpg`} alt="" loading="lazy" />
          <figcaption>
            {title}
            <span className="exhibit-item__date">{issued}</span>
          </figcaption>
        </figure>
      </a>
    );
  });

  if (side) {
    return (
      <div className={`exhibit-aside exhibit-aside--${side}`}>
        <div className="exhibit-aside__items">{figures}</div>
        <div className="exhibit-aside__text">{children}</div>
      </div>
    );
  }
  return <div className={`exhibit-items${browse ? " exhibit-items--browse" : ""}`}>{figures}</div>;
}
