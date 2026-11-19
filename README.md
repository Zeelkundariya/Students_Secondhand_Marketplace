# CampusMart – Student Second-Hand Marketplace 🎓📦

> **"Buy Smart. Sell Easy. Reuse More."**

CampusMart is a full-stack campus marketplace built for college students using **Next.js (App Router)**, **Tailwind CSS**, and **MongoDB with Mongoose**. It solves a real campus challenge: helping university students buy, sell, exchange, and enquire about pre-loved academic essentials—such as textbooks, scientific calculators, engineering drafters, hostel furniture, lab coats, and cycles—directly with verified peers inside their campus.

---

## 🚀 Key Features

### 🛒 1. Student Marketplace & Discovery
- **Comprehensive Product Catalog:** Displays pre-owned items with high-resolution photos, condition tags, discount percentages, and campus pickup spots.
- **Dynamic Search & Multi-Filter:**
  - Real-time search across titles, descriptions, and campus locations.
  - Category filtering: *Books*, *Electronics*, *Furniture*, *Stationery*, and *Other*.
  - Condition filtering: *New*, *Like New*, *Good*, *Fair*.
  - Price range filter (Min & Max in ₹).
  - Multi-criteria sorting: *Newest First*, *Price: Low to High*, *Price: High to Low*, and *Oldest*.
  - **Seller Filter:** Filter all items belonging to a specific student seller (`/marketplace?sellerEmail=...`).
- **Loading Skeletons & Responsive Layouts:** Optimized for desktops, tablets, and mobile devices.

### 🔍 2. Product Detail & Seller Profile
- **Detailed Product Showcase:** Multi-image gallery with thumbnail selection, price breakdown, original MRP comparison, condition badges, and listing dates.
- **Seller Profile & Inventory:** Dedicated seller card displaying contact info, campus handover location, and a direct *"View all listings by this seller"* action with active item counts.
- **Peer Negotiation / Enquiry Modal:** Buyers can submit enquiries directly to the seller with an optional counter-offer price (₹).
- **Similar Recommendations:** Automatically suggests related items in the same academic category.
- **One-Click Wishlist:** Save items to personal favorites with persistent database storage.

### 📝 3. Sell Product Form
- Intuitive form with client-side and server-side validation.
- Fields: Title, Category, Condition, Listing Type (*For Sale*, *Free*, *Exchange*), Selling Price, Original MRP, Description, Seller Name, College Email, Contact Number, and Campus Handover Location.
- Image management: Supports local file uploads (with base64 conversion) and direct image URLs with preset samples.

### 📊 4. Student Dashboard (`/my-listings`)
- **My Listings Tab:** View all active, reserved, and sold listings with instant status toggle and edit/delete capabilities.
- **Received Offers Tab (Seller View):** Review incoming buyer enquiries and proposed offer prices, and click `Accept Offer` or `Decline`.
- **My Sent Offers Tab (Buyer View):** Track the status of offers you've submitted to other campus peers (`Pending`, `Accepted`, `Rejected`) with instant email contact to complete campus handovers.

### ❤️ 5. Saved Favorites (`/favorites`)
- Dedicated wishlist page with empty states and direct remove action.
- Synced per student profile.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 14 (App Router), React 18, JSX |
| **Styling** | Tailwind CSS with custom collegiate color palette |
| **Icons** | Lucide React |
| **Notifications** | React Hot Toast |
| **Backend** | Next.js API Route Handlers |
| **Database** | MongoDB |
| **ODM** | Mongoose |
| **Validation** | Custom client & server validation schemas |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── products/
│   │   │   ├── route.js          # GET /api/products, POST /api/products
│   │   │   └── [id]/route.js     # GET, PUT, DELETE /api/products/[id]
│   │   ├── favorites/
│   │   │   ├── route.js          # GET, POST /api/favorites
│   │   │   └── [id]/route.js     # DELETE /api/favorites/[id]
│   │   └── enquiries/
│   │       ├── route.js          # GET, POST /api/enquiries
│   │       └── [id]/route.js     # PATCH /api/enquiries/[id]
│   ├── favorites/
│   │   └── page.js               # Saved wishlist page
│   ├── marketplace/
│   │   ├── page.js               # Search & filter marketplace page
│   │   └── [id]/page.js          # Dynamic product detail & seller inventory
│   ├── my-listings/
│   │   └── page.js               # Dashboard: listings, received offers & sent offers
│   ├── sell/
│   │   └── page.js               # Product creation page
│   ├── globals.css               # Tailwind & custom scrollbar styles
│   ├── layout.js                 # Global layout with user context & toast
│   └── page.js                   # Homepage / Hero landing page
│
├── components/
│   ├── Navbar.jsx                # Responsive header & demo user switcher
│   ├── Footer.jsx                # Footer with categories & trust indicators
│   ├── ProductCard.jsx           # Reusable product card
│   ├── ProductGrid.jsx           # Responsive product grid with empty states
│   ├── ProductForm.jsx           # Product create/edit form with validation
│   ├── SearchBar.jsx             # Hero & header search input
│   ├── CategoryFilter.jsx        # Category filter pill buttons
│   ├── EnquiryModal.jsx          # Offer submission & contact dialog
│   └── LoadingSkeleton.jsx       # Card loading skeletons
│
├── models/
│   ├── Product.js                # Product schema
│   ├── Favorite.js               # User favorites schema
│   └── Enquiry.js                # Enquiry & price negotiation schema
│
├── lib/
│   ├── mongodb.js                # Cached Mongoose connection helper
│   ├── memoryStore.js            # In-memory store fallback for instant local preview
│   ├── userContext.js            # Demo student profile switcher
│   ├── seedData.js               # Realistic campus marketplace dataset
│   └── validations.js            # Input validation schemas
│
├── scripts/
│   └── seed.js                   # Database seed script (`npm run seed`)
│
├── .env.example
├── next.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

---

## ⚡ Getting Started Locally

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (Local MongoDB instance or free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster)

### 2. Clone Repository
```bash
git clone https://github.com/Zeelkundariya/Students_Secondhand_Marketplace.git
cd Students_Secondhand_Marketplace
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Update `.env.local` with your MongoDB connection string:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/campusmart?retryWrites=true&w=majority
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Seed Database (Optional but Recommended)
Populate the database with realistic student items (calculators, textbooks, hostel chairs, cycles, drafters):
```bash
npm run seed
```

### 6. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 📡 API Reference

### Products
- `GET /api/products` — Fetch all products (supports query params: `search`, `category`, `condition`, `minPrice`, `maxPrice`, `sort`, `sellerEmail`).
- `POST /api/products` — Create a new product.
- `GET /api/products/[id]` — Retrieve single product details.
- `PUT /api/products/[id]` — Update product data or status (`Available`, `Reserved`, `Sold`).
- `DELETE /api/products/[id]` — Remove product and associated enquiries/favorites.

### Favorites
- `GET /api/favorites?userEmail=...` — Retrieve saved products for a user.
- `POST /api/favorites` — Save a product to user favorites (`userEmail`, `productId`).
- `DELETE /api/favorites/[id]` — Remove an item from favorites.

### Enquiries & Offers
- `GET /api/enquiries?sellerEmail=...&buyerEmail=...` — Fetch enquiries received by a seller or submitted by a buyer.
- `POST /api/enquiries` — Submit an enquiry with a message and proposed offer price.
- `PATCH /api/enquiries/[id]` — Update enquiry offer status (`Pending`, `Accepted`, `Rejected`).

---

## 🚢 Deployment on Vercel

1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and import `Students_Secondhand_Marketplace`.
3. Under **Environment Variables**, add:
   - `MONGODB_URI`: Your MongoDB Atlas connection URI.
4. Click **Deploy**. Vercel will build the Next.js application automatically.

---

## 👨‍💻 Student Author
- **Zeel Kundariya**
- College Assignment: *Full Stack Student Marketplace*
