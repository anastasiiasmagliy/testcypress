import ExpensesPage from "../Pages/Expenses.js";
import GaragePage from "../Pages/Garage.js";

const garageNewPage = new GaragePage();
const expensesNewPage = new ExpensesPage();

describe("lesson_21", () => {
  beforeEach(() => {
    cy.env(["basicAuth"]).then((env) => {
      cy.visit("/", {
        auth: {
          username: env.basicAuth.login,
          password: env.basicAuth.password,
        },
      });
    });
    cy.env(["userRegaData"]).then((env) => {
      cy.login(env.userRegaData.email, env.userRegaData.password);
    });
  });

  it.skip("Registration", () => {
    cy.get(".hero-descriptor_btn.btn.btn-primary")
      .contains("Sign up")
      .should("be.visible")
      .click();
    cy.get(".modal-content")
      .contains(".modal-title", "Registration")
      .should("be.visible");
    cy.env(["userRegaData"]).then((env) => {
      cy.get("#signupName").type(env.userRegaData.name);
      cy.get("#signupLastName").type(env.userRegaData.lastName);
      cy.get("#signupEmail").type(env.userRegaData.email);
      cy.get("#signupPassword").type(env.userRegaData.password);
      cy.get("#signupRepeatPassword").type(env.userRegaData.password);
    });
    cy.get(".btn.btn-primary")
      .contains("Register")
      .should("be.enabled")
      .should("be.visible")
      .click();
    cy.location("pathname").should("eq", "/panel/garage");
  });

  it("Add new Car and Fuel Expenses", () => {
    const mileage = "100";

    garageNewPage.addCar(mileage);
    cy.get("@selectedBrand").then((brand) => {
      cy.get("@selectedModel").then((model) => {
        const nameVehicle = `${brand} ${model}`;
        cy.get(".car_name.h2")
          .first()
          .should("be.visible")
          .should("contain.text", nameVehicle);
        const numberOfLiters = "1";
        const totalCost = "1";
        expensesNewPage.addFuel(
          nameVehicle,
          mileage,
          numberOfLiters,
          totalCost,
        );
        cy.get(".panel-page_heading.d-flex.flex-column.flex-lg-row")
          .contains("Fuel expenses")
          .should("be.visible");

        cy.get("#carSelectDropdown")
          .should("be.visible")
          .should("contain.text", nameVehicle);

        cy.get("@selectedDate").then((date) => {
          cy.get("@newMileage").then((newMileage) => {
            cy.get(".table.expenses_table")
              .should("be.visible")
              .should("contain.text", date)
              .and("contain.text", newMileage)
              .and("contain.text", numberOfLiters)
              .and("contain.text", totalCost);
          });
        });
      });
    });
  });
});
