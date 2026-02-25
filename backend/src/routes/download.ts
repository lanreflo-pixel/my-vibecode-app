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

export { downloadRouter };
