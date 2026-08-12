# contentful-demo

demo for learning

## Getting started

```bash
npm install
npm run dev
```

The site runs with built-in default header/footer content until Contentful
is configured (see below).

## Making the header/footer content-managed in Contentful

The header and footer are fetched from Contentful at request time, with a
fallback to built-in defaults if Contentful isn't configured or the entries
don't exist yet.

### 1. Create the content types

In your Contentful space, create two content types:

**`header`** (content type ID: `header`)

| Field       | Field ID    | Type                          |
| ----------- | ----------- | ----------------------------- |
| Site Title  | `siteTitle` | Short text                    |
| Nav Links   | `navLinks`  | JSON object (array of `{ "label": string, "href": string }`) |

**`footer`** (content type ID: `footer`)

| Field           | Field ID         | Type                          |
| --------------- | ---------------- | ------------------------------ |
| Copyright Text  | `copyrightText`  | Short text                     |
| Links           | `links`          | JSON object (array of `{ "label": string, "href": string }`) |

Each content type only needs a single published entry — the app fetches the
first entry it finds for each type.

Example `navLinks` / `links` JSON value:

```json
[
  { "label": "Home", "href": "/" },
  { "label": "About", "href": "/about" }
]
```

### 2. Add your credentials

Copy `.env.local.example` to `.env.local` and fill in your space ID and a
Content Delivery API access token (Settings → API keys in Contentful):

```bash
cp .env.local.example .env.local
```

```
CONTENTFUL_SPACE_ID=your-space-id
CONTENTFUL_ACCESS_TOKEN=your-delivery-api-token
CONTENTFUL_ENVIRONMENT=master
```

### 3. Restart the dev server

Once `.env.local` is set and the `header`/`footer` entries are published,
restart `npm run dev` — the header and footer will render your Contentful
content.
