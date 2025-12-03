# Location & Address Selection Module

A complete full-stack Location & Address Selection Module similar to Urban Company, built with Next.js App Router, Google Maps API, and MongoDB.

## 🚀 Key Features

### Core Functionality
- **City Selection Modal** - Pre-loaded cities: Hyderabad, Bengaluru, Chennai with intuitive modal interface
- **Smart Address Search** - Google Places Autocomplete integration for fast, accurate address lookup
- **Interactive Map Experience** - Draggable marker with real-time reverse geocoding for precise location selection
- **Auto-fill Address Form** - Automatic population of address fields from search results or map position
- **Complete Address Management** - Full CRUD operations: View, edit, delete, and set default addresses
- **Mobile-First Responsive Design** - Optimized UX for all device sizes following Urban Company design patterns
- **Persistent State Management** - Zustand-powered global state for seamless user experience

### Technical Features
- **Type-Safe Development** - Full TypeScript support throughout the application
- **Robust Validation** - Zod schema validation for forms and API endpoints
- **Efficient Data Storage** - MongoDB with Mongoose ODM for reliable data persistence
- **Modern UI Components** - Shadcn/ui components for consistent, accessible interface
- **Performance Optimized** - Lazy-loaded maps, debounced search, and efficient database indexing
- **Secure Architecture** - Server-side validation, soft deletes, and user isolation
- **Production Ready** - Comprehensive deployment guides for multiple platforms

## 🛠️ Tech Stack

- **Frontend**: Next.js 16+ App Router, React 18, TypeScript, Tailwind CSS
- **State Management**: Zustand
- **Maps Integration**: @react-google-maps/api
- **Database**: MongoDB + Mongoose ODM
- **Validation**: Zod
- **HTTP Client**: Axios
- **UI Components**: Shadcn/ui
- **Build Tool**: Vite-compatible Next.js toolchain
- **Styling**: Tailwind CSS with custom design tokens

## ▶️ Running the Application

### Prerequisites

Ensure you have the following installed:
- Node.js 18+ (LTS recommended)
- MongoDB instance (local or cloud)
- Google Cloud Platform account with Maps API access

### Environment Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd location-and-address-module
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your credentials:
   ```env
   NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_google_maps_api_key
   GOOGLE_GEOCODING_KEY=your_google_geocoding_api_key
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database-name
   FRONTEND_ORIGIN=http://localhost:3000
   ```

### Google Maps API Configuration

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable these APIs:
   - **Maps JavaScript API**
   - **Places API**
   - **Geocoding API**
4. Create an API key with these restrictions:
   - Application: HTTP referrer
   - Websites: `http://localhost:3000/*` (for development)
5. Copy the key to `NEXT_PUBLIC_GOOGLE_MAPS_KEY`
6. Create another key for server-side geocoding and set as `GOOGLE_GEOCODING_KEY`

### Database Setup

#### Using MongoDB Atlas (Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Get connection string
5. Set `MONGODB_URI` in `.env.local`

#### Using Local MongoDB
```bash
# Start MongoDB locally
mongod

# Set connection string in .env.local
MONGODB_URI=mongodb://localhost:27017/location-module
```

### Initialize Database
Run the database setup script to create collections and indexes:
```bash
npx ts-node scripts/setup-db.ts
```

### Start Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
app/
├── address/
│   ├── page.tsx                 # Address selection page
│   └── manage/
│       └── page.tsx             # Manage saved addresses
├── api/
│   ├── user/
│   │   └── addresses/
│   │       ├── route.ts         # GET/POST addresses
│   │       └── [id]/
│   │           ├── route.ts     # PUT/DELETE address
│   │           └── default/
│   │               └── route.ts # Set default address
│   └── geocode/
│       └── reverse/
│           └── route.ts         # Reverse geocoding
├── components/
│   ├── address-form.tsx
│   ├── address-search.tsx
│   ├── city-selector-modal.tsx
│   ├── map-with-marker.tsx
│   ├── saved-addresses-list.tsx
│   └── use-current-location.tsx
├── models/
│   └── Address.ts               # MongoDB schema
├── state/
│   ├── addressStore.ts          # Address Zustand store
│   └── cityStore.ts             # City Zustand store
├── lib/
│   ├── api-client.ts            # Axios API client
│   ├── db.ts                    # MongoDB connection
│   └── validation.ts            # Zod schemas
├── types/
│   └── address.ts               # TypeScript types
├── page.tsx                     # Home page
└── layout.tsx                   # Root layout
```

## 🔌 API Endpoints

### Address CRUD Operations

```
GET    /api/user/addresses              # Get all addresses for user
POST   /api/user/addresses              # Create new address
PUT    /api/user/addresses/[id]         # Update existing address
DELETE /api/user/addresses/[id]         # Soft delete address
PUT    /api/user/addresses/[id]/default # Set address as default
```

### Geocoding Services

```
POST   /api/geocode/reverse   # Convert coordinates to address
```

## 📦 Address Schema

```typescript
{
  userId: string;              // User ID (from auth)
  label: "HOME" | "WORK" | "OTHER" | "CUSTOM";
  fullAddress: string;         // Complete address
  houseNumber: string;         // House/Apt number
  landmark: string;            // Optional landmark
  cityId: string;              // City identifier
  cityName: string;            // City name
  pincode: string;             // 6-digit pincode
  latitude: number;            // Latitude
  longitude: number;           // Longitude
  isDefault: boolean;          // Default address flag
  isDeleted: boolean;          // Soft delete flag
  createdAt: Date;
  updatedAt: Date;
}
```

## 💡 Usage Workflow

### 1. Select City & Address
```typescript
// User navigates to /address
// City selector modal appears
// User selects city and searches address
// Address auto-fills with coordinates
// User adjusts marker on map if needed
```

### 2. Save Address
```typescript
// Form auto-fills from search/map
// User enters house number, landmark, label
// Form validates (including 6-digit pincode)
// Address saved to MongoDB
// Redirects to /address/manage
```

### 3. Manage Addresses
```typescript
// View all saved addresses
// Edit address details
// Delete address (soft delete)
// Set as default address
```

## 🎨 Customization Options

### Add More Cities
Edit `/app/state/cityStore.ts`:
```typescript
export const PRELOADED_CITIES = [
  { id: 'hyd', name: 'Hyderabad' },
  { id: 'blr', name: 'Bengaluru' },
  { id: 'chn', name: 'Chennai' },
  // Add more cities here
];
```

Also update city boundaries in `/app/api/geocode/reverse/route.ts`.

### Customize Map Styling
Modify the map options in `/app/components/map-with-marker.tsx`:
```typescript
options={{
  disableDefaultUI: true,
  zoomControl: true,
  clickableIcons: false,
  // Add custom styles
}}
```

### Change Color Scheme
Update design tokens in `/app/globals.css`:
```css
:root {
  --primary: #2563eb;      /* Change primary color */
  --secondary: #3b82f6;    /* Change secondary color */
  --accent: #f59e0b;       /* Change accent color */
}
```

## ⚡ Performance Optimization

- Google Maps script loaded only on address pages (client-side)
- API routes cached where appropriate
- Images optimized with Next.js Image component
- Debounced search autocomplete
- Efficient MongoDB indexes on frequently queried fields

## 🔐 Security Considerations

- All coordinates validated on server-side
- Pincode regex validation (6 digits)
- User isolation via `userId` header (should be from verified JWT in production)
- Soft deletes for data recovery
- Rate limiting recommended for production APIs

##  troubleshoot Troubleshooting

### Google Maps not loading
- Verify `NEXT_PUBLIC_GOOGLE_MAPS_KEY` is set correctly
- Check API key has Maps JS, Places, and Geocoding APIs enabled
- Ensure API key restrictions match your domain

### MongoDB connection error
- Verify `MONGODB_URI` is correct
- Check MongoDB cluster is running (local) or network access is allowed (Atlas)
- Ensure database user credentials are correct

### Reverse geocoding returns wrong city
- City boundaries defined in `/app/api/geocode/reverse/route.ts`
- Adjust bounds for your geography
- Consider using Google's geocoding result as primary source

### Address not auto-filling
- Check browser console for errors
- Verify Google Geocoding API is enabled
- Ensure coordinates are valid

## ☁️ Production Deployment

1. **Environment Variables**: Set all variables in Vercel/hosting provider
2. **Authentication**: Replace demo `userId` header with real user auth
3. **Database**: Use MongoDB Atlas production cluster
4. **API Keys**: Use production Google Maps API keys with domain restrictions
5. **CORS**: Configure appropriate CORS headers
6. **Rate Limiting**: Add rate limiting middleware to API routes
7. **Monitoring**: Set up error tracking (Sentry, etc.)

## 📄 License

MIT

## 🆘 Support

For issues or questions, please create an issue in the repository.
