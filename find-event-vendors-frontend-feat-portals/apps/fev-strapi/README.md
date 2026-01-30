# 🚀 Getting started with Strapi

Strapi comes with a full featured [Command Line Interface](https://docs.strapi.io/dev-docs/cli) (CLI) which lets you scaffold and manage your project in seconds.

## 📦 Package Manager

**Important:** This project uses **pnpm** as the package manager (version specified in root `package.json`). Make sure to use pnpm for all operations:

```bash
# Install pnpm globally if you haven't already
npm install -g pnpm
# Or use corepack (recommended for Node.js 16.13+)
corepack enable
```

### `develop`

Start your Strapi application with autoReload enabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-develop)

```bash
pnpm run develop
```

### `start`

Start your Strapi application with autoReload disabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-start)

```bash
pnpm run start
```

### `build`

Build your admin panel. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-build)

```bash
pnpm run build
```

## ⚙️ Deployment

### Railway Deployment

This project is configured to deploy on Railway using pnpm. The `nixpacks.toml` configuration file ensures Railway uses pnpm instead of npm.

#### Prerequisites for Railway:

1. **PostgreSQL Database**: Set up a PostgreSQL database on Railway
2. **Environment Variables**: Configure the following variables in Railway:
   - `DATABASE_CLIENT=postgres`
   - `DATABASE_URL=your_postgres_connection_string`
   - `ADMIN_JWT_SECRET` (generate a secure random string)
   - `API_TOKEN_SALT` (generate a secure random string)
   - `APP_KEYS` (generate secure random strings separated by commas)
   - `JWT_SECRET` (generate a secure random string)
   - `TRANSFER_TOKEN_SALT` (generate a secure random string)

3. **Build Configuration**: Railway will automatically use the `nixpacks.toml` file which specifies:
   - Use Node.js 20
   - Use pnpm for package management
   - Run `pnpm install --frozen-lockfile`
   - Run `pnpm run build`
   - Start with `pnpm run start`

#### Database Configuration

The app uses configurable SSL for PostgreSQL. See `config/database.ts` for details. By default, SSL is enabled with `rejectUnauthorized: false` when deploying to Railway.

For more deployment options, browse the [deployment section of the Strapi documentation](https://docs.strapi.io/dev-docs/deployment).

## 📚 Learn more

- [Resource center](https://strapi.io/resource-center) - Strapi resource center.
- [Strapi documentation](https://docs.strapi.io) - Official Strapi documentation.
- [Strapi tutorials](https://strapi.io/tutorials) - List of tutorials made by the core team and the community.
- [Strapi blog](https://strapi.io/blog) - Official Strapi blog containing articles made by the Strapi team and the community.
- [Changelog](https://strapi.io/changelog) - Find out about the Strapi product updates, new features and general improvements.

Feel free to check out the [Strapi GitHub repository](https://github.com/strapi/strapi). Your feedback and contributions are welcome!

## ✨ Community

- [Discord](https://discord.strapi.io) - Come chat with the Strapi community including the core team.
- [Forum](https://forum.strapi.io/) - Place to discuss, ask questions and find answers, show your Strapi project and get feedback or just talk with other Community members.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - A curated list of awesome things related to Strapi.

---

<sub>🤫 Psst! [Strapi is hiring](https://strapi.io/careers).</sub>
