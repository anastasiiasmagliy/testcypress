describe("lesson_19", () => {
  const link = "https://qauto.forstudy.space/";

  beforeEach(() => {
    cy.visit(link, {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });

    it("check if logo works", () => {
      cy.get(".header_logo").should("be.visible").click();
      cy.url().should("eq", link);
    });
  });

  it("check Home", () => {
    cy.get(".container")
      .find(".btn.header-link.-active")
      .contains("Home")
      .should("be.visible")
      .click();
    cy.url().should("eq", link);
    cy.get(".container")
      .find(".btn.header-link.-guest")
      .contains("Guest log in")
      .should("be.visible")
      .click();
    cy.url().should("eq", `${link}panel/garage`);
  });

  it("check About", () => {
    cy.window().its("scrollY").should("eq", 0);
    cy.get(".container")
      .find(".btn.header-link")
      .contains("About")
      .should("be.visible")
      .click();
    cy.url().should("eq", link);
    cy.window().its("scrollY").should("be.gt", 0);
  });

  it("check Contacts", () => {
    cy.window().its("scrollY").should("eq", 0);
    cy.get(".container")
      .find(".btn.header-link")
      .contains("Contacts")
      .should("be.visible")
      .click();
    cy.url().should("eq", link);
    cy.window().its("scrollY").should("be.gt", 0);
  });

  it("check Sign in", () => {
    cy.get(".container")
      .find(".btn.btn-outline-white.header_signin")
      .contains("Sign in")
      .should("be.visible")
      .click();
    cy.get(".modal-content")
      .contains(".modal-title", "Log in")
      .should("be.visible");
  });

  it("check socials", () => {
    const myIcon = ".socials_icon.icon.icon-";
    cy.get("#contactsSection")
      .find(`${myIcon}facebook`)
      .should("be.visible")
      .click();
    cy.url()
      .should("eq", "https://www.facebook.com/Hillel.IT.School")
      .and("target", "_blank");
    cy.get("#contactsSection")
      .find(`${myIcon}telegram`)
      .should("be.visible")
      .click();
    cy.url().should("eq", "https://t.me/ithillel_kyiv").and("target", "_blank");
    cy.get("#contactsSection")
      .find(`${myIcon}youtube`)
      .should("be.visible")
      .click();
    cy.url()
      .should(
        "eq",
        "https://www.youtube.com/user/HillelITSchool?sub_confirmation=1",
      )
      .and("target", "_blank");
    cy.get("#contactsSection")
      .find(`${myIcon}instagram`)
      .should("be.visible")
      .click();
    cy.url()
      .should("eq", "https://www.instagram.com/hillel_itschool/")
      .and("target", "_blank");
    cy.get("#contactsSection")
      .find(`${myIcon}linkedin`)
      .should("be.visible")
      .click();
    cy.url()
      .should("eq", "https://www.linkedin.com/school/ithillel/")
      .and("target", "_blank");
  });

  it("check contacts in footer", () => {
    cy.get(".contacts_link.display-4")
      .constains("ithillel.ua")
      .should("be.visible")
      .click();
    cy.url().should("eq", "https://ithillel.ua/").and("target", "_blank");
    cy.get(".contacts_link.h4")
      .constains("support@ithillel.ua")
      .should("be.visible")
      .and("href", "mailto:support@ithillel.ua");
  });
});
