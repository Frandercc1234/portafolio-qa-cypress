import {
  CASE_TITLES,
  CV_LINK_NAME,
  CV_PATH,
  DESKTOP_MIN_WIDTH,
  FEATURED_SLUGS,
  HOME_SECTIONS,
  LOCALES,
  OTHER_SLUGS,
  OWNER_NAME,
  QA_ROW_TITLE,
  SOCIAL_LINKS,
  STACK_GROUPS,
} from '../support/constants';

const isDesktop = Cypress.config('viewportWidth') >= DESKTOP_MIN_WIDTH;

describe('Inicio', () => {
  const caseNumber = { en: 'CP-01', es: 'CP-02' } as const;

  LOCALES.forEach((locale) => {
    it(`${caseNumber[locale]} /${locale}: muestra el nombre y ofrece el CV del idioma en la cabecera y al final`, () => {
      cy.visit(`/${locale}`);
      cy.get('h1').should('have.length', 1).and('have.text', OWNER_NAME);

      cy.get('#contact').contains('a', CV_LINK_NAME).should('have.attr', 'href', CV_PATH[locale]);

      if (!isDesktop) cy.get('button[aria-controls="mobile-menu"]').click();
      const header = isDesktop ? 'header' : '#mobile-menu';
      cy.get(header)
        .contains('a', CV_LINK_NAME)
        .should('be.visible')
        .and('have.attr', 'href', CV_PATH[locale]);
    });

    it(`CP-18 /${locale}: el hero tiene los botones de WhatsApp, LinkedIn y GitHub`, () => {
      cy.visit(`/${locale}`);
      // El hero es el bloque del h1: sus únicos enlaces son los tres botones.
      cy.get('main h1')
        .parent()
        .find('a')
        .should('have.length', SOCIAL_LINKS.length)
        .each(($a, i) => {
          const [name, href] = SOCIAL_LINKS[i];
          expect($a.text()).to.contain(name);
          expect($a.attr('href')).to.eq(href);
          expect($a.attr('target')).to.eq('_blank');
        });
    });

    it(`CP-19 /${locale}: las secciones salen en orden, con About me justo después del hero`, () => {
      cy.visit(`/${locale}`);
      cy.get('main section[id]').then(($sections) => {
        const found = $sections.toArray().map((s) => [s.id, s.querySelector('h2')?.textContent]);
        expect(found).to.deep.eq(HOME_SECTIONS[locale]);
      });
    });

    it(`CP-21 /${locale}: los destacados salen en orden y comprobante-cr y purareserva-mobile van primero y en grande`, () => {
      cy.visit(`/${locale}`);
      cy.get('#projects h3 a').then(($links) => {
        expect($links.toArray().map((a) => a.getAttribute('href'))).to.deep.eq(
          FEATURED_SLUGS.map((slug) => `/${locale}/projects/${slug}`),
        );
        expect($links.toArray().map((a) => a.textContent)).to.deep.eq(
          FEATURED_SLUGS.map((slug) => CASE_TITLES[locale][slug]),
        );
      });
      if (isDesktop) {
        cy.get('#projects li').then(($cards) => {
          const [first, second, third] = $cards.toArray().map((li) => li.getBoundingClientRect().width);
          expect(first).to.be.greaterThan(third * 1.5);
          expect(second).to.be.greaterThan(third * 1.5);
        });
      }
    });

    it(`CP-22 /${locale}: "Other projects" lista los casos que no son destacados y la suite de QA`, () => {
      cy.visit(`/${locale}`);
      cy.get('#other li h3').then(($titles) => {
        expect($titles.toArray().map((h) => h.textContent)).to.deep.eq([
          ...OTHER_SLUGS.map((slug) => CASE_TITLES[locale][slug]),
          QA_ROW_TITLE[locale],
        ]);
      });
      cy.get(`#other li a[href^="/${locale}/projects/"]`).then(($links) => {
        expect($links.toArray().map((a) => a.getAttribute('href'))).to.deep.eq(
          OTHER_SLUGS.map((slug) => `/${locale}/projects/${slug}`),
        );
      });
      cy.get('#other li').last().find('a').first().should('have.attr', 'href', `/${locale}/qa`);
    });

    it(`CP-24 /${locale}: el stack muestra los 5 grupos, cada tecnología con su icono`, () => {
      cy.visit(`/${locale}`);
      cy.get('#stack h3').then(($groups) => {
        expect($groups.toArray().map((h) => h.textContent)).to.deep.eq(STACK_GROUPS[locale]);
      });
      cy.get('#stack ul').should('have.length', 5);
      cy.get('#stack li').each(($li) => {
        expect($li.find('i, svg'), `icono de ${$li.text()}`).to.have.length.of.at.least(1);
      });
    });
  });

  const cards = [
    ['CP-03', 'las 4 tarjetas destacadas', '#projects', FEATURED_SLUGS],
    ['CP-23', 'los 4 casos de "Other projects"', '#other', OTHER_SLUGS],
  ] as const;

  cards.forEach(([id, name, section, slugs]) => {
    LOCALES.forEach((locale) => {
      it(`${id} /${locale}: ${name} navegan a su caso`, () => {
        slugs.forEach((slug) => {
          cy.visit(`/${locale}`);
          cy.get(section).find(`a[href="/${locale}/projects/${slug}"]`).click();
          cy.location('pathname').should('eq', `/${locale}/projects/${slug}`);
          cy.get('h1').should('have.text', CASE_TITLES[locale][slug]).and('be.visible');
        });
      });
    });
  });

  it('CP-25 la intro aparece en la primera visita, termina sola y no se repite en la sesión', () => {
    cy.visit('/en', { onBeforeLoad: (win) => win.sessionStorage.removeItem('fc-intro') });
    cy.get('html').should('have.attr', 'data-intro', 'play');
    cy.get('html').should('have.attr', 'data-intro', 'done');
    cy.get('h1').should('be.visible');
    // La marca la escribe el sitio (arriba se quitó). Se lee antes de recargar, porque al recargar
    // el soporte la vuelve a poner.
    cy.window().its('sessionStorage').invoke('getItem', 'fc-intro').should('eq', '1');

    cy.reload();
    cy.get('html').should('have.attr', 'data-intro', 'skip');
  });
});
