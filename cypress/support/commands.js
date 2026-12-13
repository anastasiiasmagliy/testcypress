// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add("login", (email, password) => {
  cy.get(".btn.btn-outline-white.header_signin")
    .contains("Sign In")
    .should("be.visible")
    .click();

  cy.get(".modal-content")
    .contains(".modal-title", "Log in")
    .should("be.visible");

  cy.get("#signinEmail").should("be.visible").type(email);
  cy.get("#signinPassword")
    .should("be.visible")
    .type(password, { sensitive: true });
  cy.get(".btn.btn-primary")
    .should("be.visible")
    .should("be.enabled")
    .contains("Login")
    .click();
  cy.url().should("include", "https://qauto.forstudy.space/panel/garage");
  cy.get(".btn.btn-link.text-danger.btn-sidebar.sidebar_btn")
    .contains("Log out")
    .should("be.visible");
});

Cypress.Commands.overwrite("type", (originalFn, element, text, options) => {
  if (options && options.sensitive) {
    options.log = false;

    Cypress.log({
      $el: element,
      name: "type",
      message: "*".repeat(text.length),
    });
  }

  return originalFn(element, text, options);
});

Cypress.Commands.add("logout", () => {
  cy.get(".btn.btn-link.text-danger.btn-sidebar.sidebar_btn")
    .contains("Log out")
    .should("be.visible")
    .click();
  cy.url().should("eq", "https://qauto.forstudy.space/");
});

Cypress.Commands.add("deleteAllCars", () => {
  cy.request("GET", "/api/cars").then((response) => {
    expect(response.status).to.equal(200);
    const cars = response.body.data;
    cars.forEach((car) => {
      cy.request("DELETE", `/api/cars/${car.id}`).then((response) => {
        expect(response.status).to.equal(200);
      });
    });
    cy.request("GET", "/api/cars").then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body.data).to.have.length(0);
    });
  });
});

Cypress.Commands.add(
  "createExpense",
  (carId, reportedAt, mileage, liters, totalCost) => {
   return cy.request("POST", "/api/expenses", {
      carId: carId,
      reportedAt: reportedAt,
      mileage: mileage,
      liters: liters,
      totalCost: totalCost,
      forceMileage: false
    }).then((response) => {
      expect(response.status).to.equal(200);
      return response;
    });
  },
);
