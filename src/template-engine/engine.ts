import Handlebars from "handlebars";
import fs from "fs-extra";
import path from "node:path";

// Register custom helpers
Handlebars.registerHelper("if_eq", function (this: unknown, a, b, options) {
  return a === b ? options.fn(this) : options.inverse(this);
});

Handlebars.registerHelper("or", function (...args) {
  // Remove the options object from the end of the arguments array
  const options = args.pop();
  return args.some(Boolean);
});

Handlebars.registerHelper(
  "if_includes",
  function (this: unknown, arr: string[] | undefined, value: string, options) {
    return arr?.includes(value) ? options.fn(this) : options.inverse(this);
  }
);

Handlebars.registerHelper("to_pascal", (str: string) => {
  return str
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
    .replace(/^(.)/, (c) => c.toUpperCase());
});

Handlebars.registerHelper("to_snake", (str: string) => {
  return str
    .replace(/([A-Z])/g, "_$1")
    .replace(/[-\s]+/g, "_")
    .toLowerCase()
    .replace(/^_/, "");
});

Handlebars.registerHelper("to_kebab", (str: string) => {
  return str
    .replace(/([A-Z])/g, "-$1")
    .replace(/[_\s]+/g, "-")
    .toLowerCase()
    .replace(/^-/, "");
});

Handlebars.registerHelper("to_camel", (str: string) => {
  return str
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
    .replace(/^(.)/, (c) => c.toLowerCase());
});

Handlebars.registerHelper("upper", (str: string) => {
  return str.toUpperCase();
});

Handlebars.registerHelper("json", (obj: unknown) => {
  return new Handlebars.SafeString(JSON.stringify(obj, null, 2));
});

export async function renderTemplate(
  templatePath: string,
  context: object
): Promise<string> {
  const templateContent = await fs.readFile(templatePath, "utf-8");
  const template = Handlebars.compile(templateContent, { noEscape: true });
  return template(context);
}

export function getTemplatesDir(): string {
  // In development, templates are at project root
  // In production (npm package), they're in the package directory
  const devPath = path.resolve(
    new URL(".", import.meta.url).pathname,
    "../../templates"
  );
  const prodPath = path.resolve(
    new URL(".", import.meta.url).pathname,
    "../../../templates"
  );
  if (fs.existsSync(devPath)) return devPath;
  return prodPath;
}
