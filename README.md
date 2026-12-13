# 🚀 AWS Three-Tier Web Application

A full-stack web application deployed on **Amazon Web Services (AWS)** using a three-tier architecture with React, Node.js, Express, and Amazon RDS MySQL.

The project demonstrates AWS networking, compute, database deployment, load balancing, application hosting, and frontend-backend integration.

## 🏗️ AWS Architecture

**AWS Region:** Asia Pacific (Mumbai) – `ap-south-1`

![AWS Three-Tier Architecture](Screenshots/Architecture/AWS-Three-Tier-Web-Application-Architecture.png)

### Architecture Overview

The application uses three logical tiers:

1. **Presentation Tier:** React frontend hosted on an Amazon EC2 instance using Nginx.
2. **Application Tier:** Node.js and Express backend hosted on two private EC2 instances behind an internal Application Load Balancer.
3. **Database Tier:** Amazon RDS for MySQL hosted in private database subnets.

The infrastructure is deployed inside a custom VPC across two Availability Zones.

## ☁️ AWS Services Used

| AWS Service | Purpose |
|---|---|
| Amazon VPC | Isolated network environment |
| Public Subnets | Frontend and NAT Gateway placement |
| Private Subnets | Backend and database isolation |
| Amazon EC2 | Frontend and backend compute |
| Application Load Balancer | Distributes backend requests |
| Auto Scaling Group | Manages backend EC2 instances |
| Launch Template | Backend instance configuration |
| Amazon RDS MySQL | Relational database |
| Amazon S3 | Stores deployment artifacts |
| Internet Gateway | Internet connectivity |
| NAT Gateway | Outbound internet access for private resources |
| IAM | Instance permissions and access management |
| Security Groups | Network traffic control |

## 🛠️ Technologies Used

- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Web Server:** Nginx
- **Cloud Platform:** AWS
- **Version Control:** Git and GitHub
- **Operating System:** Amazon Linux 2023

## 🌐 Network Architecture

The project uses a custom VPC with the following subnet configuration:

| Subnet Type | Quantity | Purpose |
|---|---:|---|
| Public Subnets | 2 | Frontend and NAT Gateways |
| Private Application Subnets | 2 | Backend EC2 instances |
| Private Database Subnets | 2 | Database subnet group |

The network spans two Availability Zones for improved availability.

## ⚙️ Project Development Steps

### 1. GitHub Repository Setup
- Created the GitHub repository.
- Organized frontend, backend, and database application code.
- Configured Git and `.gitignore` files.

### 2. VPC and Networking
- Created a custom VPC.
- Created two public and four private subnets.
- Attached an Internet Gateway.
- Configured public and private route tables.
- Created NAT Gateways for private subnet outbound connectivity.

### 3. Database Setup
- Created an Amazon RDS MySQL database.
- Configured database security groups.
- Created the application database.
- Connected the backend application to MySQL.

### 4. Backend Deployment
- Configured backend EC2 instances in private subnets.
- Installed Node.js and required dependencies.
- Deployed the Express application.
- Configured the backend application as a systemd service.
- Created an internal Application Load Balancer.
- Configured the target group and health checks.
- Configured an Auto Scaling Group with a Launch Template.

### 5. S3 Deployment
- Created an Amazon S3 deployment bucket.
- Uploaded backend deployment artifacts.
- Used S3 for application deployment.

### 6. Frontend Deployment
- Built the React application.
- Deployed the frontend on a public EC2 instance.
- Configured Nginx to serve the React production build.
- Configured Nginx as a reverse proxy for backend API requests.

### 7. Application Integration and Testing
- Connected React frontend to the backend API.
- Connected the backend to Amazon RDS MySQL.
- Tested API health endpoints.
- Tested transaction creation and retrieval.
- Verified backend target health and load balancing.

## 📸 Project Screenshots

### 1. GitHub Repository

![GitHub Repository](Screenshots/01-github/s01-github-repository.png)

![Application Code Uploaded](Screenshots/01-github/s02-application-code-uploaded.png)

![Application Source Structure](Screenshots/01-github/s03-application-source-structure.png)

### 2. AWS Networking

![VPC Created](Screenshots/03-networking/s07-vpc-created.png)

![Six Subnets Created](Screenshots/03-networking/s08-six-subnets-created.png)

![Internet Gateway](Screenshots/03-networking/s09-internet-gateway-attached.png)

![Public Route Table](Screenshots/03-networking/s10-public-route.png)

![NAT Gateway 1a](Screenshots/03-networking/s12-nat-gateway-1a.png)

![NAT Gateway 1b](Screenshots/03-networking/s13-nat-gateway-1b.png)

### 3. Database

![RDS Database Created](Screenshots/04-database/s17-rds-database-created.png)

![Database Security Group](Screenshots/04-database/s18-database-security-group.png)

### 4. Backend Deployment

![Backend Health Check](Screenshots/05-backend/s05-backend-health-check.png)

![Internal Application Load Balancer](Screenshots/05-backend/s19-app-private-alb-active.png)

![S3 Deployment Bucket](Screenshots/05-backend/s20-s3-deployment-bucket-created.png)

![Backend ZIP Uploaded](Screenshots/05-backend/s21-backend-zip-uploaded.png)

![Launch Template](Screenshots/05-backend/s22-app-tier-launch-template.png)

![Auto Scaling Group](Screenshots/05-backend/s23-app-tier-asg-created.png)

### 5. Frontend and Application Testing

![Frontend Homepage](Screenshots/06-frontend/01-Frontend-Website-Homepage.png)

![Database Demo](Screenshots/06-frontend/02-Frontend-Database-Demo.png)

![Backend API Health](Screenshots/06-frontend/03-Frontend-Backend-API-Health.png)

![Healthy Target Group](Screenshots/06-frontend/04-Backend-Target-Group-Healthy.png)

![Frontend EC2 IAM Role](Screenshots/06-frontend/Frontend-EC2-IAM-Role-Attached.png)

![React Build Success](Screenshots/06-frontend/s04-react-build-success.png)

## 🔗 API Endpoints

The backend exposes the following API functionality:

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/health` | GET | Check backend API health |
| `/api/transactions` | GET | Retrieve transactions |
| `/api/transactions` | POST | Create a transaction |

The frontend communicates with the backend through the Nginx reverse proxy.

## 📂 Project Folder Structure

```text
aws-three-tier-web-app/
│
├── application-code/
│   ├── app-tier/
│   │   ├── DbConfig.js
│   │   ├── TransactionService.js
│   │   ├── index.js
│   │   └── package.json
│   │
│   ├── web-tier/
│   │   ├── public/
│   │   ├── src/
│   │   ├── package.json
│   │   └── package-lock.json
│   │
│   └── database/
│
├── Screenshots/
│   ├── 01-github/
│   ├── 03-networking/
│   ├── 04-database/
│   ├── 05-backend/
│   ├── 06-frontend/
│   └── Architecture/
│       └── AWS-Three-Tier-Architecture.png
│
├── Documentation/
│
├── Demo Video/
│   └── AWS-Three-Tier-Web-Application-Demo.mp4
│
├── .gitignore
└── README.md
```

## 🎥 Project Demo

Watch the application running:

[▶️ Watch AWS Three-Tier Web Application Demo](Demo%20Video/AWS-Three-Tier-Web-Application-Demo.mp4)

## 🔐 Security Considerations

- Backend EC2 instances are deployed in private subnets.
- Database resources are isolated in private subnets.
- Security Groups control communication between application tiers.
- IAM roles provide permissions to AWS resources.
- Database credentials and environment files should not be committed to GitHub.
- Deployment artifacts are stored in Amazon S3.

## 🎯 Key Learning Outcomes

Through this project, I gained practical experience in:

- Building and configuring AWS VPC networking.
- Working with public and private subnets.
- Deploying applications on Amazon EC2.
- Configuring Application Load Balancers and Auto Scaling Groups.
- Deploying and connecting Amazon RDS MySQL.
- Using Amazon S3 for deployment artifacts.
- Configuring Nginx as a web server and reverse proxy.
- Integrating React, Node.js, Express, and MySQL.
- Troubleshooting cloud infrastructure and application connectivity.
- Managing project source code using Git and GitHub.

## ✅ Project Status

**Development and application testing completed.**

This project was built as a hands-on Cloud and DevOps learning project to understand the practical deployment of a scalable three-tier web application on AWS.

---

**Developed as a Cloud & DevOps Project | AWS Mumbai Region (`ap-south-1`)**
