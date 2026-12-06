class GaragePage {
  selectBrand() {
    cy.get("#addCarBrand").should("be.visible").select(0);
    cy.get("#addCarBrand")
      .find("option:selected")
      .invoke("text")
      .as("selectedBrand", { type: "static" });
  }

  selectModel() {
    cy.get("#addCarModel").should("be.visible").select(0);
    cy.get("#addCarModel")
      .find("option:selected")
      .invoke("text")
      .as("selectedModel", { type: "static" });
  }

  addCar(mileage) {
    cy.get(".btn.btn-primary").should("be.visible");
    cy.get(".btn.btn-primary").contains("Add car").click();
    cy.get(".modal-content").should("be.visible");
    this.selectBrand();
    this.selectModel();
    cy.get("#addCarMileage").should("be.visible").type(mileage);
    cy.get(".btn.btn-primary")
      .should("be.visible")
      .should("be.enabled")
      .contains("button", /^Add$/)
      .click();
  }
}

export default GaragePage;
