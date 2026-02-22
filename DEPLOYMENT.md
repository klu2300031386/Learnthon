# Docker + GitHub Actions + AWS Deployment Guide

## Prerequisites
1. AWS Account
2. GitHub Account
3. Docker installed locally (for testing)

## Step 1: AWS Setup

### 1.1 Create IAM User (NOT root user)
```
1. Go to AWS IAM Console
2. Create User → "github-actions"
3. Attach policies:
   - AmazonEC2ContainerRegistryFullAccess
   - AmazonEC2FullAccess
4. Create Access Key → Save credentials
```

### 1.2 Create ECR Repositories
```bash
aws ecr create-repository --repository-name medibots-backend --region us-east-1
aws ecr create-repository --repository-name medibots-frontend --region us-east-1
```

### 1.3 Create RDS MySQL Database
```
1. Go to RDS Console
2. Create Database → MySQL 8.0
3. Free Tier: db.t3.micro
4. Database name: healthcare_rcm
5. Enable Public Access
6. Note endpoint, username, password
```

### 1.4 Launch EC2 Instance
```
1. Go to EC2 Console
2. Launch Instance → Ubuntu 22.04
3. Instance type: t2.micro
4. Create key pair → Download .pem file
5. Security Group:
   - Port 22 (SSH)
   - Port 80 (HTTP)
   - Port 5000 (Backend)
6. Launch instance
```

### 1.5 Setup EC2
```bash
# Connect to EC2
ssh -i "your-key.pem" ubuntu@your-ec2-ip

# Install Docker
sudo apt update
sudo apt install docker.io docker-compose -y
sudo usermod -aG docker ubuntu

# Create project directory
mkdir /home/ubuntu/medibots
cd /home/ubuntu/medibots

# Upload docker-compose.yml to EC2
```

## Step 2: GitHub Setup

### 2.1 Create GitHub Repository
```bash
cd C:\Users\LENOVO\Desktop\metabots
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/medibots.git
git push -u origin main
```

### 2.2 Add GitHub Secrets
```
Go to: GitHub Repo → Settings → Secrets and variables → Actions

Add these secrets:
- AWS_ACCESS_KEY_ID: (from IAM user)
- AWS_SECRET_ACCESS_KEY: (from IAM user)
- EC2_HOST: (your EC2 public IP)
- EC2_SSH_KEY: (content of your .pem file)
- DB_HOST: (RDS endpoint)
- DB_USER: admin
- DB_PASSWORD: (RDS password)
```

## Step 3: Deploy

### 3.1 Test Locally
```bash
# Build and run
docker-compose up --build

# Test
# Backend: http://localhost:5000
# Frontend: http://localhost:80
```

### 3.2 Deploy to AWS
```bash
# Push to GitHub
git add .
git commit -m "Deploy to AWS"
git push origin main

# GitHub Actions will automatically:
# 1. Build Docker images
# 2. Push to ECR
# 3. Deploy to EC2
```

## Step 4: Access Your App

```
Frontend: http://your-ec2-public-ip
Backend: http://your-ec2-public-ip:5000
```

## Environment Variables

Create `.env` file in backend-nodejs:
```
DB_HOST=your-rds-endpoint.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=your-password
DB_NAME=healthcare_rcm
PORT=5000
```

## Troubleshooting

### Check GitHub Actions
```
Go to: GitHub Repo → Actions → Check workflow status
```

### Check EC2 Logs
```bash
ssh -i "your-key.pem" ubuntu@your-ec2-ip
cd /home/ubuntu/medibots
docker-compose logs -f
```

### Check Docker Containers
```bash
docker ps
docker logs <container-id>
```

## Cost Estimate (Free Tier)
- EC2 t2.micro: Free for 12 months
- RDS db.t3.micro: Free for 12 months
- ECR: 500MB free
- **Total: $0/month (first year)**

## Security Best Practices
- ✅ Use IAM user (not root)
- ✅ Enable MFA
- ✅ Use environment variables for secrets
- ✅ Restrict Security Group rules
- ✅ Enable HTTPS (use AWS Certificate Manager)
- ✅ Regular backups

## Next Steps
1. Add custom domain (Route 53)
2. Enable HTTPS (Certificate Manager + Load Balancer)
3. Set up Auto Scaling
4. Enable CloudWatch monitoring
5. Configure RDS backups

---

**Your MediBots app will be live on AWS!** 🚀
