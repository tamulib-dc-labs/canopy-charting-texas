import React from "react";
import { browseCard, featureCard } from "./exhibit";

type ExhibitCardsProps = {
  /** Slugs of featured areas to link to ("preface" is the homepage). */
  features?: string[];
  /** Slugs of browse categories to link to; these show an item count. */
  browse?: string[];
};

/** Image cards linking to featured areas and browse categories. */
export default function ExhibitCards({ features = [], browse = [] }: ExhibitCardsProps) {
  const cards = [...features.map(featureCard), ...browse.map(browseCard)];
  return (
    <ul className="exhibit-cards">
      {cards.map(({ href, title, image, count }) => (
        <li key={href}>
          <a className="exhibit-card" href={href}>
            <img src={image} alt="" loading="lazy" width={800} height={600} />
            <span className="exhibit-card__caption">
              <span className="exhibit-card__title">{title}</span>
              {count ? <span className="exhibit-card__count">{count} items</span> : null}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
