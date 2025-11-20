Feature: Demo Feature

  Scenario Outline: Run first Feature
    Given Google page is opened
    When search with <searchItem>
    Then url should match <expectedout>

    Examples:
    TestID|searchItem|expectedout|
      | TC01 | WDIO | https://webdriver.io/ |
