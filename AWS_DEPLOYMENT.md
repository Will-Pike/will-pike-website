# AWS Deployment Guide

## Prerequisites
- AWS Account
- Domain name (will-pike.com)
- AWS CLI installed and configured
- Basic knowledge of AWS services

---

## Option 1: AWS Amplify (Recommended for Beginners)

### Advantages
✅ Easiest deployment
✅ Automatic CI/CD from GitHub
✅ Built-in SSL certificate
✅ Global CDN
✅ Auto-scaling

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/will-pike-portfolio.git
   git push -u origin main
   ```

2. **Deploy with Amplify**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Connect your GitHub repository
   - Build settings (auto-detected):
     ```yaml
     version: 1
     applications:
       - frontend:
           phases:
             preBuild:
               commands:
                 - cd client
                 - npm install
             build:
               commands:
                 - npm run build
           artifacts:
             baseDirectory: client/build
             files:
               - '**/*'
           cache:
             paths:
               - node_modules/**/*
       - backend:
           phases:
             preBuild:
               commands:
                 - npm install
             build:
               commands:
                 - echo "Backend build complete"
           artifacts:
             baseDirectory: /
             files:
               - server/**/*
               - package.json
     ```

3. **Configure Environment Variables**
   - In Amplify Console → Environment variables
   - Add: `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO`, `NODE_ENV=production`

4. **Setup Custom Domain**
   - In Amplify → Domain management
   - Add will-pike.com
   - AWS provides SSL certificate automatically

### Estimated Cost
- Free tier: $0/month for first 12 months
- After free tier: ~$15-30/month

---

## Option 2: EC2 + Nginx (Full Control)

### Advantages
✅ Complete control over server
✅ Cost-effective for single server
✅ SSH access for debugging
✅ Can run multiple services

### Steps

1. **Launch EC2 Instance**
   - AMI: Ubuntu Server 22.04 LTS
   - Instance type: t2.micro (free tier) or t3.small
   - Configure security group:
     - SSH (22) - Your IP
     - HTTP (80) - 0.0.0.0/0
     - HTTPS (443) - 0.0.0.0/0
     - Custom TCP (5000) - Localhost only

2. **Connect and Setup Server**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js 18
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install Nginx
   sudo apt install nginx -y
   
   # Install PM2 (process manager)
   sudo npm install -g pm2
   ```

3. **Deploy Application**
   ```bash
   # Clone repository
   git clone https://github.com/yourusername/will-pike-portfolio.git
   cd will-pike-portfolio
   
   # Install dependencies
   npm run install-all
   
   # Create .env file
   nano .env
   # Add your environment variables
   
   # Build frontend
   npm run build
   
   # Start backend with PM2
   pm2 start server/index.js --name will-pike-api
   pm2 startup
   pm2 save
   ```

4. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/will-pike
   ```
   
   Add configuration:
   ```nginx
   server {
       listen 80;
       server_name will-pike.com www.will-pike.com;
   
       # Frontend
       location / {
           root /home/ubuntu/will-pike-portfolio/client/build;
           try_files $uri $uri/ /index.html;
       }
   
       # Backend API
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   
   Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/will-pike /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

5. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx -y
   sudo certbot --nginx -d will-pike.com -d www.will-pike.com
   ```

6. **Point Domain to EC2**
   - Get EC2 Elastic IP
   - In domain registrar, add A records:
     - `@` → EC2 Elastic IP
     - `www` → EC2 Elastic IP

### Estimated Cost
- t2.micro (free tier): $0/month for 12 months
- t3.small: ~$15/month
- Elastic IP: Free while instance running

---

## Option 3: S3 + CloudFront + Lambda (Serverless)

### Advantages
✅ Highly scalable
✅ Pay only for usage
✅ Global CDN
✅ No server management

### Steps

#### Frontend (S3 + CloudFront)

1. **Build React App**
   ```bash
   cd client
   npm run build
   ```

2. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://will-pike-portfolio
   aws s3 sync build/ s3://will-pike-portfolio --delete
   ```

3. **Configure S3 for Static Website**
   - Enable static website hosting
   - Set index document: `index.html`
   - Set error document: `index.html`
   - Make bucket public (with policy)

4. **Create CloudFront Distribution**
   - Origin: S3 bucket
   - Redirect HTTP to HTTPS
   - Add will-pike.com as alternate domain
   - Request SSL certificate in ACM (us-east-1)

#### Backend (Lambda + API Gateway)

1. **Prepare Lambda Functions**
   ```bash
   # Install production dependencies
   npm install --production
   
   # Create deployment package
   zip -r function.zip server/ node_modules/ package.json
   ```

2. **Deploy to Lambda**
   - Create Lambda function (Node.js 18)
   - Upload function.zip
   - Set handler: `server/index.handler`
   - Add environment variables
   - Configure API Gateway trigger

3. **Configure API Gateway**
   - Create REST API
   - Add routes: /api/contact, /api/projects
   - Enable CORS
   - Deploy to stage (prod)

### Estimated Cost
- Very low: ~$1-5/month for small traffic
- Scales automatically with usage

---

## Option 4: Elastic Beanstalk (Balanced)

### Advantages
✅ Easy deployment
✅ Auto-scaling
✅ Load balancing
✅ Health monitoring

### Steps

1. **Install EB CLI**
   ```bash
   pip install awsebcli
   ```

2. **Initialize Application**
   ```bash
   eb init -p node.js-18 will-pike-portfolio
   ```

3. **Create Environment**
   ```bash
   eb create will-pike-prod
   ```

4. **Configure Environment Variables**
   ```bash
   eb setenv EMAIL_USER=your-email@gmail.com EMAIL_PASS=your-password NODE_ENV=production
   ```

5. **Deploy**
   ```bash
   eb deploy
   ```

6. **Setup Domain**
   ```bash
   # Get EB URL
   eb status
   
   # Add CNAME in DNS:
   # will-pike.com → your-eb-url.elasticbeanstalk.com
   ```

### Estimated Cost
- Single instance: ~$25-40/month
- Load balanced: ~$50-80/month

---

## Post-Deployment Checklist

- [ ] Test contact form
- [ ] Verify all links work
- [ ] Check mobile responsiveness
- [ ] Test in multiple browsers
- [ ] Setup Google Analytics
- [ ] Add sitemap.xml
- [ ] Configure robots.txt
- [ ] Test SSL certificate
- [ ] Setup monitoring (CloudWatch)
- [ ] Configure backups
- [ ] Test error pages
- [ ] Verify API rate limiting

---

## Domain Configuration (Route 53)

1. **Transfer or Create Hosted Zone**
   - Go to Route 53
   - Create hosted zone for will-pike.com

2. **Add Records**
   ```
   A Record:
   Name: @
   Type: A
   Value: [Your server IP or Alias to CloudFront/ALB]
   
   A Record:
   Name: www
   Type: A
   Value: [Your server IP or Alias to CloudFront/ALB]
   
   MX Records (if using email):
   Add your email provider's MX records
   ```

---

## Monitoring & Maintenance

### CloudWatch Alarms
- CPU utilization > 80%
- Memory usage > 80%
- HTTP 5xx errors
- Contact form failures

### Backup Strategy
- Database: Daily automated backups
- Code: GitHub repository
- Configuration: Store in AWS Systems Manager Parameter Store

### Updates
```bash
# Pull latest changes
git pull origin main

# Install dependencies
npm install

# Rebuild frontend
npm run build

# Restart backend (if using PM2)
pm2 restart will-pike-api

# Or redeploy (if using Amplify/EB)
# Automatic on git push
```

---

## Troubleshooting

### Contact Form Not Working
- Check email credentials in .env
- Verify security group allows outbound SMTP (port 587)
- Check CloudWatch logs for errors

### 404 on Refresh
- Ensure your server/CDN is configured to serve index.html for all routes
- Nginx: `try_files $uri $uri/ /index.html;`
- S3: Set error document to index.html

### CORS Errors
- Verify CLIENT_URL in .env matches frontend URL
- Check API Gateway CORS settings (if using Lambda)

---

## Cost Optimization Tips

1. Use CloudFront caching to reduce origin requests
2. Compress images before uploading
3. Enable gzip compression
4. Use S3 lifecycle policies for old assets
5. Monitor CloudWatch to right-size instances
6. Use Reserved Instances for long-term savings (if using EC2)

---

## Security Best Practices

- ✅ Always use HTTPS
- ✅ Keep dependencies updated (`npm audit fix`)
- ✅ Use strong passwords for email and AWS
- ✅ Enable MFA on AWS account
- ✅ Use IAM roles instead of access keys
- ✅ Implement rate limiting
- ✅ Sanitize all user inputs
- ✅ Keep .env out of version control
- ✅ Regular security scans
- ✅ Monitor AWS CloudTrail logs
