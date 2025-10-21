# React Login App

A modern, responsive login page built with React, TypeScript, and Tailwind CSS. This application provides multiple login options including email/password authentication and social login integrations.

## Features

- **Modern UI Design**: Clean, professional login interface with gradient background
- **Multiple Login Options**:
  - Email/Password authentication
  - Google OAuth integration
  - GitHub OAuth integration
  - Microsoft OAuth integration
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **TypeScript Support**: Full type safety and IntelliSense support
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Form Validation**: Built-in form validation and user feedback
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

## Tech Stack

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing and optimization

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd react-login-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## Project Structure

```
src/
├── App.tsx          # Main application component with login logic
├── index.css        # Global styles with Tailwind directives
├── main.tsx         # Application entry point
└── assets/          # Static assets and images
```

## Login Options

### Email/Password Login

- Email validation
- Password field with show/hide toggle
- Remember me checkbox
- Forgot password link

### Social Login

- Google OAuth integration
- GitHub OAuth integration
- Microsoft OAuth integration
- Customizable social login buttons

## Customization

### Styling

The application uses Tailwind CSS for styling. You can customize the appearance by:

1. Modifying Tailwind classes in components
2. Extending the theme in `tailwind.config.js`
3. Adding custom CSS in `src/index.css`

### Adding New Login Providers

To add additional social login providers:

1. Add the provider to the `loginMethod` type in `App.tsx`
2. Create a new tab button in the login method selector
3. Add the provider's authentication logic in `handleSocialLogin`

### Environment Variables

Create a `.env` file for environment-specific configurations:

```env
VITE_API_URL=your_api_url
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GITHUB_CLIENT_ID=your_github_client_id
VITE_MICROSOFT_CLIENT_ID=your_microsoft_client_id
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you have any questions or need help with the project, please open an issue on GitHub.
