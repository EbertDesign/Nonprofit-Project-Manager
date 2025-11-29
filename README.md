# ImpactOS

**The Operating System for Mission-Driven Marketing**

ImpactOS is a specialized project management and workflow platform designed specifically for nonprofit marketing teams. Unlike generic project management tools, ImpactOS understands the unique challenges of nonprofit marketing: volunteer coordination, brand compliance, stakeholder reporting, and impact measurement.

## 🎯 Problem We Solve

Nonprofit marketing directors currently juggle 12+ different platforms to manage campaigns, coordinate volunteers, maintain brand consistency, track impact, and report to stakeholders. ImpactOS consolidates these workflows into a single, purpose-built platform.

## ✨ Key Features

### Core Platform
- **Campaign Management**: Launch and track fundraising, awareness, and program campaigns
- **Task Management**: Assign work to staff, volunteers, and contractors with approval workflows
- **Volunteer Coordination**: Skills-based matching, availability tracking, and capacity management
- **Brand Asset Library**: Centralized brand assets with version control and compliance checking
- **Content Pipeline**: Manage content from ideation to publication across all channels
- **Goals & Impact Tracking**: Measure outcomes and generate grant-ready reports

### Stakeholder Portals
- **Donor Portal**: Campaign progress, impact metrics, and tax documents
- **Board Dashboard**: Executive summaries, financial health, and strategic metrics
- **Volunteer Hub**: Onboarding, training, task assignments, and recognition
- **Funder Portal**: Automated grant reports, impact stories, and compliance docs

## 🏗️ Tech Stack

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Headless UI
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js + TypeScript
- **Database**: PostgreSQL 15+
- **ORM**: Prisma
- **Authentication**: Supabase Auth
- **File Storage**: AWS S3 (or compatible)

### Infrastructure
- **Real-time**: Socket.io
- **Email**: SendGrid or similar
- **Deployment**: Docker + Docker Compose

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+
- PostgreSQL 15+
- Docker (optional, for containerized development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd impactos
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Backend
   cp backend/.env.example backend/.env
   # Edit backend/.env with your database credentials and API keys

   # Frontend
   cp frontend/.env.example frontend/.env
   # Edit frontend/.env with your API endpoint
   ```

4. **Set up the database**
   ```bash
   npm run db:migrate
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend API: http://localhost:3000
   - Frontend: http://localhost:5173

### Development Commands

```bash
# Start both frontend and backend
npm run dev

# Start backend only
npm run dev:backend

# Start frontend only
npm run dev:frontend

# Run database migrations
npm run db:migrate

# Open Prisma Studio (database GUI)
npm run db:studio

# Build for production
npm run build

# Run tests
npm run test

# Run linting
npm run lint
```

## 📁 Project Structure

```
impactos/
├── backend/              # Express.js API server
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   ├── middleware/   # Auth, validation, etc.
│   │   └── types/        # TypeScript types
│   ├── prisma/           # Database schema and migrations
│   └── package.json
│
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── stores/       # Zustand stores
│   │   ├── services/     # API clients
│   │   └── types/        # TypeScript types
│   └── package.json
│
├── shared/               # Shared code between frontend and backend
│   ├── src/
│   │   ├── types/        # Shared TypeScript types
│   │   └── utils/        # Shared utilities
│   └── package.json
│
└── package.json          # Root package.json (workspaces)
```

## 🗄️ Database Schema

ImpactOS uses 6 core databases with rich relationships:

1. **Organizations**: Multi-tenant organization management
2. **Projects & Campaigns**: Campaign planning and tracking
3. **Tasks**: Task management with assignments and workflows
4. **Collaborators**: Team members, volunteers, and contractors
5. **Content & Channels**: Content pipeline management
6. **Brand Assets**: Centralized brand library
7. **Goals & Objectives**: Impact tracking and measurement

See `backend/prisma/schema.prisma` for the complete schema.

## 🔐 Authentication & Authorization

ImpactOS uses a multi-tenant architecture with role-based access control (RBAC):

### Roles
- **Super Admin**: Platform administration
- **Org Admin**: Organization-level administration
- **Staff**: Full-time nonprofit staff
- **Volunteer**: Volunteer contributors
- **Board Member**: Board oversight and reporting access
- **Donor**: Donor portal access (read-only)
- **Funder**: Funder portal access (read-only)

### Permissions
Permissions are role-based and organization-scoped. Each user belongs to one organization and has one or more roles within that organization.

## 🎨 Design Principles

1. **Mission-First**: Impact metrics are prominently displayed throughout the platform
2. **Brand-Conscious**: Built-in brand compliance and asset management
3. **Volunteer-Friendly**: Simple, intuitive interfaces for non-technical users
4. **Stakeholder-Focused**: White-label portals for different audiences
5. **Mobile-Responsive**: Works seamlessly on all devices

## 📊 Key Workflows

### Campaign Launch Workflow
1. Campaign planning and goal setting
2. Brand review and compliance check
3. Resource allocation (staff + volunteers)
4. Content production and approval
5. Launch and impact monitoring

### Volunteer Coordination Workflow
1. Skills-based task matching
2. Availability scheduling
3. Automated onboarding
4. Task assignment and tracking
5. Recognition and appreciation

### Stakeholder Reporting Workflow
1. Automated data collection
2. Report generation (donors, board, funders)
3. Impact story compilation
4. Grant application support

## 🛣️ Roadmap

### Phase 1: Core MVP (Current)
- ✅ User authentication with org management
- ✅ Campaign creation and task management
- ✅ Basic volunteer assignment and tracking
- ✅ Simple brand asset storage
- ✅ Progress dashboards

### Phase 2: Nonprofit-Specific Features
- [ ] Stakeholder portals (donor, board views)
- [ ] Brand compliance workflows
- [ ] Impact measurement and reporting
- [ ] Grant application templates
- [ ] Volunteer skill matching

### Phase 3: Advanced Features
- [ ] Advanced analytics and predictions
- [ ] AI-powered content suggestions
- [ ] White-label customization
- [ ] Advanced integrations (CRM, fundraising platforms)
- [ ] Mobile app

## 🤝 Contributing

This is a private project currently in active development. Contribution guidelines will be added when the project is ready for external contributors.

## 📄 License

Proprietary - All rights reserved

## 🆘 Support

For questions or issues, please contact the development team.

---

Built with ❤️ for nonprofit marketing teams making the world a better place.
