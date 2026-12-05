describe("lesson_20", () => {
  const invalidData = ["тест", "12345", "@#$%"];
  const lengthCheck = ["a", "Follow your own heart"];
  const wrongEmails = [
    "testgmail.com",
    "test@",
    "@gmail.com",
    "test@@gmail.com",
    "test @gmail.com",
    "test@gmail..com",
  ];
  const invalidPasswords = [
    "Test123",
    "Test123456789012",
    "test1234",
    "TEST1234",
    "Testtest",
    "12345678",
    "testtest",
    "TESTTEST",
    "!@#$%^&*",
  ];

  const email = `qa${Date.now()}@example.com`;
  const password = "Test12345678901";

  const borderCheck = (selector) => {
    cy.get(selector)
      .should("be.visible")
      .and("have.css", "border-color", "rgb(220, 53, 69)")
      .and("have.class", "is-invalid")
      .and("have.class", "ng-touched");
  };

  beforeEach(() => {
    cy.visit("https://qauto.forstudy.space/", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });
  });

  describe("Registration", () => {
    beforeEach(() => {
      cy.get(".hero-descriptor_btn.btn.btn-primary")
        .contains("Sign up")
        .should("be.visible")
        .click();
      cy.get(".modal-content")
        .contains(".modal-title", "Registration")
        .should("be.visible");
    });

    describe("Check Rega button", () => {
      it("Check Rega button", () => {
        cy.contains("button", "Register")
          .should("be.visible")
          .and("be.disabled");
      });
    });

    describe("Register with valid Data", () => {
      it("Check Registration", () => {
        cy.get("#signupName").should("be.visible").type("Name");
        cy.get("#signupLastName").should("be.visible").type("Name");
        cy.get("#signupEmail").should("be.visible").type(email);
        cy.get("#signupPassword")
          .should("be.visible")
          .type(password, { sensitive: true });
        cy.get("#signupRepeatPassword")
          .should("be.visible")
          .type(password, { sensitive: true });
        cy.get(".btn.btn-primary")
          .contains("Register")
          .should("be.visible")
          .should("be.enabled")
          .click();
        cy.url().should("include", "https://qauto.forstudy.space/panel/garage");
      });
    });

    describe("Name field", () => {
      it("Check empty name", () => {
        cy.get("#signupName").focus().blur();
        borderCheck("#signupName");
        cy.get(".invalid-feedback")
          .contains("Name is required")
          .should("be.visible");
      });
      invalidData.forEach((wrongData) => {
        it(`Check name with ${wrongData}`, () => {
          cy.get("#signupName").should("be.visible").type(wrongData).blur();
          borderCheck("#signupName");
          cy.get(".invalid-feedback")
            .contains("Name is invalid")
            .should("be.visible");
        });
      });

      lengthCheck.forEach((wrongLength) => {
        it(`Check name with ${wrongLength}`, () => {
          cy.get("#signupName").should("be.visible").type(wrongLength).blur();
          borderCheck("#signupName");
          cy.get(".invalid-feedback")
            .contains("Name has to be from 2 to 20 characters long")
            .should("be.visible");
        });
      });
    });

    describe("Last Name field", () => {
      it("Check empty Last name", () => {
        cy.get("#signupLastName").focus().blur();
        borderCheck("#signupLastName");
        cy.get(".invalid-feedback")
          .contains("Last name is required")
          .should("be.visible");
      });

      invalidData.forEach((wrongData) => {
        it(`Check Last name with ${wrongData}`, () => {
          cy.get("#signupLastName").should("be.visible").type(wrongData).blur();
          borderCheck("#signupLastName");
          cy.get(".invalid-feedback")
            .contains("Last name is invalid")
            .should("be.visible");
        });
      });

      lengthCheck.forEach((wrongLength) => {
        it(`Check Last name with ${wrongLength}`, () => {
          cy.get("#signupLastName")
            .should("be.visible")
            .type(wrongLength)
            .blur();
          borderCheck("#signupLastName");
          cy.get(".invalid-feedback")
            .contains("Last name has to be from 2 to 20 characters long")
            .should("be.visible");
        });
      });
    });

    describe("Email field", () => {
      it("Check empty Email field", () => {
        cy.get("#signupEmail").focus().blur();
        borderCheck("#signupEmail");
        cy.get(".invalid-feedback")
          .contains("Email required")
          .should("be.visible");
      });

      wrongEmails.forEach((wrongEmail) => {
        it(`Check ${wrongEmail}`, () => {
          cy.get("#signupEmail").should("be.visible").type(wrongEmail).blur();
          borderCheck("#signupEmail");
          cy.get(".invalid-feedback")
            .contains("Email is incorrect")
            .should("be.visible");
        });
      });
    });

    describe("Password field", () => {
      it("Check empty Password field", () => {
        cy.get("#signupPassword").focus().blur();
        borderCheck("#signupPassword");
        cy.get(".invalid-feedback")
          .contains("Password required")
          .should("be.visible");
      });

      invalidPasswords.forEach((invalidPassword) => {
        it(`Check ${invalidPassword}`, () => {
          cy.get("#signupPassword")
            .should("be.visible")
            .type(invalidPassword)
            .blur();
          borderCheck("#signupPassword");
          cy.get(".invalid-feedback")
            .contains(
              "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
            )
            .should("be.visible");
        });
      });
    });

    describe("Re-enter password field", () => {
      it("Check empty Re-enter password field", () => {
        cy.get("#signupRepeatPassword").focus().blur();
        borderCheck("#signupRepeatPassword");
        cy.get(".invalid-feedback")
          .contains("Re-enter password required")
          .should("be.visible");
      });

      it("Check if passwords don't match", () => {
        cy.get("#signupPassword")
          .should("be.visible")
          .type(password, { sensitive: true })
          .blur();
        cy.get("#signupRepeatPassword")
          .should("be.visible")
          .type(password.slice(0, -1), { sensitive: true })
          .blur();
        borderCheck("#signupRepeatPassword");
        cy.get(".invalid-feedback")
          .contains("Passwords do not match")
          .should("be.visible");
      });

      invalidPasswords.forEach((invalidPassword) => {
        it(`Check ${invalidPassword}`, () => {
          cy.get("#signupRepeatPassword")
            .should("be.visible")
            .type(invalidPassword)
            .blur();
          borderCheck("#signupRepeatPassword");
          cy.get(".invalid-feedback")
            .contains(
              "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
            )
            .should("be.visible");
        });
      });
    });
  });

  describe("Authorization", () => {
    it("Check Log in and Log out", () => {
      cy.login(email, password);
      cy.logout();
    });
  });
});
