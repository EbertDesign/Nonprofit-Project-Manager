# ImpactOS Development Guide

## Quick Start

### Prerequisites
- Node.js 18+ and npm 9+
- PostgreSQL 15+ (or use Docker)
- Git

### Option 1: Local Development (without Docker)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**

   Backend:
   ```bash
   cp backend/.env.example backend/.env
   ```

   Edit `backend/.env` and update:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `JWT_SECRET` - A secure random string
   - Other configuration as needed

   Frontend:
   ```bash
   cp frontend/.env.example frontend/.env
   ```

   Edit `frontend/.env` if needed (defaults should work for local dev)

3. **Set up the database**
   ```bash
   cd backend
   npx prisma migrate dev --name init
   npx prisma generate
   cd ..
   ```

4. **Start development servers**

   In one terminal:
   ```bash
   npm run dev
   ```

   Or run separately:
   ```bash
   # Terminal 1 - Backend
   npm run dev:backend

   # Terminal 2 - Frontend
   npm run dev:frontend
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000
   - API Health Check: http://localhost:3000/health

### Option 2: Docker Development

1. **Start all services**
   ```bash
   docker-compose up
   ```

2. **Run database migrations**
   ```bash
   docker-compose exec backend npx prisma migrate dev --name init
   ```

3. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000
   - PostgreSQL: localhost:5432

4. **Stop services**
   ```bash
   docker-compose down
   ```

## Project Structure

```
impactos/
├── backend/              # Express.js API
│   ├── src/
│   │   ├── controllers/  # Route handlers
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Auth, validation, etc.
│   │   ├── config/       # Database, etc.
│   │   ├── utils/        # Helper functions
│   │   └── index.ts      # Entry point
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   └── package.json
│
├── frontend/             # React app
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── stores/       # Zustand stores
│   │   ├── services/     # API clients
│   │   ├── types/        # TypeScript types
│   │   └── App.tsx       # Root component
│   └── package.json
│
└── package.json          # Root workspace config
```

## Development Workflow

### Database Changes

1. **Modify the Prisma schema**
   ```bash
   # Edit backend/prisma/schema.prisma
   ```

2. **Create and apply migration**
   ```bash
   cd backend
   npx prisma migrate dev --name describe_your_change
   ```

3. **Regenerate Prisma Client**
   ```bash
   npx prisma generate
   ```

4. **View database in Prisma Studio**
   ```bash
   npm run db:studio
   ```

### API Development

1. **Add new routes** in `backend/src/routes/`
2. **Add controllers** in `backend/src/controllers/`
3. **Test endpoints** using:
   - Postman/Insomnia
   - curl
   - Frontend integration

### Frontend Development

1. **Add new pages** in `frontend/src/pages/`
2. **Add components** in `frontend/src/components/`
3. **Add API calls** in `frontend/src/services/`
4. **Update types** in `frontend/src/types/`

## Useful Commands

### Backend
```bash
npm run dev:backend        # Start dev server
npm run build:backend      # Build for production
npm run db:migrate         # Run migrations
npm run db:studio          # Open Prisma Studio
npm run db:seed            # Seed database
```

### Frontend
```bash
npm run dev:frontend       # Start dev server
npm run build:frontend     # Build for production
```

### Database
```bash
# Reset database (WARNING: deletes all data)
cd backend
npx prisma migrate reset

# View migrations
npx prisma migrate status

# Generate Prisma Client
npx prisma generate
```

## API Documentation

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "organizationName": "My Nonprofit",
  "organizationSlug": "my-nonprofit"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Protected Endpoints

All other endpoints require authentication. Include the JWT token in the Authorization header:

```http
Authorization: Bearer <your-jwt-token>
```

### Campaigns
- `GET /api/campaigns` - List all campaigns
- `POST /api/campaigns` - Create campaign
- `GET /api/campaigns/:id` - Get campaign details
- `PATCH /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign

### Tasks
- `GET /api/tasks` - List all tasks
- `GET /api/tasks/my-tasks` - Get my assigned tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task details
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Collaborators
- `GET /api/collaborators` - List all collaborators
- `GET /api/collaborators/:id` - Get collaborator details
- `PATCH /api/collaborators/:id` - Update collaborator

### Content
- `GET /api/content` - List all content
- `POST /api/content` - Create content
- `GET /api/content/:id` - Get content details
- `PATCH /api/content/:id` - Update content
- `DELETE /api/content/:id` - Delete content

### Brand Assets
- `GET /api/brand-assets` - List all assets
- `POST /api/brand-assets` - Create asset
- `GET /api/brand-assets/:id` - Get asset details
- `PATCH /api/brand-assets/:id` - Update asset
- `DELETE /api/brand-assets/:id` - Delete asset

### Goals
- `GET /api/goals` - List all goals
- `POST /api/goals` - Create goal
- `GET /api/goals/:id` - Get goal details
- `PATCH /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal

## Testing

### Manual Testing Flow

1. **Register an account**
   - Go to http://localhost:5173/register
   - Create organization and user

2. **Create a campaign**
   - Navigate to Campaigns
   - Click "New Campaign"
   - Fill in details

3. **Add tasks to campaign**
   - Navigate to Tasks
   - Create tasks linked to campaign

4. **Invite collaborators**
   - This requires additional users
   - Register additional accounts for testing

## Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
psql -U postgres -l

# Reset database connection
cd backend
npx prisma migrate reset
```

### Port Already in Use
```bash
# Find and kill process on port 3000 (backend)
lsof -ti:3000 | xargs kill -9

# Find and kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules backend/node_modules frontend/node_modules
npm install
```

### Prisma Client Out of Sync
```bash
cd backend
npx prisma generate
```

## Next Steps

### Phase 2 Features to Implement
1. **Stakeholder Portals**
   - Donor dashboard
   - Board member portal
   - Volunteer hub
   - Funder reports

2. **Advanced Workflows**
   - Brand compliance approval flow
   - Multi-step task workflows
   - Automated notifications

3. **Integrations**
   - Email service (SendGrid)
   - File storage (AWS S3)
   - CRM integration
   - Calendar integration

4. **Analytics**
   - Campaign performance metrics
   - Volunteer engagement analytics
   - Impact reporting

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## Support

For issues or questions, please check:
- README.md for project overview
- This file for development help
- GitHub issues for bug reports
