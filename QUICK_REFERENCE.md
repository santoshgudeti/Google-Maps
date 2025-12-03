# Quick Reference Guide

## File Locations

\`\`\`
Address Selection = /app/address/page.tsx
Manage Addresses = /app/address/manage/page.tsx
API Endpoints = /app/api/user/addresses/
Zustand Stores = /app/state/
Components = /app/components/
MongoDB Model = /app/models/Address.ts
Validation = /app/lib/validation.ts
Styles = /app/globals.css
\`\`\`

## Common Commands

\`\`\`bash
# Development
npm run dev              # Start dev server

# Production
npm run build            # Build for production
npm start                # Start production server

# Database
npx ts-node scripts/setup-db.ts  # Initialize database

# Testing
curl http://localhost:3000/api/health  # Health check
\`\`\`

## Environment Variables

\`\`\`env
NEXT_PUBLIC_GOOGLE_MAPS_KEY=...
GOOGLE_GEOCODING_KEY=...
MONGODB_URI=...
FRONTEND_ORIGIN=http://localhost:3000
\`\`\`

## API Routes

\`\`\`
GET    /api/user/addresses
POST   /api/user/addresses
PUT    /api/user/addresses/[id]
DELETE /api/user/addresses/[id]
PUT    /api/user/addresses/[id]/default
POST   /api/geocode/reverse
GET    /api/health
\`\`\`

## Component Props

**CitySelectorModal**
\`\`\`typescript
isOpen: boolean
onClose: () => void
onSelectCity: () => void
\`\`\`

**AddressSearch**
\`\`\`typescript
onAddressSelect: (lat, lng) => void
\`\`\`

**MapWithMarker**
\`\`\`typescript
cityId?: string
\`\`\`

**AddressForm**
\`\`\`typescript
onSubmit: (data) => Promise<void>
isLoading?: boolean
\`\`\`

**SavedAddressesList**
\`\`\`typescript
onEdit?: (address) => void
onRefresh?: () => void
\`\`\`

## Zustand Store Usage

\`\`\`typescript
// City Store
import { useCityStore } from '@/app/state/cityStore';
const { selectedCity, setSelectedCity } = useCityStore();

// Address Store
import { useAddressStore } from '@/app/state/addressStore';
const { formData, setFormData, addresses } = useAddressStore();
\`\`\`

## Troubleshooting Quick Fixes

| Issue | Solution |
|-------|----------|
| Maps not loading | Check API key in .env.local |
| DB connection error | Verify MONGODB_URI and mongod running |
| Address not saving | Check form validation in browser console |
| Search not working | Verify Places API enabled in Google Cloud |
| Pincode error | Must be exactly 6 digits |

## Performance Tips

1. Lazy load Google Maps (already done)
2. Use debouncing on search (already done)
3. Cache API responses with SWR
4. Optimize database indexes
5. Use CDN for static assets

## Security Reminders

- Never commit `.env.local`
- Rotate API keys monthly
- Validate all input server-side
- Use HTTPS in production
- Implement rate limiting
- Use strong MongoDB passwords

**Quick Reference - Location & Address Module**
**December 2024**
