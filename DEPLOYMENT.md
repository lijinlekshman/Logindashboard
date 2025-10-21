# Deployment Guide

## Build Process

```bash
npm run build
```

## Deployment Solutions

### 1. **Static Hosting (Recommended)**

Upload the entire `dist/` folder contents to:

- **Netlify**: Drag & drop the `dist` folder
- **Vercel**: Connect GitHub repo or upload `dist` folder
- **GitHub Pages**: Upload to `gh-pages` branch
- **Firebase Hosting**: `firebase deploy`
- **AWS S3**: Upload `dist` contents to S3 bucket

### 2. **Server Deployment**

If using a web server (Apache/Nginx):

- Upload `dist/` contents to web root
- Configure server to serve `index.html` for all routes (SPA routing)
- Ensure `.htaccess` or server config handles client-side routing

### 3. **Common Issues Fixed**

#### ✅ **Relative Paths**

- Fixed: `base: './'` in `vite.config.ts`
- Now uses `./assets/` instead of `/assets/`

#### ✅ **SPA Routing**

- React Router needs server configuration
- All routes should serve `index.html`

#### ✅ **Build Optimization**

- Disabled sourcemaps for production
- Optimized chunk splitting

### 4. **Server Configuration Examples**

#### Apache (.htaccess)

```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

#### Nginx

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### 5. **Testing Locally**

```bash
npm run preview
# Serves built files at http://localhost:4173
```

### 6. **Environment Variables**

For production API URLs, create `.env.production`:

```
VITE_API_URL=https://your-api.com
```

## Quick Deploy Commands

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## Troubleshooting

1. **404 on refresh**: Configure server for SPA routing
2. **Assets not loading**: Check base path configuration
3. **Routing issues**: Ensure all routes serve `index.html`
4. **Build errors**: Check Node.js version (requires 20.19+)

## Current Build Output

- `dist/index.html` - Main HTML file
- `dist/assets/` - CSS and JS bundles
- `dist/vite.svg` - Favicon
