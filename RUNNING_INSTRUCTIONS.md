# Complete Running Instructions

## 🚀 Quick Start (5 Minutes)

### 1. Prerequisites Check
Ensure you have these tools installed:
- Node.js 18+ (LTS recommended)
- npm, yarn, or pnpm package manager
- Git (for cloning repository)

Check your installations:
```bash
node --version
npm --version
git --version
```

### 2. Clone & Setup
```bash
# Clone the repository
git clone <repository-url>
cd location-and-address-module

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Configuration
```bash
# Copy environment template
cp .env.example .env.local
```

Edit `.env.local` with your actual credentials (see detailed setup below).

### 4. Database Initialization
```bash
# Setup database collections and indexes
npx ts-node scripts/setup-db.ts
```

### 5. Start Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Detailed Setup Instructions

### Google Maps API Setup (Required)

#### Step 1: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a Project" → "New Project"
3. Enter project name: "Location Address Module"
4. Click "Create"

#### Step 2: Enable Required APIs
In the Google Cloud Console, enable these APIs:
- **Maps JavaScript API** - For interactive maps
- **Places API** - For address autocomplete
- **Geocoding API** - For coordinate conversion

#### Step 3: Create API Keys
**Frontend Key (Public):**
1. Go to "Credentials" → "Create Credentials" → "API Key"
2. Copy the generated key
3. Click the key to edit restrictions:
   - Application restrictions: HTTP referrer
   - Website restrictions: `http://localhost:3000/*`
   - API restrictions: Maps JavaScript API, Places API
4. Save and copy this key → `NEXT_PUBLIC_GOOGLE_MAPS_KEY`

**Backend Key (Private):**
1. Create another API key
2. Restrict to:
   - Application restrictions: IP addresses (your server IPs)
   - API restrictions: Geocoding API
3. Save and copy this key → `GOOGLE_GEOCODING_KEY`

### MongoDB Setup

#### Option A: MongoDB Atlas (Cloud - Recommended)
1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account or sign in
3. Create new cluster (M0 free tier is sufficient)
4. Create database user with read/write permissions
5. Whitelist your IP address (or 0.0.0.0/0 for development)
6. Get connection string from "Connect" → "Connect your application"
7. Format: `mongodb+srv://username:password@cluster.mongodb.net/database-name`

#### Option B: Local MongoDB Installation
**Mac (with Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**
1. Download from [MongoDB Website](https://www.mongodb.com/try/download/community)
2. Run installer with default settings
3. Start MongoDB service from Services panel

**Linux (Ubuntu):**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

Test connection:
```bash
mongosh
> show databases
```

### Environment Variables (.env.local)

Create `.env.local` in project root with these values:

```env
# Google Maps & Geocoding APIs (from Google Cloud Console)
NEXT_PUBLIC_GOOGLE_MAPS_KEY=AIzaSyDxxx...your_frontend_key...
GOOGLE_GEOCODING_KEY=AIzaSyDyyy...your_backend_key...

# MongoDB Connection (from MongoDB Atlas or local)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database-name

# Frontend Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
FRONTEND_ORIGIN=http://localhost:3000
```

For production, update URLs accordingly:
```env
NEXT_PUBLIC_API_URL=https://yourdomain.com
FRONTEND_ORIGIN=https://yourdomain.com
MONGODB_URI=mongodb+srv://prod_user:prod_password@prod-cluster.mongodb.net/prod-database
```

### Database Initialization Script

Run this script to create required collections and indexes:
```bash
npx ts-node scripts/setup-db.ts
```

Expected output:
```
Connecting to MongoDB...
Connected successfully!
Creating Address collection...
✓ Addresses collection created with indexes
✓ Sample cities added to database
Database setup completed!
```

## ▶️ Running the Application

### Development Mode
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Features in development mode:
- Hot reloading on code changes
- Detailed error messages
- Source maps for debugging
- Development-only logging

### Production Build
```bash
# Create optimized production build
npm run build
# or
yarn build
# or
pnpm build

# Start production server
npm start
# or
yarn start
# or
pnpm start
```

Production features:
- Minified JavaScript/CSS
- Server-side rendering optimizations
- Caching headers
- Performance monitoring

### Testing the Application

#### Health Check
Verify the application is running:
```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00Z",
  "uptime": 12345
}
```

#### Test Address API
Test with sample user ID:
```bash
# Get all addresses for user
curl http://localhost:3000/api/user/addresses \
  -H "x-user-id: user-123"

# Create new address
curl -X POST http://localhost:3000/api/user/addresses \
  -H "Content-Type: application/json" \
  -H "x-user-id: user-123" \
  -d '{
    "fullAddress": "123 Main Street, Hyderabad 500001",
    "houseNumber": "123",
    "landmark": "Near Central Park",
    "label": "HOME",
    "cityId": "hyd",
    "cityName": "Hyderabad",
    "pincode": "500001",
    "latitude": 17.3850,
    "longitude": 78.4867
  }'
```

## 🧪 Development Workflow

### Code Structure
Main directories:
- `/app` - Next.js App Router pages and API routes
- `/components` - Reusable UI components
- `/lib` - Utility functions and helpers
- `/models` - Database models and schemas
- `/state` - Global state management
- `/types` - TypeScript type definitions

### Adding New Features
1. Create new component in `/components`
2. Add page in `/app` directory
3. Implement API route in `/app/api`
4. Update state management if needed
5. Add validation schemas in `/lib/validation.ts`

### Making Code Changes
1. Edit files in your preferred editor
2. Changes automatically reload in browser (dev mode)
3. Check terminal for compilation errors
4. Run tests if applicable

## 🔧 Troubleshooting Common Issues

### Google Maps Not Loading
1. Verify `NEXT_PUBLIC_GOOGLE_MAPS_KEY` is set
2. Check API key has correct restrictions
3. Ensure Maps JavaScript and Places APIs are enabled
4. Check browser console for specific error messages

### Database Connection Errors
1. Verify `MONGODB_URI` format and credentials
2. Check MongoDB service is running (local)
3. Confirm network access (Atlas)
4. Validate database user permissions

### API Route Issues
1. Check server console for error messages
2. Verify environment variables are loaded
3. Test routes with curl or Postman
4. Check request/response format matches documentation

### Build Failures
1. Check for TypeScript compilation errors
2. Verify all dependencies are installed
3. Clear build cache: `rm -rf .next/`
4. Reinstall dependencies if needed

## ☁️ Deployment Options

### Vercel Deployment
1. Push code to GitHub
2. Import repository in Vercel dashboard
3. Add environment variables
4. Deploy with one click

### Docker Deployment
Build Docker image:
```bash
docker build -t location-module .
docker run -p 3000:3000 location-module
```

### Traditional Hosting
1. Build production version: `npm run build`
2. Copy `.next/`, `public/`, and `package.json`
3. Install production dependencies: `npm install --production`
4. Start server: `npm start`

## 📊 Performance Monitoring

### Browser Developer Tools
- Network tab to analyze API calls
- Console for JavaScript errors
- Performance tab for load analysis
- React DevTools for component inspection

### Server Monitoring
- Response time metrics
- Database query performance
- Memory usage tracking
- Error rate monitoring

## 🔐 Security Best Practices

### Production Checklist
- [ ] Use production MongoDB cluster
- [ ] Restrict Google API keys to production domains
- [ ] Implement proper user authentication
- [ ] Add rate limiting to API routes
- [ ] Enable HTTPS
- [ ] Set secure headers
- [ ] Regular security audits

### Environment Variables
Never commit `.env.local` to version control. Use `.env.example` as template:
```env
# Development template - copy to .env.local
NEXT_PUBLIC_GOOGLE_MAPS_KEY=
GOOGLE_GEOCODING_KEY=
MONGODB_URI=
FRONTEND_ORIGIN=http://localhost:3000
```