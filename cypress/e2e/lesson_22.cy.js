import ExpensesPage from "../Pages/Expenses.js";
import GaragePage from "../Pages/Garage.js";

const garageNewPage = new GaragePage();
const expensesNewPage = new ExpensesPage();

describe("lesson_22", () => {
  const expenseDate = "2026-12-13";
  const expenseDateUI = "13.12.2026";
  const expenseMileage = 200;
  const numberOfLiters = 20;
  const totalCost = 50;
  let createdCarId;
  let selectedBrand;
  let selectedModel;
  const mileage = "100";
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
    cy.deleteAllCars();

    cy.intercept("POST", "/api/cars").as("createCar");

    garageNewPage.addCar(mileage);
    cy.get("@selectedBrand").then((brand) => {
      selectedBrand = brand;

      cy.get("@selectedModel").then((model) => {
        selectedModel = model;

        const nameVehicle = `${brand} ${model}`;
        cy.get(".car_name.h2")
          .first()
          .should("be.visible")
          .should("contain.text", nameVehicle);
      });
    });

    cy.wait("@createCar").then((interception) => {
      console.log(interception.response.body);
      cy.log(JSON.stringify(interception.response.body));
      expect(interception.response.statusCode).to.equal(201);

      createdCarId = interception.response.body.data.id;
      expect(createdCarId).to.be.a("number");

      cy.log(createdCarId);
    });
  });

  it("Verify created car via API", () => {
    cy.request("GET", "/api/cars").then((response) => {
      expect(response.status).to.equal(200);
      cy.log(JSON.stringify(response.body));
      const foundCar = response.body.data.find(
        (myCar) => myCar.id === createdCarId,
      );

      expect(foundCar).to.exist;
      expect(foundCar.id).to.equal(createdCarId);
      expect(foundCar.brand).to.be.a("string").to.equal(selectedBrand);
      expect(foundCar.model).to.be.a("string").to.equal(selectedModel);
      expect(foundCar.mileage).to.be.a("number").to.equal(Number(mileage));
      cy.log(JSON.stringify(foundCar));
    });
  });

  it("Create expense via API", () => {
    cy.createExpense(
      createdCarId,
      expenseDate,
      expenseMileage,
      numberOfLiters,
      totalCost,
    ).then((response) => {
      const expense = response.body.data;
      expect(expense.id).to.exist;
      expect(expense.id).to.be.a("number");
      expect(expense.carId).to.equal(createdCarId);
      expect(expense.reportedAt).to.equal("2026-12-13");
      expect(expense.mileage).to.equal(200);
      expect(expense.liters).to.equal(20);
      expect(expense.totalCost).to.equal(50);
    });
  });

  it("Verify created expense via UI", () => {
    const nameVehicle = `${selectedBrand} ${selectedModel}`;
    cy.get(".btn.btn-white.btn-sidebar.sidebar_btn")
      .should("be.visible")
      .contains("Fuel expenses")
      .click();
    cy.location("pathname").should("eq", "/panel/expenses");
    cy.get(".panel-page_heading.d-flex.flex-column.flex-lg-row")
      .contains("Fuel expenses")
      .should("be.visible");

    cy.get("#carSelectDropdown")
      .should("be.visible")
      .should("contain.text", nameVehicle);

    cy.get(".table.expenses_table")
      .should("be.visible")
      .should("contain.text", expenseDateUI)
      .and("contain.text", expenseMileage)
      .and("contain.text", numberOfLiters)
      .and("contain.text", totalCost);
  });
});
