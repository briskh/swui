import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const portalDir = dirname(fileURLToPath(import.meta.url));
const catalogIndex = JSON.parse(readFileSync(join(portalDir, ".generated/catalog-index.json"), "utf8"));

const DOCUMENTED_EXCEPTIONS = new Set([
  "toastPolicy",
  "ThemeProvider",
  "useTheme",
  "Theme",
  "ChartTooltipContent",
  "ChartLegendContent"
]);

async function expectNoWcagAaViolations(page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
}

function attachErrorCollectors(page) {
  const pageErrors = [];
  const consoleErrors = [];
  page.on("pageerror", (error) => {
    pageErrors.push(String(error?.message ?? error));
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  return { pageErrors, consoleErrors };
}

async function runInteraction(page, demo, slug) {
  const section = page.getByLabel(`${demo.name} demo`);

  switch (slug) {
    case "dialog": {
      await section.getByRole("button", { name: "Open dialog" }).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      break;
    }
    case "passkeydialog": {
      await section.getByRole("button", { name: "Open passkey dialog" }).click();
      await expect(page.getByRole("dialog", { name: "Passkey verification required" })).toBeVisible();
      await page.keyboard.press("Escape");
      break;
    }
    case "alertdialog": {
      await section.getByRole("button", { name: "Delete" }).click();
      await expect(page.getByRole("alertdialog")).toBeVisible();
      await page.getByRole("button", { name: "Cancel" }).click();
      break;
    }
    case "sheet": {
      await section.getByRole("button", { name: "Open sheet" }).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      break;
    }
    case "dropdownmenu": {
      await section.getByRole("button", { name: "Menu" }).click();
      await expect(page.getByRole("menuitem", { name: "Profile" })).toBeVisible();
      await page.keyboard.press("Escape");
      break;
    }
    case "contextmenu": {
      await section.getByText("Right click here").click({ button: "right" });
      await expect(page.getByRole("menuitem", { name: "Copy" })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("menuitem", { name: "Copy" })).toHaveCount(0);
      break;
    }
    case "popover": {
      await section.getByRole("button", { name: "Open popover" }).click();
      await expect(page.getByText("Popover content")).toBeVisible();
      await page.keyboard.press("Escape");
      break;
    }
    case "tooltip": {
      await section.getByRole("button", { name: "Hover me" }).hover();
      await expect(page.getByRole("tooltip")).toBeVisible();
      await section.getByRole("button", { name: "Hover me" }).blur();
      await page.keyboard.press("Escape");
      break;
    }
    case "hovercard": {
      await section.getByRole("button", { name: "@swqt/ui" }).hover();
      await expect(page.getByText("Design system package overview.")).toBeVisible();
      await page.keyboard.press("Escape");
      break;
    }
    case "select": {
      await section.getByRole("combobox", { name: "Status" }).click();
      await page.getByRole("option", { name: "Loading" }).click();
      await expect(section.getByRole("combobox", { name: "Status" })).toContainText("Loading");
      break;
    }
    case "combobox": {
      await section.getByRole("combobox", { name: "Combobox" }).click();
      await page.getByRole("option", { name: "Beta" }).click();
      await expect(section.getByRole("combobox", { name: "Combobox" })).toContainText("Beta");
      break;
    }
    case "command": {
      await section.getByPlaceholder("Search...").fill("Button");
      await expect(section.getByRole("option", { name: "Button" })).toBeVisible();
      break;
    }
    case "popoverselect": {
      const select = section.getByRole("combobox", { name: "Status filter" });
      await select.selectOption("ready");
      await expect(select).toHaveValue("ready");
      break;
    }
    case "accordion": {
      await section.getByRole("button", { name: "What is @swqt/ui?" }).click();
      await expect(section.getByText("Shared React primitives for Skywalker apps.")).toBeVisible();
      break;
    }
    case "collapsible": {
      await section.getByRole("button", { name: "Toggle details" }).click();
      await expect(section.getByText("Extra catalog notes.")).toBeHidden();
      await section.getByRole("button", { name: "Toggle details" }).click();
      await expect(section.getByText("Extra catalog notes.")).toBeVisible();
      break;
    }
    case "tabs": {
      await section.getByRole("tab", { name: "Packages" }).click();
      await expect(section.getByRole("tabpanel")).toBeVisible();
      break;
    }
    case "datepicker": {
      const presets = section.getByRole("group", { name: "Date range presets" });
      await presets.getByText("Last 30 days", { exact: true }).click();
      await expect(presets.getByRole("radio", { name: "Last 30 days" })).toBeChecked();
      break;
    }
    case "serverdatatable": {
      const table = section.getByRole("table");
      const sort = table.getByRole("button", { name: /Sort by Name/ });
      const before = await sort.getAttribute("aria-label");
      await sort.click();
      await expect(sort).not.toHaveAttribute("aria-label", before);
      break;
    }
    case "datatable": {
      await expect(section.getByRole("table")).toBeVisible();
      break;
    }
    case "toaster": {
      await section.getByRole("button", { name: "Show toast" }).click();
      await expect(page.getByText("Toast from portal demo")).toBeVisible();
      break;
    }
    case "notifysuccess": {
      await section.getByRole("button", { name: "notifySuccess" }).click();
      await expect(page.getByText("Saved")).toBeVisible();
      break;
    }
    case "notifyerror": {
      await section.getByRole("button", { name: "notifyError" }).click();
      await expect(page.getByText("Failed")).toBeVisible();
      break;
    }
    case "notifyaction": {
      await section.getByRole("button", { name: "notifyAction" }).click();
      await expect(page.getByText("Retry sync")).toBeVisible();
      break;
    }
    case "notifypersistent": {
      await section.getByRole("button", { name: "notifyPersistent" }).click();
      await expect(page.getByText("Deploy in progress")).toBeVisible();
      break;
    }
    case "themecontrol": {
      await section.getByLabel("选择主题").click();
      await page.getByRole("menuitemradio", { name: "深色" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      await section.getByLabel("选择主题").click();
      await page.getByRole("menuitemradio", { name: "浅色" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      // Restore system preference so later demos match Playwright colorScheme.
      await section.getByLabel("选择主题").click();
      await page.getByRole("menuitemradio", { name: "系统" }).click();
      break;
    }
    default:
      break;
  }
}

for (const group of catalogIndex.groups) {
  test(`catalog walk: ${group.title}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const { pageErrors, consoleErrors } = attachErrorCollectors(page);

    for (const demo of group.exports) {
      pageErrors.length = 0;
      consoleErrors.length = 0;
      const path = `/components/${group.id}/${demo.slug}`;

      await page.goto(path);
      await expect(page.getByRole("heading", { name: demo.name, level: 2 })).toBeVisible();
      const section = page.getByLabel(`${demo.name} demo`);
      await expect(section).toBeVisible();
      await expect(page.getByText("Demo not registered.")).toHaveCount(0);

      if (!DOCUMENTED_EXCEPTIONS.has(demo.name)) {
        await runInteraction(page, demo, demo.slug);
      }

      await expectNoWcagAaViolations(page);

      expect(pageErrors, `${path} pageerrors: ${pageErrors.join(" | ")}`).toEqual([]);
      expect(consoleErrors, `${path} console errors: ${consoleErrors.join(" | ")}`).toEqual([]);
    }
  });
}
