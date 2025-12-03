# Complete Setup Guide - Location & Address Selection Module

## Quick Start (5 minutes)

### 1. Clone or Download Project
\`\`\`bash
# If cloning from git
git clone <your-repo>
cd location-address-module

# Or if downloaded as zip
unzip location-address-module.zip
cd location-address-module
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Configure Environment Variables
\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit `.env.local` and add:
- `NEXT_PUBLIC_GOOGLE_MAPS_KEY` - Your Google Maps API key
- `GOOGLE_GEOCODING_KEY` - Your Google Geocoding API key  
- `MONGODB_URI` - Your MongoDB connection string

### 4. Setup Database
\`\`\`bash
npx ts-node scripts/setup-db.ts
\`\`\`

### 5. Start Development Server
\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000`

---

## Detailed Setup Instructions

### Google Maps API Setup

#### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a Project" → "New Project"
3. Enter project name: "Location Address Module"
4. Click "Create"

#### Step 2: Enable Required APIs

1. In the search bar, search for "Maps JavaScript API"
2. Click the result and press "Enable"
3. Repeat for:
   - "Places API"
   - "Geocoding API"
   - "Maps Static API" (optional, for static map images)

#### Step 3: Create API Keys

**For Frontend (Maps & Places):**

1. Go to "Credentials" in the left sidebar
2. Click "Create Credentials" → "API Key"
3. Copy the generated key
4. Click the key to edit it
5. Under "Application restrictions", select "HTTP referrer"
6. Add these URLs:
   - `http://localhost:3000/*` (development)
   - `http://localhost:3000/address/*`
   - `http://localhost:3000/address/manage/*`
   - Your production domain URLs
7. Under "API restrictions", select "Maps JavaScript API" and "Places API"
8. Save and copy this key → `NEXT_PUBLIC_GOOGLE_MAPS_KEY`

**For Backend (Geocoding):**

1. Create another API key (repeat step 2)
2. Under "Application restrictions", select "IP addresses"
3. Add your server IP (or leave blank for testing)
4. Under "API restrictions", select "Geocoding API"
5. Save and copy this key → `GOOGLE_GEOCODING_KEY`

#### Step 4: Verify API Enablement

In Google Cloud Console:
- Maps JavaScript API ✓
- Places API ✓
- Geocoding API ✓

---

### MongoDB Setup

#### Option A: MongoDB Atlas (Recommended for Production)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or log in
3. Create a new project
4. Click "Create" to build a cluster
5. Select M0 (Free) tier
6. Choose your cloud provider and region
7. Click "Create Cluster" (takes ~3 minutes)
8. Once created, click "Connect"
9. Select "Drivers"
10. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/database-name`)
11. Add to `.env.local` as `MONGODB_URI`

**Network Access:**
- Go to "Network Access" in the left menu
- Click "Add IP Address"
- Select "Allow Access from Anywhere" (for development)
- For production, add specific IP addresses

#### Option B: Local MongoDB

1. **Install MongoDB Community:**

   **On Mac (with Homebrew):**
   \`\`\`bash
   brew tap mongodb/brew
   brew install mongodb-community
   brew services start mongodb-community
   \`\`\`

   **On Windows:**
   - Download from [MongoDB Website](https://www.mongodb.com/try/download/community)
   - Run installer
   - Follow installation wizard

   **On Linux (Ubuntu):**
   \`\`\`bash
   wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   sudo systemctl start mongod
   \`\`\`

2. **Set Connection String:**
   \`\`\`
   MONGODB_URI=mongodb://localhost:27017/location-module
   \`\`\`

3. **Verify Connection:**
   \`\`\`bash
   mongosh
   > show databases
   \`\`\`

---

### Complete .env.local Setup

\`\`\`env
# Google Maps & Geocoding APIs
# Get from Google Cloud Console
NEXT_PUBLIC_GOOGLE_MAPS_KEY=AIzaSyDxxx...your_key_here...
GOOGLE_GEOCODING_KEY=AIzaSyDyyy...your_geocoding_key...

# MongoDB Connection
# Format: mongodb+srv://username:password@cluster.mongodb.net/database-name
# Or for local: mongodb://localhost:27017/location-module
MONGODB_URI=mongodb+srv://user:password@cluster0.abc123.mongodb.net/location-module

# Frontend Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
FRONTEND_ORIGIN=http://localhost:3000
\`\`\`

**For Production, update to:**
\`\`\`env
NEXT_PUBLIC_API_URL=https://yourdomain.com
FRONTEND_ORIGIN=https://yourdomain.com
MONGODB_URI=mongodb+srv://prod_user:prod_password@prod-cluster.abc123.mongodb.net/location-module-prod
\`\`\`

---

### Database Initialization

After setting up MongoDB and environment variables:

\`\`\`bash
# This script creates collections and indexes
npx ts-node scripts/setup-db.ts
\`\`\`

**Output should show:**
\`\`\`
Connecting to MongoDB...
Connected successfully!
Creating Address collection...
✓ Addresses collection created
Creating indexes...
✓ userId index created
✓ userId + isDeleted index created
✓ userId + isDefault index created

✓ Database setup completed successfully!
\`\`\`

**If you see "collection already exists" - that's OK, it means the collection exists.**

---

### Verify Installation

1. **Check Dependencies:**
   \`\`\`bash
   npm list zustand axios mongoose
   \`\`\`

2. **Check Environment:**
   \`\`\`bash
   cat .env.local | grep MONGODB_URI
   cat .env.local | grep GOOGLE_MAPS_KEY
   \`\`\`

3. **Test Health Endpoint:**
   \`\`\`bash
   npm run dev
   # In another terminal:
   curl http://localhost:3000/api/health
   \`\`\`

---

## Running the Application

### Development Mode

\`\`\`bash
npm run dev
\`\`\`

Then open [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

### Available Routes

- `/` - Home page
- `/address` - Select and add new address
- `/address/manage` - View and manage saved addresses
- `/api/user/addresses` - Address CRUD API
- `/api/geocode/reverse` - Reverse geocoding API
- `/api/health` - Health check endpoint

---

## Testing the Module

### Test Flow:

1. **Visit homepage:** http://localhost:3000
2. **Click "Get Started"**
3. **Select city:** Choose Hyderabad, Bengaluru, or Chennai
4. **Search address:** Type an address in the search box
5. **Adjust marker:** Drag on the map if needed
6. **Fill form:** Enter house number, landmark, label, pincode
7. **Save:** Click "Save Address"
8. **Verify:** Redirects to /address/manage showing saved address
9. **Manage:** Edit, delete, or set as default

### Test API Directly:

\`\`\`bash
# Get all addresses
curl http://localhost:3000/api/user/addresses \
  -H "x-user-id: test-user-1"

# Create address
curl -X POST http://localhost:3000/api/user/addresses \
  -H "Content-Type: application/json" \
  -H "x-user-id: test-user-1" \
  -d '{
    "fullAddress": "123 Main St, Hyderabad",
    "houseNumber": "123",
    "landmark": "Near Park",
    "label": "HOME",
    "cityId": "hyd",
    "cityName": "Hyderabad",
    "pincode": "500001",
    "latitude": 17.3850,
    "longitude": 78.4867
  }'

# Reverse geocode
curl -X POST http://localhost:3000/api/geocode/reverse \
  -H "Content-Type: application/json" \
  -d '{"latitude": 17.3850, "longitude": 78.4867}'
\`\`\`

---

## Troubleshooting

### Issue: "Cannot find module 'mongoose'"

**Solution:**
\`\`\`bash
npm install mongoose
npm install --save-dev @types/mongoose
\`\`\`

### Issue: "Google Maps API key not valid"

**Solution:**
- Verify key in Google Cloud Console
- Check API is enabled: Maps JavaScript API, Places API
- Check restrictions match your domain
- For localhost, ensure "Allow Access from Anywhere" if using IP restrictions

### Issue: "MongoDB connection timeout"

**Solution:**
- For MongoDB Atlas: Check network access allows your IP
- For local MongoDB: Ensure `mongod` is running
  \`\`\`bash
  # Mac/Linux
  brew services list
  
  # Windows
  net start MongoDB
  \`\`\`

### Issue: Address search not working

**Solution:**
- Check browser console for errors
- Verify Places API is enabled in Google Cloud
- Clear browser cache and reload
- Try a different address

### Issue: Map not displaying

**Solution:**
- Verify `NEXT_PUBLIC_GOOGLE_MAPS_KEY` is set in `.env.local`
- Check Maps JavaScript API is enabled
- Restart development server: `npm run dev`

### Issue: "isDeleted is not defined" error

**Solution:**
- Run database setup script:
  \`\`\`bash
  npx ts-node scripts/setup-db.ts
  \`\`\`

---

## Project Structure Reference

\`\`\`
location-address-module/
├── app/
│   ├── address/
│   │   ├── page.tsx                    # Main address selection page
│   │   └── manage/
│   │       └── page.tsx                # Manage saved addresses
│   ├── api/
│   │   ├── user/
│   │   │   └── addresses/
│   │   │       ├── route.ts            # GET/POST addresses
│   │   │       └── [id]/
│   │   │           ├── route.ts        # PUT/DELETE address
│   │   │           └── default/
│   │   │               └── route.ts    # Set default
│   │   ├── geocode/
│   │   │   └── reverse/
│   │   │       └── route.ts            # Reverse geocoding
│   │   └── health/
│   │       └── route.ts                # Health check
│   ├── components/
│   │   ├── address-form.tsx
│   │   ├── address-search.tsx
│   │   ├── city-selector-modal.tsx
│   │   ├── map-with-marker.tsx
│   │   ├── saved-addresses-list.tsx
│   │   └── use-current-location.tsx
│   ├── lib/
│   │   ├── api-client.ts               # Axios API client
│   │   ├── db.ts                       # MongoDB connection
│   │   ├── global.d.ts                 # Type definitions
│   │   └── validation.ts               # Zod schemas
│   ├── models/
│   │   └── Address.ts                  # MongoDB schema
│   ├── state/
│   │   ├── addressStore.ts             # Address Zustand store
│   │   └── cityStore.ts                # City Zustand store
│   ├── types/
│   │   └── address.ts                  # TypeScript interfaces
│   ├── globals.css                     # Global styles & design tokens
│   ├── layout.tsx                      # Root layout
│   └── page.tsx                        # Home page
├── components/
│   └── ui/                             # Shadcn/ui components (pre-installed)
├── scripts/
│   └── setup-db.ts                     # Database initialization
├── public/                             # Static assets
├── .env.example                        # Environment template
├── .env.local                          # Environment variables (local)
├── next.config.mjs                     # Next.js configuration
├── tailwind.config.ts                  # Tailwind configuration
├── tsconfig.json                       # TypeScript configuration
├── package.json                        # Dependencies
├── README.md                           # Main documentation
└── SETUP_GUIDE.md                      # This file
\`\`\`

---

## Next Steps

### 1. Customize Cities

Edit `/app/state/cityStore.ts`:
\`\`\`typescript
export const PRELOADED_CITIES = [
  { id: 'hyd', name: 'Hyderabad' },
  { id: 'blr', name: 'Bengaluru' },
  { id: 'chn', name: 'Chennai' },
  // Add more:
  { id: 'del', name: 'Delhi' },
];
\`\`\`

Also update city boundaries in `/app/api/geocode/reverse/route.ts`.

### 2. Integrate Authentication

Replace the demo `userId` header with real authentication:

\`\`\`typescript
// In API routes, use auth middleware
import { getUser } from '@/app/lib/auth'; // Your auth function

export async function GET(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const addresses = await Address.find({ userId: user.id });
  return NextResponse.json(addresses);
}
\`\`\`

### 3. Add User Authentication

Integrate with auth providers:
- Supabase Auth
- NextAuth.js
- Auth0
- Firebase Authentication

### 4. Deploy to Production

**Option 1: Deploy to Vercel**
\`\`\`bash
npm i -g vercel
vercel login
vercel
\`\`\`

**Option 2: Deploy to Other Platforms**
- Railway
- Render
- Heroku
- AWS EC2

Remember to set environment variables in your hosting platform!

---

## Performance Tips

1. **Lazy Load Google Maps** - Only loaded on address pages
2. **Use Debouncing** - Search input debounced
3. **Optimize Images** - Use Next.js Image component
4. **Cache API Responses** - Implement React Query/SWR for better caching
5. **Database Indexes** - Already created on userId and key queries

---

## Security Checklist

- [ ] Set strong MongoDB user password
- [ ] Use production API keys with domain restrictions
- [ ] Implement real user authentication (not demo userId header)
- [ ] Enable HTTPS in production
- [ ] Set CORS headers appropriately
- [ ] Rate limit API endpoints
- [ ] Validate all user input server-side
- [ ] Use environment variables for all sensitive data
- [ ] Enable MongoDB IP whitelisting in production

---

## Support & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Google Maps API Reference](https://developers.google.com/maps/documentation)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Zustand Documentation](https://zustand.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Module Created:** Location & Address Selection System
**Last Updated:** December 2024
**Status:** Production Ready
