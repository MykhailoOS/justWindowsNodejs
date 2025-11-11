# JustWindows - Deployment Guide

This guide covers deploying JustWindows to various platforms.

## Prerequisites

Before deploying, ensure:
- Database is set up and accessible
- Environment variables are configured
- Application builds without errors locally

## Platform-Specific Deployment

### 1. Vercel (Recommended for Nuxt 3)

Vercel offers zero-config deployment for Nuxt applications.

#### Steps:

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Configure Environment Variables**:
Create a `vercel.json` file (optional):
```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nuxtjs",
  "env": {
    "DATABASE_URL": "@database_url",
    "JWT_ACCESS_SECRET": "@jwt_access_secret",
    "JWT_REFRESH_SECRET": "@jwt_refresh_secret"
  }
}
```

3. **Deploy**:
```bash
vercel
```

4. **Add Environment Variables** in Vercel Dashboard:
- Go to Project Settings → Environment Variables
- Add all variables from `.env`

5. **Push Schema to Database**:
```bash
npx prisma db push
```

#### Important Notes:
- Vercel Serverless functions have a 10s timeout on hobby plan
- File uploads should use external storage (AWS S3, Cloudinary)
- Consider upgrading to Pro for longer timeouts

---

### 2. Netlify

Netlify also supports Nuxt 3 with automatic deployments.

#### Steps:

1. **Create `netlify.toml`**:
```toml
[build]
  command = "npm run build"
  publish = ".output/public"
  functions = ".output/server"

[[redirects]]
  from = "/*"
  to = "/.netlify/functions/server/:splat"
  status = 200
```

2. **Install Netlify CLI**:
```bash
npm i -g netlify-cli
```

3. **Deploy**:
```bash
netlify deploy --prod
```

4. **Configure Environment Variables**:
- Go to Site Settings → Environment Variables
- Add all variables from `.env`

---

### 3. Railway

Railway offers easy deployment with built-in MySQL.

#### Steps:

1. **Create a Railway Project**:
- Visit [railway.app](https://railway.app)
- Click "New Project"
- Select "Deploy from GitHub repo"

2. **Add MySQL Service**:
- Click "New Service"
- Select "Database" → "MySQL"
- Copy the DATABASE_URL

3. **Configure Environment Variables**:
Add to your Railway service:
```
DATABASE_URL=<your-railway-mysql-url>
JWT_ACCESS_SECRET=<your-secret>
JWT_REFRESH_SECRET=<your-secret>
APP_URL=<your-railway-url>
```

4. **Deploy**:
Railway will automatically build and deploy on git push.

5. **Run Prisma Migration**:
In Railway dashboard, open terminal and run:
```bash
npx prisma db push
```

---

### 4. Docker (VPS/Cloud)

Deploy using Docker on any VPS (DigitalOcean, AWS, GCP, etc.).

#### Steps:

1. **Build Docker Image**:
```bash
docker build -t justwindows .
```

2. **Run Container**:
```bash
docker run -d \
  --name justwindows \
  -p 3000:3000 \
  -e DATABASE_URL="mysql://..." \
  -e JWT_ACCESS_SECRET="your-secret" \
  -e JWT_REFRESH_SECRET="your-secret" \
  -e APP_URL="https://yourdomain.com" \
  -v $(pwd)/storage:/app/storage \
  --restart unless-stopped \
  justwindows
```

3. **Or use Docker Compose**:
```bash
docker-compose up -d
```

4. **Set Up Nginx Reverse Proxy**:

Create `/etc/nginx/sites-available/justwindows`:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Enable site:
```bash
ln -s /etc/nginx/sites-available/justwindows /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

5. **Set Up SSL with Let's Encrypt**:
```bash
apt install certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com
```

---

### 5. PM2 (Traditional Node.js Hosting)

For VPS without Docker, use PM2.

#### Steps:

1. **Install PM2**:
```bash
npm install -g pm2
```

2. **Build Application**:
```bash
npm run build
```

3. **Create `ecosystem.config.js`**:
```javascript
module.exports = {
  apps: [{
    name: 'justwindows',
    script: './.output/server/index.mjs',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      DATABASE_URL: 'mysql://...',
      JWT_ACCESS_SECRET: 'your-secret',
      JWT_REFRESH_SECRET: 'your-secret',
      APP_URL: 'https://yourdomain.com'
    }
  }]
}
```

4. **Start with PM2**:
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

5. **Monitor**:
```bash
pm2 monit
pm2 logs justwindows
```

---

## Post-Deployment Checklist

After deploying, verify:

### ✅ Database Connection
- [ ] Tables created successfully
- [ ] Can query database
- [ ] Prisma Client generated

### ✅ Authentication
- [ ] Can register new user
- [ ] Can login
- [ ] JWT tokens working
- [ ] Cookies set correctly

### ✅ File Uploads
- [ ] Storage directory writable
- [ ] Can upload files
- [ ] Files accessible

### ✅ SEO
- [ ] Meta tags rendering correctly
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Robots.txt accessible
- [ ] Schema.org markup present

### ✅ Performance
- [ ] Pages load in < 3 seconds
- [ ] Images optimized (WebP/AVIF)
- [ ] API responses < 500ms
- [ ] No console errors

### ✅ Security
- [ ] HTTPS enabled
- [ ] Environment variables not exposed
- [ ] CORS configured correctly
- [ ] Rate limiting active
- [ ] File upload validation working

---

## Environment Variables

Required environment variables for production:

```bash
# Database
DATABASE_URL="mysql://user:password@host:3306/database"

# JWT
JWT_ACCESS_SECRET="<strong-random-secret>"
JWT_REFRESH_SECRET="<strong-random-secret>"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Email (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="JustWindows <noreply@justwindows.com>"

# App
APP_URL="https://yourdomain.com"
NODE_ENV="production"

# Upload
MAX_FILE_SIZE=2147483648
ALLOWED_FILE_EXTENSIONS="exe,msi,dmg,pkg,zip,rar,7z,iso"

# Socket.io (if using real-time features)
SOCKET_PORT=3001
```

---

## Monitoring & Maintenance

### Logging

Application logs are stored in:
- `storage/logs/` - Application logs
- PM2 logs: `pm2 logs justwindows`
- Docker logs: `docker logs justwindows`

### Database Backups

Regular backups are crucial:

```bash
# MySQL backup
mysqldump -h sql308.infinityfree.com -u if0_39948852 -p if0_39948852_just_windows > backup-$(date +%Y%m%d).sql

# Restore
mysql -h sql308.infinityfree.com -u if0_39948852 -p if0_39948852_just_windows < backup-20240101.sql
```

### Performance Monitoring

Use tools like:
- **New Relic** - Application performance
- **Sentry** - Error tracking
- **Google Analytics** - User analytics
- **Uptime Robot** - Uptime monitoring

### Updating

To update the application:

```bash
# Pull latest code
git pull origin main

# Install dependencies
npm install

# Generate Prisma Client
npx prisma generate

# Run migrations (if any)
npx prisma migrate deploy

# Build
npm run build

# Restart
pm2 restart justwindows
# or
docker-compose restart
```

---

## Troubleshooting

### Application Won't Start

1. Check logs: `pm2 logs` or `docker logs justwindows`
2. Verify DATABASE_URL is correct
3. Ensure all environment variables are set
4. Check if port 3000 is available

### Database Connection Failed

1. Verify credentials in DATABASE_URL
2. Check if IP is whitelisted
3. Test connection: `mysql -h host -u user -p`
4. Verify firewall rules

### Slow Performance

1. Enable caching
2. Optimize database queries (add indexes)
3. Use CDN for static assets
4. Enable compression
5. Upgrade server resources

### File Upload Issues

1. Check storage directory permissions
2. Verify MAX_FILE_SIZE in env
3. Check disk space
4. Validate file extensions

---

## Scaling Considerations

When your app grows:

1. **Database**: 
   - Move to managed MySQL (AWS RDS, PlanetScale)
   - Add read replicas
   - Implement connection pooling

2. **File Storage**: 
   - Use cloud storage (AWS S3, Cloudinary)
   - Implement CDN

3. **Caching**: 
   - Add Redis for session storage
   - Cache API responses
   - Use service worker for offline support

4. **Load Balancing**: 
   - Deploy multiple instances
   - Use load balancer (Nginx, AWS ELB)

5. **Real-time Features**: 
   - Separate WebSocket server
   - Use Redis for pub/sub

---

## Security Best Practices

- [ ] Use strong JWT secrets (32+ characters)
- [ ] Enable HTTPS (Let's Encrypt)
- [ ] Set secure headers (helmet.js)
- [ ] Implement rate limiting
- [ ] Regular security updates
- [ ] Database backups
- [ ] Monitor for vulnerabilities
- [ ] Use WAF (Cloudflare, AWS WAF)

---

## Support

For deployment issues:
- Check logs first
- Review this guide
- Consult Nuxt 3 deployment docs
- Reach out to platform support

## License

© 2024 JustWindows. All rights reserved.
