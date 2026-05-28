# Bryan Omondi Portfolio - Launch Checklist

## ✅ Setup Complete When All Done

### Frontend
- [ ] Installed Node.js & npm
- [ ] Created React project with Vite
- [ ] Installed dependencies (npm install)
- [ ] Added portfolio component (portfolio-bryan-fullstack.jsx)
- [ ] Created .env file with API_URL
- [ ] Tested locally (npm run dev)
- [ ] Contact form works and sends data

### Backend
- [ ] Created backend folder
- [ ] Installed dependencies (npm install)
- [ ] Added server.js code
- [ ] Created .env file with:
  - [ ] PORT=5000
  - [ ] MONGODB_URI (local or Atlas)
  - [ ] EMAIL_USER (Gmail)
  - [ ] EMAIL_APP_PASSWORD (from Gmail account)
- [ ] Tested locally (npm run dev)
- [ ] Can access http://localhost:5000/api/health

### Database
- [ ] MongoDB set up:
  - [ ] Local MongoDB OR
  - [ ] MongoDB Atlas cluster created
- [ ] Connection string works
- [ ] Database accessible

### Email
- [ ] Gmail account ready
- [ ] App password generated (from myaccount.google.com/apppasswords)
- [ ] Tested sending email
- [ ] Confirmation email works

### Testing
- [ ] Frontend running on localhost:5173
- [ ] Backend running on localhost:5000
- [ ] Contact form fills and submits
- [ ] Email received in Gmail inbox
- [ ] Confirmation email sent to user
- [ ] No console errors
- [ ] No CORS errors
- [ ] Mobile responsive works
- [ ] All links clickable
- [ ] Dark mode displays correctly

---

## 🚀 Deployment Phase

### Deploy Backend First
- [ ] Push code to GitHub
- [ ] Create Vercel account
- [ ] Import GitHub repo as backend
- [ ] Add environment variables in Vercel:
  - [ ] MONGODB_URI
  - [ ] EMAIL_USER
  - [ ] EMAIL_APP_PASSWORD
  - [ ] NODE_ENV=production
- [ ] Deploy to Vercel
- [ ] Get backend URL (e.g., https://bryan-backend.vercel.app)
- [ ] Test API endpoint: https://bryan-backend.vercel.app/api/health

### Deploy Frontend
- [ ] Update REACT_APP_API_URL to backend URL
- [ ] Push to GitHub
- [ ] Import to Vercel
- [ ] Add environment variables:
  - [ ] REACT_APP_API_URL=https://your-backend.vercel.app/api
- [ ] Deploy to Vercel
- [ ] Get frontend URL (e.g., https://bryan-portfolio.vercel.app)
- [ ] Test contact form sends data

### Domain Setup
- [ ] Buy custom domain (~$12/year):
  - [ ] bryanomondi.com (recommended) OR
  - [ ] alternative domain
- [ ] Add domain to Vercel
- [ ] Update DNS records (detailed in Vercel)
- [ ] Wait 24-48 hours for propagation
- [ ] Test on custom domain

### Go Live
- [ ] Test everything on production URL
- [ ] Contact form works
- [ ] Emails send
- [ ] Mobile responsive
- [ ] No errors
- [ ] Share portfolio URL

---

## 📊 Post-Launch

### Analytics
- [ ] Set up Google Analytics
- [ ] Track contact form submissions
- [ ] Monitor traffic sources
- [ ] Check conversion rate

### Monitoring
- [ ] Setup Vercel alerts
- [ ] Monitor email delivery
- [ ] Check database size
- [ ] Review submissions regularly

### Maintenance
- [ ] Check inbox for submissions
- [ ] Respond to inquiries within 24 hours
- [ ] Update portfolio quarterly
- [ ] Monitor uptime
- [ ] Backup database regularly

---

## 🔧 Troubleshooting

### Contact Form Not Working
- [ ] Check backend is running
- [ ] Check API_URL in frontend .env
- [ ] Check CORS is enabled in backend
- [ ] Check browser console for errors
- [ ] Test API directly: curl http://localhost:5000/api/health

### Emails Not Sending
- [ ] Check Gmail app password is correct
- [ ] Verify EMAIL_USER is correct
- [ ] Check email hasn't been blocked
- [ ] Verify MongoDB is saving contacts
- [ ] Check server logs for errors

### Database Connection Failed
- [ ] Verify MongoDB is running (if local)
- [ ] Check MONGODB_URI is correct
- [ ] Check network allows MongoDB access (Atlas)
- [ ] Test connection string separately

### CORS Error
- [ ] Verify backend has cors() enabled
- [ ] Check frontend API_URL matches backend
- [ ] Clear browser cache
- [ ] Test from incognito window

---

## 📋 Files Checklist

### Frontend
- [ ] portfolio-bryan-fullstack.jsx
- [ ] package.json (frontend-package.json content)
- [ ] tailwind.config.js
- [ ] .env (from .env.example-frontend)
- [ ] index.html (Vite default)
- [ ] src/App.jsx (contains portfolio)
- [ ] vite.config.js (Vite default)

### Backend
- [ ] server.js
- [ ] package.json (backend-package.json content)
- [ ] .env (from .env.example-backend)
- [ ] .gitignore (add .env)

### Documentation
- [ ] BRYAN_FULLSTACK_SETUP.md
- [ ] This checklist

---

## ✨ Success Indicators

You'll know it's working when:

✅ Contact form submits
✅ Email received at bryanomondi27@gmail.com
✅ Confirmation email sent to user's email
✅ Data shows in MongoDB
✅ No errors in console or server logs
✅ Mobile displays perfectly
✅ Links are all clickable
✅ Page loads in under 3 seconds

---

## 🎯 Launch Timeline

**Day 1**: Setup & Local Testing (2-3 hours)
- Install, configure, test locally
- Make sure everything works

**Day 2**: Deploy to Production (1-2 hours)
- Push to GitHub
- Deploy to Vercel (frontend + backend)
- Get URLs

**Day 3**: Domain & Go Live (30 min - 24 hours)
- Buy domain
- Point to Vercel
- Wait for DNS propagation
- Test on custom domain

**Day 4+**: Launch & Monitor
- Announce portfolio
- Share on LinkedIn
- Respond to inquiries
- Monitor analytics

---

## 📞 Quick Reference

### Important URLs
- **Local Frontend**: http://localhost:5173
- **Local Backend**: http://localhost:5000
- **Gmail App Passwords**: https://myaccount.google.com/apppasswords
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Vercel Dashboard**: https://vercel.com/dashboard

### Important Commands
```bash
# Frontend
npm create vite@latest . -- --template react
npm install
npm run dev

# Backend
npm install
npm run dev

# Build for production
npm run build
```

### Test Endpoints
```bash
# Health check
curl http://localhost:5000/api/health

# Analytics
curl http://localhost:5000/api/analytics

# Contacts
curl http://localhost:5000/api/contacts
```

---

## ✅ Final Check

Before declaring launch complete:

- [ ] Frontend loads in under 3 seconds
- [ ] Contact form is visible and accessible
- [ ] Form validation works
- [ ] Submit button responds
- [ ] Success message appears
- [ ] Email received (both to Bryan and user)
- [ ] Data in MongoDB
- [ ] Mobile version perfect
- [ ] All social links work
- [ ] No console errors
- [ ] No 404s
- [ ] HTTPS working (Vercel auto)
- [ ] Analytics set up

---

## 🎉 Congratulations!

Your full-stack portfolio is live and ready to convert leads into clients.

Now:
1. Share the URL everywhere
2. Add to LinkedIn, GitHub, email signature
3. Wait for inquiries to roll in
4. Respond within 24 hours

Good luck, Bryan! 🚀
