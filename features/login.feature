Feature: Login functionality
     Scenario: valid Login with correct credentials
      
        Given I launch the application
        When I enter valid username and password
        And I click on the login button
        Then I should be redirected to the home page 