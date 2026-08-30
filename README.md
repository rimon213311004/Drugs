# FindBD - Online Medicine Store

A full-stack Next.js application for an online medicine store with user authentication, product management, shopping cart, checkout, and an admin dashboard.

## Features

- User registration and login with JWT authentication
- Role-based access (customer / admin)
- Product browsing and search
- Shopping cart with persistent state
- Checkout and order management
- Admin dashboard for managing products, users, and viewing stats
- Image upload via Cloudinary
- Responsive design with Tailwind CSS
credit: email:admin
password:!@#$2002rimon
## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (jsonwebtoken) + bcryptjs
- **Image Upload:** Cloudinary
- **State Management:** React Context (Auth + Cart)

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd Drugs
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLOUDINARY_REPORT_FOLDER=findbd/reports
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
  app/
    api/              # API routes
    admin/            # Admin dashboard page
    cart/             # Cart page
    checkout/         # Checkout page
    login/            # Login page
    products/         # Products listing page
    register/         # Registration page
    layout.tsx        # Root layout
    page.tsx          # Home page
  components/
    AuthProvider.tsx  # Authentication context
    CartProvider.tsx  # Shopping cart context
    Navbar.tsx        # Navigation bar
  lib/
    auth.ts           # Auth utilities (hash, JWT)
    db.ts             # MongoDB connection
  models/
    User.ts           # User schema
    Product.ts        # Product schema
    Order.ts          # Order schema
    Cart.ts           # Cart schema
```

## Admin Access

The first registered user automatically gets the `admin` role. You can also use the seed script:

```bash
npx tsx src/scripts/seed-admin.ts
```

## License

Private
