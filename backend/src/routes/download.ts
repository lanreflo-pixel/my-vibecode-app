import { Hono } from "hono";
import { readFileSync } from "fs";
import { join } from "path";

const downloadRouter = new Hono();

downloadRouter.get("/html-export", (c) => {
  const filePath = join(process.cwd(), "public", "pangea-export.html");
  const fileContent = readFileSync(filePath, "utf-8");
  c.header("Content-Type", "text/html; charset=utf-8");
  c.header("Content-Disposition", 'attachment; filename="pangea-global-website.html"');
  return c.body(fileContent);
});

downloadRouter.get("/zip", (c) => {
  const filePath = join(process.cwd(), "public", "pangea-global-website.zip");
  const fileContent = readFileSync(filePath);
  c.header("Content-Type", "application/zip");
  c.header("Content-Disposition", 'attachment; filename="pangea-global-website.zip"');
  return c.body(fileContent);
});

export { downloadRouter };
