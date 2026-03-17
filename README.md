# vite-plus-repro

Steps to reproduce:

- `pnpm install`
- `pnpm run lint`

## Output

```
  × eslint-plugin-import(no-commonjs): Expected export instead of exports
   ╭─[tests/fixtures/should-ignore-this.cjs:1:1]
 1 │ module.exports = {
   · ──────────────
 2 │   name: "should-ignore-this",
   ╰────
  help: Do not use CommonJS `require` calls and `module.exports` or `exports.*`
```
