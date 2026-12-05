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
  });

  it("Registration", () => {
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
});
