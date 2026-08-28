# Academy Management

Next.js + PostgreSQL + Prisma starter for a chess academy fee/payment management system.

## Requirements
- Node.js 20+
- PostgreSQL 14+
- npm

## Setup

1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL`.
3. Install dependencies:

```bash
npm install
```

4. Generate Prisma client:

```bash
npm run db:generate
```

5. Create the database schema:

```bash
npm run db:migrate -- --name init
```

6. Seed demo data:

```bash
npm run db:seed
```

7. Start:

```bash
npm run dev
```

Open http://localhost:3000/dashboard

## Next implementation stages

- Authentication and organization-scoped authorization
- Student/parent/batch CRUD
- Monthly fee generation
- Razorpay payment-link creation
- Razorpay webhook verification and idempotent payment processing
- WhatsApp notifications
- Receipts
- Reports and charts
- Attendance
