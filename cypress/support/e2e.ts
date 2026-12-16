// Decisión de entorno: las corridas de QA no deben contar como visitas en Vercel Analytics.
beforeEach(() => {
  cy.intercept('**/_vercel/insights/**', { statusCode: 204, body: '' });
});

// La intro "FC" tapa el inicio hasta 4,5 s en la primera visita de cada sesión. Se marca como vista
// para que las pruebas no dependan de su duración; CP-25 la prueba quitando esta marca.
Cypress.on('window:before:load', (win) => {
  win.sessionStorage.setItem('fc-intro', '1');
});
