import { LOCALES, type Locale } from '../support/constants';

const COPY: Record<Locale, { metrics: [string, string][]; limits: string; notice: string }> = {
  en: {
    metrics: [
      ['42', 'business rules'],
      ['1,002', 'tests with mvn verify'],
      ['94.0%', 'line coverage in core'],
    ],
    limits: 'Limits',
    notice: 'The first use can take close to a minute and a half.',
  },
  es: {
    metrics: [
      ['42', 'reglas de negocio'],
      ['1 002', 'pruebas con mvn verify'],
      ['94,0 %', 'cobertura de líneas en core'],
    ],
    limits: 'Límites',
    notice: 'El primer uso puede tardar cerca de un minuto y medio.',
  },
};

// Une espacios, saltos de línea y espacios sin corte para comparar texto visible.
const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

describe('Caso comprobante-cr', () => {
  LOCALES.forEach((locale) => {
    describe(`/${locale}`, () => {
      const { metrics, limits, notice } = COPY[locale];

      beforeEach(() => {
        cy.visit(`/${locale}/projects/comprobante-cr`);
      });

      it(`CP-27 /${locale}: muestra las cifras del caso`, () => {
        metrics.forEach(([value, label]) => {
          cy.contains('main li', label).scrollIntoView();
          cy.contains('main li', label)
            .should('be.visible')
            .and(($li) => {
              expect(clean($li.text())).to.eq(`${value}${label}`);
            });
        });
      });

      it(`CP-28 /${locale}: el bloque de límites es visible`, () => {
        cy.contains('article h3', limits).scrollIntoView();
        cy.contains('article h3', limits).should('be.visible').next('ul').find('li').should('have.length', 4);
      });

      it(`CP-29 /${locale}: el aviso del demo dice un minuto y medio, no 30 s`, () => {
        cy.get('article aside').scrollIntoView();
        cy.get('article aside')
          .should('be.visible')
          .and(($aside) => {
            expect(clean($aside.text())).to.contain(notice);
          });
        cy.get('main').should(($main) => {
          expect(clean($main.text())).not.to.match(/(?<![\d.,])30 ?(s\b|seg)/);
        });
      });
    });
  });
});
