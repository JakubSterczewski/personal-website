import { Diagram, Notes, Panel, Prose } from '../../../components/project/body'
import ProjectPage from '../../../components/project/ProjectPage'
import meta from './meta'

export default function TerraformWordpressPage() {
  return (
    <ProjectPage {...meta}>
      <Diagram
        lines={[
          'Internet ─▶ ALB :80 ─▶ WordPress ASG  (2 AZ, CPU 60% target)',
          '                            ├──▶ EFS   /var/www/html',
          '                            └──▶ RDS   MySQL 8.0, Multi-AZ',
          'Internet ─▶ NLB :22 ─▶ Bastion ASG ─▶ private subnets',
        ]}
      />

      <Prose>
        Infrastructure as code for a production-shaped WordPress deployment. A single stack, parameterised by region and environment, builds everything from the VPC up to auto-scaled application instances — with Terraform validating both inputs and rejecting anything outside the allowed set.
      </Prose>

      <Panel title="Engineering notes">
        <Notes
          items={[
            'Custom VPC across two availability zones: public and private subnets, an internet gateway, and one NAT instance per AZ with private route tables pointing at the NAT in their own zone.',
            'Application Load Balancer in front of the WordPress ASG, which target-tracks to 60% average CPU.',
            'EFS mounted at /var/www/html across every instance, so the fleet shares one filesystem and instances stay disposable.',
            'RDS MySQL 8.0 in private subnets, Multi-AZ only in PRODUCTION; instance classes and ASG bounds switch per environment (TEST / DEVELOPER / PRODUCTION).',
            'Least-privilege security groups: WordPress accepts HTTP only from the ALB and SSH only from the bastion, the database only from the VPC CIDR, EFS only from the WordPress SG.',
            'Bastion hosts in private subnets, reached through a Network Load Balancer on TCP 22.',
          ]}
        />
      </Panel>
    </ProjectPage>
  )
}
