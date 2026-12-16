import { LOCALES, SLUGS } from '../support/constants';

const WIDTHS = [320, 360, 375, 768, 1024, 1440];
const GROUPS: [string, string[]][] = [
  ['inicio', LOCALES.map((l) => `/${l}`)],
  ['casos', LOCALES.flatMap((l) => SLUGS.map((s) => `/${l}/projects/${s}`))],
];

describe('Maquetación', () => {
  GROUPS.forEach(([name, pages]) => {
    WIDTHS.forEach((width) => {
      it(`CP-10 sin scroll horizontal en ${name} a ${width} px`, () => {
        const overflows: string[] = [];
        cy.viewport(width, 900);
        pages.forEach((page) => {
          cy.visit(page);
          cy.document().its('fonts.status').should('eq', 'loaded');
          // Contra clientWidth: con barra de scroll clásica, innerWidth esconde hasta 15 px de desborde.
          cy.document().then((doc) => {
            const { scrollWidth, clientWidth } = doc.documentElement;
            if (scrollWidth > clientWidth) overflows.push(`${page} +${scrollWidth - clientWidth}px`);
          });
        });
        cy.then(() => expect(overflows, `desbordes a ${width} px`).to.deep.eq([]));
      });
    });
  });
});
