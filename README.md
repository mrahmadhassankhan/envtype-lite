# envguard-lite

Validate and type process.env in one call. Shows every problem at once. Zero dependencies.

Zero dependencies. ESM, with TypeScript types. Node 18+.

```sh
npm install envguard-lite
```

## Usage

```js
import env from "envguard-lite";

const config = env({
  PORT: { type: "int", default: 3000 },
  OPENAI_API_KEY: { type: "string", description: "from platform.openai.com" },
  DEBUG: "boolean",
  ORIGINS: "list",
  NODE_ENV: { type: "string", choices: ["development", "production"], default: "development" },
});
// config.PORT is a number, config.DEBUG a boolean, config.ORIGINS a string[]
```

Types: `string number int boolean url json list`. Options: `default optional choices min max description`.
If anything is wrong it throws once, listing all problems.

## License

MIT, by Ahmad Hassan Khan (Hassan AI Labs).
