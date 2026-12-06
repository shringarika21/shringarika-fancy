# Shringarika Fancy - Premium Cosmetics Store Website

A modern, responsive, and visually stunning MERN stack e-commerce website for **Shringarika Fancy**, a premium cosmetics and fancy store located in Bhilai, Chhattisgarh, India.

## 🌟 Features

### Storefront
- **Home Page**: Hero banner, category showcase, featured products, promotional banners, store story, testimonials, location/contact
- **Shop Page**: Product grid with filtering (category, price, tags), search, sorting, pagination, quick view modal
- **Product Detail Page**: Image gallery, pricing, description, quantity selector, add to cart, WhatsApp ordering
- **Shopping Cart**: Persistent cart with localStorage, quantity management, WhatsApp checkout
- **About Page**: Brand story, values, journey timeline, team, promise section
- **Contact Page**: Store info, contact form with validation, Google Maps, WhatsApp integration

### Admin Dashboard
- **Authentication**: JWT-based admin login with protected routes
- **Overview**: Statistics cards (products, categories, inquiries, low stock alerts)
- **Product Management**: CRUD operations, image uploads, featured/best-seller/new-arrival tags
- **Category Management**: CRUD operations with image support
- **Inquiry Management**: View and update customer contact messages

### Technical Highlights
- **JavaScript Only**: No TypeScript, clean ES6+ syntax
- **Modern Stack**: React 18, Vite, Tailwind CSS, Framer Motion
- **Responsive Design**: Mobile-first approach, works on all devices
- **Premium UI**: Custom color palette, elegant typography, smooth animations
- **WhatsApp Integration**: Direct ordering via WhatsApp Business
- **LocalStorage Persistence**: Cart survives page refreshes
- **SEO Friendly**: Semantic HTML, meta tags, structured data ready

## 🎨 Design System

### Color Palette
- **Primary (Soft Blush Pink)**: `#F8E7EB`
- **Secondary (Rose Pink)**: `#D98CA0`
- **Accent (Deep Burgundy)**: `#702C46`
- **Background (Warm Ivory)**: `#FFFDF9`
- **Text (Charcoal)**: `#282328`
- **Supporting (Champagne Gold)**: `#C7A46A`

### Typography
- **Headings**: Playfair Display / Cormorant Garamond
- **Body**: Plus Jakarta Sans / Inter

## 🛠 Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- React Router DOM v6
- Axios
- Lucide React Icons
- Framer Motion
- React Hot Toast

### Backend
- Node.js + Express.js (ES Modules)
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- Multer for file uploads
- Cloudinary support (optional)
- Morgan for logging

## 📁 Project Structure

```
shringarika-fancy/
├── package.json                 # Root workspace scripts
├── README.md
├── client/                      # React frontend
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   ├── public/
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── components/
│       │   ├── common/          # Shared components (Navbar, Footer, Modals, etc.)
│       │   ├── home/            # Home page sections
│       │   ├── shop/            # Shop page components
│       │   └── admin/           # Admin components
│       ├── pages/               # Page components
│       ├── context/             # React Context (Auth, Cart)
│       ├── hooks/               # Custom hooks
│       ├── services/            # API services
│       └── utils/               # Utility functions
└── server/                      # Express backend
    ├── package.json
    ├── .env.example
    ├── .env
    ├── server.js
    ├── config/                  # DB & Cloudinary config
    ├── models/                  # Mongoose models
    ├── controllers/             # Route controllers
    ├── routes/                  # API routes
    ├── middleware/              # Auth, upload, error handling
    ├── utils/                   # Token generation, seeding
    └── uploads/                 # Local file uploads
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone and navigate to project**
```bash
cd shringarika-fancy
```

2. **Install root dependencies**
```bash
npm install
```

3. **Install server dependencies**
```bash
cd server && npm install
```

4. **Install client dependencies**
```bash
cd ../client && npm install
```

5. **Configure environment variables**
```bash
cd ../server
cp .env.example .env
# Edit .env with your configuration
```

Required environment variables:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/shringarika_fancy
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173

# Optional - for Cloudinary image uploads
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

6. **Seed the database**
```bash
npm run seed
```
This creates:
- Admin user: `admin@shringarika.com` / `admin123`
- 6 categories with images
- 24 sample products with realistic data

7. **Start development servers**
```bash
# From root directory
npm run dev
```
This starts:
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## 📦 Available Scripts

### Root
```bash
npm run dev          # Start both frontend and backend
npm run server       # Start backend only
npm run server:dev   # Start backend with nodemon
npm run client       # Start frontend only
npm run build        # Build frontend for production
npm run seed         # Seed database with sample data
```

### Server
```bash
npm start            # Production server
npm run dev          # Development with nodemon
npm run seed         # Seed database
```

### Client
```bash
npm run dev          # Vite dev server
npm run build        # Production build
npm run preview      # Preview production build
```

## 🗄 Database Models

### User
- name, email, password (hashed), role (admin/customer), phone

### Category
- name, slug, image, description, itemCount

### Product
- name, slug, description, price, discountPrice, category, images[], stock
- isFeatured, isNewArrival, isBestSeller, rating, numReviews

### ContactMessage
- name, email, phone, subject, message, status (new/read/replied)

### Order (for future checkout)
- user, orderItems[], customerInfo, totalPrice, status

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Create admin (protected)
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - List with filters, search, pagination
- `GET /api/products/:id` - Single product with related
- `POST /api/products` - Create (admin)
- `PUT /api/products/:id` - Update (admin)
- `DELETE /api/products/:id` - Delete (admin)

### Categories
- `GET /api/categories` - List all
- `POST /api/categories` - Create (admin)
- `PUT /api/categories/:id` - Update (admin)
- `DELETE /api/categories/:id` - Delete (admin)

### Contact
- `POST /api/contact` - Submit inquiry
- `GET /api/contact` - List all (admin)
- `PUT /api/contact/:id` - Update status (admin)

## 🌐 Deployment

### Frontend (Vercel/Netlify)
1. Build: `npm run build` (outputs to `client/dist`)
2. Deploy `dist` folder
3. Set environment variables for API URL

### Backend (Railway/Render/Heroku)
1. Set environment variables
2. Connect MongoDB Atlas
3. Deploy with `npm start`

### Database (MongoDB Atlas)
1. Create cluster
2. Get connection string
3. Add to `MONGO_URI` in server `.env`
4. Whitelist deployment IPs

### Cloudinary (Optional)
1. Create account at cloudinary.com
2. Get credentials
3. Add to server `.env`
4. Images will upload to Cloudinary instead of local

## 🔐 Admin Access

After seeding, login at `/admin/login`:
- **Email**: `admin@shringarika.com`
- **Password**: `admin123`

**Important**: Change the default password immediately after first login!

## 📱 WhatsApp Integration

The website uses direct WhatsApp links for ordering:
- Store WhatsApp: `https://wa.me/918962881014`
- Cart checkout generates formatted message with all items
- Product detail page has "Order via WhatsApp" button

## 🧪 Testing Checklist

- [ ] Home page loads with all sections
- [ ] Shop page filters, search, sort work
- [ ] Product detail page shows correct data
- [ ] Cart persists across refreshes
- [ ] WhatsApp ordering works
- [ ] Contact form submits successfully
- [ ] Admin login works
- [ ] Admin can CRUD products
- [ ] Admin can CRUD categories
- [ ] Admin can view/update inquiries
- [ ] Mobile responsive on all pages
- [ ] Build completes without errors

## 📄 License

ISC License - Built for Shringarika Fancy

## 🤝 Support

For technical support or customization requests, contact the development team.

---

**Built with ❤️ for Shringarika Fancy - Bhilai's Premier Beauty Destination**