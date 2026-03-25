# Product Management System (Next.js + NestJS + Prisma + PostgreSQL)

A full-stack Product Management System built for a Software Engineer Intern technical assignment.

## Tech Stack

- Frontend: Next.js (App Router) + Tailwind CSS
- Backend: NestJS
- ORM: Prisma
- Database: PostgreSQL
- Authentication: JWT

## Project Structure

```text
uni/
  README.md
  backend/
    .env.example
    nest-cli.json
    package.json
    tsconfig.json
    tsconfig.build.json
    prisma/
      schema.prisma
    src/
      app.module.ts
      main.ts
      prisma/
        prisma.module.ts
        prisma.service.ts
      users/
        users.module.ts
        users.service.ts
      auth/
        auth.module.ts
        auth.controller.ts
        auth.service.ts
        jwt-auth.guard.ts
        jwt-payload.interface.ts
        jwt.strategy.ts
        dto/
          login.dto.ts
          register.dto.ts
      products/
        products.module.ts
        products.controller.ts
        products.service.ts
        dto/
          create-product.dto.ts
          update-product.dto.ts
  frontend/
    .env.example
    next-env.d.ts
    next.config.mjs
    package.json
    postcss.config.mjs
    tailwind.config.ts
    tsconfig.json
    src/
      app/
        globals.css
        layout.tsx
        page.tsx
        login/
          page.tsx
        register/
          page.tsx
        dashboard/
          page.tsx
      components/
        AuthCard.tsx
        ProductForm.tsx
        ProductTable.tsx
      lib/
        api.ts
        auth.ts
        types.ts
```

## Backend Setup (Port 5000)

1. Go to backend:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Copy environment file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

4. Update `.env` with your PostgreSQL credentials.

5. Generate Prisma client:

```bash
npm run prisma:generate
```

6. Run migrations:

```bash
npm run prisma:migrate -- --name init
```

7. Start backend server:

```bash
npm run start:dev
```

Backend base URL:

```text
http://localhost:5000/api
```

## Frontend Setup (Port 3000)

1. Open another terminal and go to frontend:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Copy environment file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

4. Start frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

## Environment Variables

### backend/.env

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/product_management?schema=public"
JWT_SECRET="replace_with_a_strong_secret"
JWT_EXPIRES_IN="1d"
PORT=5000
FRONTEND_URL="http://localhost:3000"
```

### frontend/.env.local

```env
NEXT_PUBLIC_API_BASE_URL="http://localhost:5000/api"
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

Register/Login response:

```json
{
  "accessToken": "jwt_token",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John"
  }
}
```

### Products (Protected - Bearer Token Required)

- `POST /api/products` - Create product
- `GET /api/products` - List products
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

Product payload:

```json
{
  "name": "MacBook Pro",
  "description": "Laptop for development",
  "price": 1499.99
}
```

## Authentication Flow

1. User registers or logs in.
2. Backend returns a JWT token.
3. Frontend stores token in localStorage.
4. Frontend sends `Authorization: Bearer <token>` header for protected APIs.
5. NestJS JWT guard protects all product CRUD routes.

## Notes

- Passwords are hashed with bcrypt.
- Request payloads are validated with class-validator DTOs.
- CORS is enabled for frontend origin.
- API base URL is configurable via env.
- UI includes loading and error states for better UX.
