import { defineConfig, OxfmtConfig } from "oxfmt";

export function extendsOxfmtConfig(config: OxfmtConfig) {
  return defineConfig({
    arrowParens: "always",
    bracketSpacing: true,
    printWidth: 80,
    objectWrap: "preserve",
    semi: true,
    bracketSameLine: true,
    singleAttributePerLine: true,
    singleQuote: true,
    trailingComma: "all",
    experimentalSortPackageJson: { sortScripts: true },
    ...config,
  });
}
