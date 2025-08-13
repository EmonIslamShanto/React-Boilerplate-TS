# 🚀 React TypeScript Boilerplate

A complete, production-ready React 18+ boilerplate with TypeScript, featuring modern tooling and best practices.

## ✨ Features

### Core Technologies

- **React 18.2.0** - Latest React with concurrent features
- **TypeScript 5.3.2** - Full type safety with strict configuration
- **Vite 4.5.0** - Lightning-fast build tool and dev server
- **Tailwind CSS 3.3.6** - Utility-first CSS framework with dark mode support

### State Management

- **Redux Toolkit 1.9.7** - Modern Redux with simplified setup
- **RTK Query** - Powerful data fetching and caching
- **React Router 6.20.1** - Client-side routing with protected routes

### Developer Experience

- **ESLint 8.54.0** - Code linting with TypeScript support
- **Prettier 3.1.0** - Code formatting
- **Jest 29.7.0** - Testing framework
- **React Testing Library 14.1.2** - Component testing utilities
- **Husky 8.0.3** - Git hooks for code quality
- **lint-staged 15.1.0** - Run linters on staged files
- **Commitlint 18.4.3** - Conventional commit messages

### Additional Libraries

- **Luxon 3.4.4** - Modern date/time handling
- **Axios 1.6.2** - HTTP client with interceptors
- **@reduxjs/toolkit** - Redux utilities
- **dotenv** - Environment variable management

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── layout/         # Layout components (Navbar, Layout)
│   ├── ui/            # Basic UI components (Button, Input, Modal)
│   └── common/        # Common components (ErrorBoundary, ProtectedRoute)
├── features/           # Feature-based modules
│   ├── auth/          # Authentication logic
│   ├── tasks/         # Task management
│   └── theme/         # Theme management
├── pages/             # Page components
├── services/          # API services and configuration
├── store/            # Redux store configuration
├── types/            # TypeScript type definitions
├── utils/            # Utility functions and helpers
├── hooks/            # Custom React hooks
├── __tests__/        # Test files
└── __mocks__/        # Mock implementations for testing
```

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- npm 7+ or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd react-boilerplate-ts
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your configuration.

4. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

### Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

### Code Quality

- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

### Testing

- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

### Git Hooks

- `npm run prepare` - Set up Husky git hooks

## 🎯 Features Included

### Authentication System

- Login/logout functionality
- Protected routes
- Token management with automatic refresh
- Persistent login state

### Task Management (Example CRUD)

- Create, read, update, delete tasks
- Task filtering and sorting
- Local state management with Redux

### Theme System

- Light/dark mode toggle
- System preference detection
- Persistent theme state

### Error Handling

- Global error boundary
- API error handling with interceptors
- User-friendly error messages

### Testing Setup

- Component testing with React Testing Library
- Redux store testing
- Custom hook testing utilities
- Coverage reporting

## 🔧 Configuration

### TypeScript

- Strict type checking enabled
- Path mapping with `@/` prefix for `src/`
- Import organization with absolute paths

### Tailwind CSS

- Custom color palette
- Dark mode support
- Responsive design utilities
- Component-friendly configuration

### ESLint & Prettier

- TypeScript integration
- React hooks rules
- Import sorting
- Consistent code formatting

### Vite

- Fast HMR (Hot Module Replacement)
- TypeScript support
- Environment variable handling
- Optimized production builds

## 📊 Current Status

✅ **Development Server**: Running on http://localhost:3000  
✅ **Tests**: All tests passing (9/9)  
✅ **Build**: Production build successful  
✅ **Linting**: ESLint configured and working  
✅ **Git Hooks**: Husky pre-commit hooks active  
✅ **TypeScript**: Strict mode enabled with path aliases

## 🏃‍♂️ Next Steps

1. **Customize the theme** - Modify `tailwind.config.ts` for your brand colors
2. **Add your API endpoints** - Update `src/services/api.ts`
3. **Extend authentication** - Add social login, password reset, etc.
4. **Add more features** - Build upon the task management example
5. **Configure deployment** - Set up CI/CD for your hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💡 Tips

- Use `@/` prefix for absolute imports from `src/`
- Follow conventional commit messages for better change tracking
- Write tests for new components and features
- Use the provided utilities for consistent styling and functionality
- Leverage Redux Toolkit Query for API state management

---

**Happy coding!** 🎉
