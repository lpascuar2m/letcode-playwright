import { test, expect } from "@playwright/test";

test.describe("Sample smoke tests", () => {
  test("loads the LetCode test homepage", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/LetCode/i);
  });

  test("navigates to the Simple Table page", async ({ page }) => {
    await page.goto("/");

    const simpleTableLink = page.getByRole("link", { name: /simple table/i });
    await simpleTableLink.click();

    await expect(page).toHaveURL(/simpletable/i);
  });
});
