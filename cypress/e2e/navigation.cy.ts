import { CV_LINK_NAME, DESKTOP_MIN_WIDTH, LOCALES, MENU } from '../support/constants';

const isDesktop = Cypress.config('viewportWidth') >= DESKTOP_MIN_WIDTH;
const menuButton = () => cy.get('button[aria-controls="mobile-menu"]');

describe('Navegación', () => {
  if (!isDesktop) {
    it('CP-08 menú móvil: abre, lleva a las anclas y cierra con Escape', () => {
      cy.visit('/en');
      menuButton().should('have.attr', 'aria-expanded', 'false').click();
      menuButton().should('have.attr', 'aria-expanded', 'true');
      MENU.en.forEach(([id, label]) => {
        cy.get('#mobile-menu').contains('a', label).should('have.attr', 'href', `/en#${id}`);
      });
      cy.get('#mobile-menu').contains('a', CV_LINK_NAME).should('be.visible');

      cy.get('#mobile-menu').contains('a', 'Experience').click();
      cy.location('hash').should('eq', '#experience');
      cy.get('#experience').should('be.visible');

      menuButton().click().should('have.attr', 'aria-expanded', 'true');
      cy.get('body').type('{esc}');
      menuButton().should('have.attr', 'aria-expanded', 'false');
      cy.get('#mobile-menu').should('not.exist');
    });
  } else {
    LOCALES.forEach((locale) => {
      it(`CP-08 /${locale}: en escritorio no hay botón de menú y la navegación está en línea`, () => {
        cy.visit(`/${locale}`);
        menuButton().should('not.be.visible');
        cy.get('header nav a[href*="#"]').then(($links) => {
          const found = $links.toArray().map((a) => [a.getAttribute('href')?.split('#')[1], a.textContent]);
          expect(found).to.deep.eq(MENU[locale]);
        });
        cy.get('header nav a[href*="#"]').should('be.visible');
        cy.get('header').contains('a', /^en$/).should('be.visible');
        cy.get('header').contains('a', /^es$/).should('be.visible');
        cy.get('header').contains('a', CV_LINK_NAME).should('be.visible');
      });

      it(`CP-20 /${locale}: el menú marca la sección en pantalla (scroll-spy)`, () => {
        cy.visit(`/${locale}`);
        MENU[locale].forEach(([id]) => {
          // La sección queda cruzando la franja central, que es la que mira el sitio.
          cy.window().then((win) => {
            const top = win.document.getElementById(id)!.getBoundingClientRect().top + win.scrollY;
            win.scrollTo({ top: top - win.innerHeight * 0.3, behavior: 'instant' });
          });
          cy.get(`header nav a[href="/${locale}#${id}"]`).should('have.attr', 'aria-current', 'true');
          cy.get('header nav a[href*="#"][aria-current]').should('have.length', 1);
        });
      });
    });
  }
});
