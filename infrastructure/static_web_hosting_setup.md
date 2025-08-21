# Static Web Hosting Environment Setup

## Overview
This document describes the setup of the static web hosting environment for the calculator application.

## Hosting Platform
- AWS S3 bucket configured for static website hosting.
- CloudFront CDN distribution for global content delivery and HTTPS.

## Setup Steps
1. Create an S3 bucket with a unique name.
2. Enable static website hosting on the bucket.
3. Configure bucket policy to allow public read access.
4. Create a CloudFront distribution with the S3 bucket as the origin.
5. Configure SSL certificate for HTTPS using AWS Certificate Manager.
6. Set up DNS records to point to the CloudFront distribution.

## Security Considerations
- Restrict bucket access to CloudFront origin only.
- Use HTTPS to encrypt data in transit.

## Automation
- Use Infrastructure as Code (IaC) tools like AWS CloudFormation or Terraform for repeatable setup.

---

*Document created as part of task DO-SD-001.*
