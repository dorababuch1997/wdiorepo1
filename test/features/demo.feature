Feature: Search Functionality Test

  @demo
  Scenario Outline: Run first Feature - Search Google
    Given Google page is opened
    When search with "<searchItem>"
    Then url should match "<expectedout>"

    Examples:
      | TestID | searchItem | expectedout           |
      | TC01   | WDIO       | https://webdriver.io/ |

  @demo1
  Scenario Outline: Run first Feature - Search Google
    Given Google page is opened
    When search with "<searchItem>"
    Then url should match "<expectedout>"

    Examples:
      | TestID | searchItem | expectedout           |
      | TC01   | playwright | https://webdriver.io/ |
