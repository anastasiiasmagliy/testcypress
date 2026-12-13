class ExpensesPage {
  selectDate() {
    const today = new Date();
    const todayFormatted = `${today.getDate()}.${today.getMonth() + 1}.${today.getFullYear()}`;

    cy.get("#addExpenseDate")
      .should("be.visible")
      .should("have.value", todayFormatted);
    cy.get("#addExpenseDate")
      .invoke("val")
      .as("selectedDate", { type: "static" });
  }

  addMileage(mileage) {
    const newMileage = Number(mileage) + 100;

    cy.get("#addExpenseMileage")
      .should("be.visible")
      .should("have.value", String(mileage))
      .clear()
      .type(String(newMileage));
    cy.get("#addExpenseMileage")
      .invoke("val")
      .as("newMileage", { type: "static" });
  }

  addFuel(nameVehicle, mileage, numberOfLiters, totalCost) {
    cy.get(".update-mileage-form_input")
      .first()
      .should("be.visible")
      .should("have.value", String(mileage));

    cy.get(".car_add-expense.btn.btn-success")
      .first()
      .should("be.visible")
      .click();
    cy.get(".modal-content").should("be.visible");
    cy.get("#addExpenseCar")
      .should("be.visible")
      .should("contain.text", nameVehicle);
    this.selectDate();
    this.addMileage(mileage);
    cy.get("#addExpenseLiters").should("be.visible").type(numberOfLiters);
    cy.get("#addExpenseTotalCost").should("be.visible").type(totalCost);
    cy.get(".btn.btn-primary")
      .should("be.visible")
      .should("be.enabled")
      .contains("button", /^Add$/)
      .click();

    /*
cy.get (".panel-page_heading.d-flex.flex-column.flex-lg-row").contains ("Fuel expenses").should ("be.visible");
cy.get ("#carSelectDropdown").should ("be.visible").should ("contain.text", GaragePage.nameVenicle);
cy.get (".table.expenses_table").should ("be.visible").should("contain.text", date)
.and("contain.text", newMileage)
.and("contain.text", numberOfLiters)
.and("contain.text", totalCost);*/
  }
}

export default ExpensesPage;

/* кинути помилку, якщо number of liters < mileage*/
