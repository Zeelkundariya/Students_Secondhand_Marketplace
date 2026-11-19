# CampusMart – Student Second-Hand Marketplace 🎓📦

> A full-stack web application designed for college students to buy, sell, and exchange pre-owned textbooks, calculators, electronics, stationery, and hostel essentials directly on campus.

🔗 **Live Demo:** [https://students-secondhand-marketplace.vercel.app/](https://students-secondhand-marketplace.vercel.app/)  
📦 **Source Code:** [https://github.com/Zeelkundariya/Students_Secondhand_Marketplace](https://github.com/Zeelkundariya/Students_Secondhand_Marketplace)

---

## 🌟 Key Features

- **Marketplace Discovery:**
  - Real-time search by item title, description, and campus pickup spot.
  - Multi-filtering by Category (*Books*, *Electronics*, *Furniture*, *Stationery*, *Other*), Condition (*New*, *Like New*, *Good*, *Fair*), and Price range (₹).
  - Multi-option sorting (Newest first, Price: Low to High, Price: High to Low, Oldest).
- **Product Details & Seller Profiles:**
  - Multi-image gallery with thumbnail switcher and condition badge.
  - Seller information card with campus pickup location.
  - *"View all listings by this seller"* button with active item counts.
  - Similar academic item recommendations.
- **Enquiries & Price Offers:**
  - Send direct messages to sellers with an optional counter-offer price (₹).
  - Sellers can **Accept** or **Decline** offers in their dashboard.
- **Student Dashboard (`/my-listings`):**
  - **My Listings:** Manage listings, edit details, toggle status (*Available*, *Reserved*, *Sold*), or hide/publish.
  - **Received Offers:** Review incoming buyer bids with accept/decline actions.
  - **My Sent Offers:** Track negotiation status of offers submitted to other sellers (*Pending*, *Accepted*, *Rejected*).
- **Saved Favorites (`/favorites`):**
  - Bookmark listings to a personal wishlist with persistent storage.
- **Demo User Switcher:**
  - Switch between student profiles (Zeel, Rahul, Ananya) in the navbar to test both seller and buyer workflows without manual sign-ups.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router, React 18)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Custom Royal Mulberry & Apricot palette)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Database:** [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/) (with built-in memory store fallback for instant zero-config previews)
- **Notifications:** React Hot Toast
- **Deployment:** [Vercel](https://vercel.com/)

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/Zeelkundariya/Students_Secondhand_Marketplace.git
cd Students_Secondhand_Marketplace
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env.local` file in the root directory:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/campusmart?retryWrites=true&w=majority
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
*(Note: If no MongoDB URI is provided, CampusMart automatically uses its built-in in-memory database with pre-seeded campus items, so it runs out-of-the-box!)*

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 👥 Demo Accounts for Testing

Use the profile selector in the top-right navbar to test different user roles:
- **Zeel (Seller):** `zeel@campus.edu` – Has active listings (Calculators, Engineering textbooks, Dorm chair).
- **Rahul (Buyer):** `rahul@campus.edu` – Sent an offer on the calculator and has listings of his own.
- **Ananya (Student):** `ananya@campus.edu` – Fresh student profile to test creating listings and submitting enquiries.

---

## 🌐 Live Deployment

The project is deployed on Vercel at:  
👉 **[https://students-secondhand-marketplace.vercel.app/](https://students-secondhand-marketplace.vercel.app/)**

---

## 👨‍🎓 Author
- **Zeel Kundariya**
- College Project: *Second-Hand Marketplace for Students*
