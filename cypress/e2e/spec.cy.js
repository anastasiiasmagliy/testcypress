describe("Smoke testing", () => {
  it("Should open the homepage", () => {
    cy.visit("https://github.com/anastasiiasmagliy/");
    //cy.contains("Kitchen Sink").should("be.visible");
  });
});