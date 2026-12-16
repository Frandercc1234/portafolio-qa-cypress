import { LOCALES, SLUGS } from '../../support/constants';

describe('API: sitemap y robots', () => {
  it('CP-11 /sitemap.xml responde 200 y lista las 20 URLs', () => {
    const paths = ['', '/qa', ...SLUGS.map((slug) => `/projects/${slug}`)];
    const expected = LOCALES.flatMap((l) => paths.map((p) => `${Cypress.config('baseUrl')}/${l}${p}`));
    cy.request('/sitemap.xml').then((res) => {
      expect(res.status).to.eq(200);
      const locs = [...(res.body as string).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
      expect(locs).to.have.length(20);
      expect(locs).to.have.members(expected);
    });
  });

  it('CP-12 /robots.txt apunta al sitemap', () => {
    cy.request('/robots.txt').then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.match(/^Sitemap:\s*https:\/\/frandercenteno\.vercel\.app\/sitemap\.xml/im);
    });
  });
});
