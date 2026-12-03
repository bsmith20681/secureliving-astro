import { makeIds, buildWebSite, buildPiece } from '@jdevalk/seo-graph-core';
import { authorUrl } from './pagination';

/** Shared JSON-LD pieces, so every page describes Secure Living and its authors the same way. */

export const siteUrl = 'https://secureliving.com';

const ids = makeIds({ siteUrl });

/** The @id of the Secure Living Organization. Reference it with `{ '@id': organizationId }`. */
export const organizationId = ids.organization('secureliving');

export const organizationPiece = buildPiece({
  '@type': 'Organization',
  '@id': organizationId,
  name: 'Secure Living',
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}/images/cropped-favicon-sm-32x32.png`,
  },
});

export const websitePiece = buildWebSite(
  { url: `${siteUrl}/`, name: 'Secure Living', publisher: { '@id': organizationId } },
  ids
);

/** Absolute URL of an author's page: "ben-smith" becomes "https://secureliving.com/author/ben-smith/". */
export function authorProfileUrl(authorId: string): string {
  return new URL(authorUrl(authorId), siteUrl).href;
}

/**
 * The @id of an author's Person entry. It's defined in full on their author page, and
 * articles reference it so search engines tie each article to that same person.
 */
export function personId(authorId: string): string {
  return `${authorProfileUrl(authorId)}#person`;
}
