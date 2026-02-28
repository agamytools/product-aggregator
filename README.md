# Product Price Aggregator API

## Project Overview
This is a minimal MVP backend service for aggregating digital product prices and availability from multiple simulated providers (Amazon, Steam, Udemy). Built with NestJS, Prisma, and PostgreSQL, it demonstrates real-time data aggregation, normalization, upsert logic, price history tracking, and robust API design.

## Setup & Installation
1. **Clone the repository**
2. **Install dependencies**
   ```sh
   npm install
   ```
3. **Configure environment variables**
   - Copy `.env.example` to `.env` and update as needed
4. **Start PostgreSQL with Docker Compose**
   ```sh
   docker-compose up -d
   ```
5. **Run Prisma migrations**
   ```sh
   npx prisma migrate dev
   ```
6. **Generate Prisma client**
   ```sh
   npx prisma generate
   ```

## Running the Application
- **Start the NestJS server**
  ```sh
  npm run start:dev
  ```
- **Run tests**
  ```sh
  npm run test
  npm run test:cov
  ```

## Accessing Swagger Documentation
- Swagger UI is available at: `http://localhost:3000/api`
- All endpoints, query parameters, and response models are documented.

## Design Decisions & Assumptions
- **Providers**: Simulated with random data and fixed external IDs for repeatability.
- **Upsert Logic**: Uses composite unique index (`externalId`, `provider`) to avoid duplicates.
- **Price History**: Logged on first insert and whenever price changes.
- **Stale Data**: Products marked as stale if not updated within a configurable timeframe.
- **Testing**: Unit and integration tests cover service and controller logic.
- **Error Handling**: Graceful handling of provider failures and network errors.
- **Trade-offs**: Focused on MVP, not production-grade error handling or security.

## Prisma Schema & Migration Files
- See `src/core/data/db/schema.prisma` for models and indexes.
- Migration files are auto-generated in `prisma/migrations` after running `npx prisma migrate dev`.

## Test Files & Scripts
- Unit tests: `src/domain/product/service/product.service.spec.ts`
- Integration tests: `test/domain/product/product.controller.int.spec.ts`
- Run all tests with `npm run test`

## Docker Compose
- See `docker-compose.yml` for PostgreSQL setup.
- Database credentials match `.env.example`.

---

For any questions or improvements, feel free to open an issue or contact the maintainers.
