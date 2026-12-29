import { test, expect } from "@playwright/test";

test("Contact enquiry validation works without fake success", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Have a complex challenge?"
  );

  await page.getByRole("button", { name: "Prepare Project Enquiry" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Please correct the highlighted fields."
  );
});
