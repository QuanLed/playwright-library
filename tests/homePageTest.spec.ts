import * as path from "path";
import * as fs from "fs";
import { chromium } from "playwright";
import * as assert from "assert";

(async () => {
  // khoi tao page
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // doc data trong file Json
  const dirName = path.dirname(__filename);
  const baseName = path.basename(__filename, ".spec.js");
  const jsonPath = path.join(dirName, `${baseName}.json`);
  const absolutePath = path.resolve(jsonPath);
  console.log("File path:", absolutePath);
  const fileContent = fs.readFileSync(absolutePath, "utf-8");
  const data = JSON.parse(fileContent);

  const env = process.env.ENV || "dev";
  console.log("Env =", env);

  await page.goto(data[`${env}`]["baseURL"]);

  // verify title
  const title = await page.title();
  assert.equal(title, data[`${env}`]["titlePage"], "Title khong chinh xac");
  console.log("Da verify title");

  // verify heading
  const heading = await page.locator(".site-title").textContent();
  assert.equal(heading, data[`${env}`]["heading"], "Heading khong chinh xac");
  console.log("Da verify heading");

  // verify product quantity
  const productQuantity = await page.locator("#main ul.products li").count();
  assert.equal(
    productQuantity,
    data[`${env}`]["numberOfProduct"],
    "So luong product khong chinh xac"
  );
  console.log("Da verify product quantity");

  await browser.close();
})();
