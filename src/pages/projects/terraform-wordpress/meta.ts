import type { ProjectMeta } from '../../../data/projects'

const meta: ProjectMeta = {
  id: 'terraform-wordpress',
  title: 'Highly Available WordPress on AWS',
  hook: 'One parameterised Terraform stack that provisions a multi-AZ, auto-scaled WordPress deployment from scratch.',
  category: 'systems',
  startedAt: '2025',
  stack: [
    'Terraform',
    'AWS',
    'VPC',
    'EC2',
    'RDS',
    'EFS',
    'ALB / NLB',
    'Auto Scaling',
  ],
  links: {},
  privateSource: true,
  stages: [
    'Terraform',
    'VPC',
    'ALB',
    'WordPress ASG',
    'EFS',
    'MySQL 8.0',
  ],
}

export default meta
