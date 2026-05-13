# language: en
@US-001
Feature: User authentication on OrangeHRM
  As a system user (employee or administrator)
  I want to enter my username and password
  So that I can access the human resources management system

  @smoke @regression @TC-001
  Scenario: Successful login with valid credentials redirects to dashboard
    Given I am on the OrangeHRM login page
    When I log in with username "Admin" and password "admin123"
    Then I should be on the dashboard

  @regression @TC-002
  Scenario: Login with invalid credentials shows a clear error
    Given I am on the OrangeHRM login page
    When I log in with username "Admin" and password "wrongpassword"
    Then I should see the login error "Invalid credentials"
    And I should still be on the login page

  @regression @TC-003
  Scenario: Empty credentials keep the user on the login page
    Given I am on the OrangeHRM login page
    When I submit the login form without credentials
    Then I should be on the login page

  @regression @TC-006
  Scenario: Missing password keeps the user on the login page
    Given I am on the OrangeHRM login page
    When I submit the login form with only username filled
    Then I should be on the login page

  @regression @TC-007
  Scenario: Missing username keeps the user on the login page
    Given I am on the OrangeHRM login page
    When I submit the login form with only password filled
    Then I should be on the login page

  @regression @TC-004
  Scenario: Password input is masked
    Given I am on the OrangeHRM login page
    Then the password field should be masked

  @smoke @regression @TC-005
  Scenario: Unauthenticated access to dashboard is redirected to login
    Given I have no active session
    When I open the dashboard URL directly
    Then I should be on the login page
