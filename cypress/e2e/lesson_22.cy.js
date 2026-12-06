import ExpensesPage from "../Pages/Expenses.js";
import GaragePage from "../Pages/Garage.js";

const garageNewPage = new GaragePage();
const expensesNewPage = new ExpensesPage();

describe("lesson_22", () => {
  let createdCarId;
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

  it("Create car and intercept response", () => {
    cy.intercept("POST", "/api/cars").as("createCar");
    const mileage = "100";

    garageNewPage.addCar(mileage);
    cy.get("@selectedBrand").then((brand) => {
      cy.get("@selectedModel").then((model) => {
        const nameVehicle = `${brand} ${model}`;
        cy.get(".car_name.h2")
          .first()
          .should("be.visible")
          .should("contain.text", nameVehicle);
      });
    });

    cy.wait("@createCar").then((interception) => {
      expect(interception.response.statusCode).to.equal(201);
      cy.log(JSON.stringify(interception.response.body));

      createdCarId = interception.response.body.data.id;
      expect(createdCarId).to.be.a("number");
      cy.log(createdCarId);
    });
  });
});
