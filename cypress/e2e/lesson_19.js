describe("lesson_19", () => {
    beforeEach(() => {
    cy.visit("https://qauto.forstudy.space/" {
    auth: {
    username: "guest",
    password: "welcome2qauto"
  }});

  });

  it("check logo", () => {

cy.get(".header_logo")
  .should("be.visible")
  .click();

cy.url().should("eq", "https://qauto.forstudy.space/");

});
});
