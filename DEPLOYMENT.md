# Deployment Guide

This guide covers various deployment options for the AI Video Dubbing application.

## Table of Contents

- [Local Deployment](#local-deployment)
- [Docker Deployment](#docker-deployment)
- [Cloud Deployment](#cloud-deployment)
- [Production Considerations](#production-considerations)

## Local Deployment

### Prerequisites
- Python 3.8+
- Node.js 18+
- FFmpeg

### Quick Start

```bash
# Run setup
./setup.sh

# Start application
./start.sh
```

### Manual Start

**Backend:**
```bash
cd backend
python3 main.py
```

**Frontend:**
```bash
cd frontend
npm run dev
```

## Docker Deployment

### Prerequisites
- Docker 20.10+
- Docker Compose 2.0+

### Using Docker Compose (Recommended)

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Individual Docker Containers

**Backend:**
```bash
docker build -f Dockerfile.backend -t ai-dubbing-backend .
docker run -p 8000:8000 -v $(pwd)/backend/uploads:/app/uploads ai-dubbing-backend
```

**Frontend:**
```bash
docker build -f Dockerfile.frontend -t ai-dubbing-frontend .
docker run -p 3000:3000 ai-dubbing-frontend
```

## Cloud Deployment

### AWS Deployment

#### EC2 Instance

1. **Launch EC2 Instance**
   - AMI: Ubuntu 22.04 LTS
   - Instance Type: t3.medium or larger
   - Storage: 50 GB+

2. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install -y python3 python3-pip nodejs npm ffmpeg
   ```

3. **Clone and Setup**
   ```bash
   git clone <your-repo>
   cd ai-video-dubbing
   ./setup.sh
   ```

4. **Configure Security Group**
   - Allow inbound: 8000 (API), 3000 (Frontend)
   - Allow outbound: All

5. **Start with PM2**
   ```bash
   npm install -g pm2
   
   # Backend
   cd backend
   pm2 start main.py --name dubbing-api --interpreter python3
   
   # Frontend
   cd ../frontend
   pm2 start npm --name dubbing-ui -- start
   
   pm2 save
   pm2 startup
   ```

#### ECS (Elastic Container Service)

1. **Push Docker Images to ECR**
   ```bash
   aws ecr create-repository --repository-name ai-dubbing-backend
   aws ecr create-repository --repository-name ai-dubbing-frontend
   
   docker tag ai-dubbing-backend:latest <account>.dkr.ecr.<region>.amazonaws.com/ai-dubbing-backend:latest
   docker push <account>.dkr.ecr.<region>.amazonaws.com/ai-dubbing-backend:latest
   ```

2. **Create ECS Task Definition**
3. **Create ECS Service**
4. **Configure Load Balancer**

### Google Cloud Platform

#### Compute Engine

Similar to AWS EC2 deployment.

#### Cloud Run

1. **Build and Push to Container Registry**
   ```bash
   gcloud builds submit --tag gcr.io/PROJECT_ID/ai-dubbing-backend
   gcloud builds submit --tag gcr.io/PROJECT_ID/ai-dubbing-frontend
   ```

2. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy ai-dubbing-backend \
     --image gcr.io/PROJECT_ID/ai-dubbing-backend \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   
   gcloud run deploy ai-dubbing-frontend \
     --image gcr.io/PROJECT_ID/ai-dubbing-frontend \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   ```

### Azure Deployment

#### Azure Container Instances

```bash
az container create \
  --resource-group myResourceGroup \
  --name ai-dubbing-backend \
  --image ai-dubbing-backend:latest \
  --dns-name-label ai-dubbing-api \
  --ports 8000
```

### DigitalOcean

#### Droplet Deployment

1. **Create Droplet**
   - Ubuntu 22.04
   - 4 GB RAM minimum
   - 50 GB storage

2. **Follow Local Deployment Steps**

#### App Platform

1. **Connect Repository**
2. **Configure Build Settings**
3. **Deploy**

## Production Considerations

### Security

1. **Environment Variables**
   ```bash
   # Never commit .env files
   # Use secrets management
   export OPENAI_API_KEY=your_key
   ```

2. **HTTPS/SSL**
   ```bash
   # Use Let's Encrypt
   sudo apt install certbot
   sudo certbot --nginx
   ```

3. **Firewall**
   ```bash
   sudo ufw allow 22
   sudo ufw allow 80
   sudo ufw allow 443
   sudo ufw enable
   ```

4. **API Rate Limiting**
   - Implement rate limiting
   - Use API keys
   - Monitor usage

### Performance

1. **Nginx Reverse Proxy**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location /api {
           proxy_pass http://localhost:8000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

2. **Load Balancing**
   - Use multiple backend instances
   - Distribute load across servers
   - Use Redis for job queue

3. **Caching**
   - Cache static assets
   - Use CDN for frontend
   - Cache API responses

### Monitoring

1. **Logging**
   ```bash
   # Use structured logging
   # Centralize logs (ELK, CloudWatch)
   ```

2. **Metrics**
   - Monitor CPU/RAM usage
   - Track processing times
   - Monitor error rates

3. **Alerts**
   - Set up alerts for failures
   - Monitor disk space
   - Track API response times

### Scaling

1. **Horizontal Scaling**
   - Multiple backend workers
   - Load balancer
   - Shared storage (S3, GCS)

2. **Vertical Scaling**
   - Increase instance size
   - Add GPU for faster processing
   - More RAM for large files

3. **Auto-scaling**
   - Configure auto-scaling groups
   - Scale based on CPU/memory
   - Scale based on queue length

### Backup

1. **Database Backups**
   - Regular status file backups
   - Backup configuration

2. **File Storage**
   - Backup uploaded videos
   - Backup processed outputs
   - Use S3/GCS for storage

### Cost Optimization

1. **Storage**
   - Clean up old files
   - Use lifecycle policies
   - Compress stored files

2. **Compute**
   - Use spot instances
   - Scale down during low usage
   - Optimize processing pipeline

3. **API Costs**
   - Cache translations
   - Batch API requests
   - Monitor API usage

## Environment Variables

### Backend (.env)

```bash
# API Keys (if needed)
OPENAI_API_KEY=your_key_here

# Storage
UPLOAD_DIR=./uploads
OUTPUT_DIR=./outputs
TEMP_DIR=./temp
STATUS_DIR=./status

# Limits
MAX_FILE_SIZE=500000000

# Server
HOST=0.0.0.0
PORT=8000
```

### Frontend (.env.local)

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Health Checks

### Backend Health Check

```bash
curl http://localhost:8000/
```

### Frontend Health Check

```bash
curl http://localhost:3000/
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Find process using port
   lsof -i :8000
   # Kill process
   kill -9 <PID>
   ```

2. **FFmpeg Not Found**
   ```bash
   # Install FFmpeg
   sudo apt install ffmpeg
   ```

3. **Out of Memory**
   - Increase instance size
   - Add swap space
   - Process smaller files

4. **Slow Processing**
   - Use GPU instance
   - Optimize video settings
   - Increase worker count

## Support

For deployment issues:
- Check logs: `docker-compose logs`
- Review documentation
- Open GitHub issue

## Next Steps

After deployment:
1. Test with sample video
2. Monitor performance
3. Set up backups
4. Configure monitoring
5. Implement security best practices
