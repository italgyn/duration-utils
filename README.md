# duration-utils

A small TypeScript library for parsing and formatting durations like `1h 30m`. No runtime dependencies.

## Installation

Install directly from GitHub:

```bash
npm install github:YOUR_USERNAME/duration-utils
```

## Usage

```ts
import { formatDuration, parseDuration } from "duration-utils";

parseDuration("1h 30m"); // 5400000
formatDuration(5400000); // "1h 30m"
```

Supported units: `d`, `h`, `m`, `s` and `ms`. Invalid input throws an error.

## Development

```bash
npm install
npm test
```

## License

[MIT](LICENSE)
