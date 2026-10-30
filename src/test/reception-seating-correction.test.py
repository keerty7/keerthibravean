import unittest
from playwright.sync_api import sync_playwright


class ReceptionSeatingCorrectionTest(unittest.TestCase):
    def test_gavin_group_is_at_table_17(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1280, "height": 1800})
            page.goto("http://localhost:8080/reception-seating/a84b79e1d02f4c83b70536f9eac821d6")
            for name in ["Gavin Murugan", "Reshaba Pushparajah", "Thushan Sivasothy",
                         "Navneetha Naveendra", "Joshua Arulpragasam", "Zain Mirza",
                         "Abilash Sivathasan", "Thabina Mohan", "Sam Pararajasingam",
                         "Simon Pararajasingam"]:
                 page.get_by_label("Your name", exact=True).fill(name)
                 with page.expect_response(lambda response: "/functions/v1/reception-seating" in response.url and response.request.method == "POST") as lookup:
                     page.get_by_role("button", name="Find my table").click()
                 self.assertEqual([match["table_number"] for match in lookup.value.json()["matches"]], [17], name)
                 result = page.get_by_text("Table 17", exact=True)
                 result.wait_for()
            # First names and partial names also resolve to the same table.
            for name in ["Gavin", "Reshaba", "Thushan"]:
                page.get_by_label("Your name", exact=True).fill(name)
                with page.expect_response(lambda response: "/functions/v1/reception-seating" in response.url and response.request.method == "POST") as lookup:
                    page.get_by_role("button", name="Find my table").click()
                self.assertEqual([match["table_number"] for match in lookup.value.json()["matches"]], [17], name)
                page.get_by_text("Table 17", exact=True).wait_for()
            browser.close()


if __name__ == "__main__":
    unittest.main()