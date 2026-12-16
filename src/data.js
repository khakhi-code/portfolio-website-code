/* Project + DevOps data. Image paths are relative to /public/assets. */
function gallery(slug, count) {
  return Array.from({ length: count }, (_, i) => `/assets/projects/${slug}/img-${String(i + 1).padStart(2, '0')}.jpg`)
}
function images(cover, slug, count) {
  return [cover, ...gallery(slug, count)]
}

export const BRAND_LINKS = [
  {
    label: 'Kwork',
    href: 'https://kwork.com/user/swiftstudio',
    viewBox: '-0.6 0.8 7.4 11.2',
    className: 'brand-icon brand-icon--kwork',
    paths: [{ d: 'M6.198 6.087 1.9 11.283V4.435H0V1.846h6.198z', fill: '#FE7A32' }],
  },
  {
    label: 'Fiverr',
    href: 'https://www.fiverr.com/s/qbjoE2d',
    fill: '#1DBF73',
    paths: [{ d: 'M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-.85c-.546 0-.84.41-.84 1.092v2.466h-1.61v-3.558h-.684c-.547 0-.84.41-.84 1.092v2.466h-1.61v-4.874h1.61v.74c.264-.574.626-.74 1.163-.74h1.972v.74c.264-.574.625-.74 1.162-.74h.527v1.316zm-6.786 1.501h-3.359c.088.546.43.858 1.006.858.43 0 .732-.175.83-.487l1.425.4c-.351.848-1.22 1.364-2.255 1.364-1.748 0-2.549-1.355-2.549-2.515 0-1.14.703-2.505 2.45-2.505 1.856 0 2.471 1.384 2.471 2.408 0 .224-.01.37-.02.477zm-1.562-.945c-.04-.42-.342-.81-.889-.81-.508 0-.81.225-.908.81h1.797zM7.508 15.44h1.416l1.767-4.874h-1.62l-.86 2.837-.878-2.837H5.72l1.787 4.874zm-6.6 0H2.51v-3.558h1.524v3.558h1.591v-4.874H2.51v-.302c0-.332.235-.536.606-.536h.918V8.412H2.85c-1.162 0-1.943.712-1.943 1.755v.4H0v1.316h.908v3.558z' }],
  },
  {
    label: 'Upwork',
    href: 'https://www.upwork.com/freelancers/~014147de6926cd58f3?mp_source=share',
    fill: '#6FDA44',
    paths: [{ d: 'M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z' }],
  },
  {
    label: 'GitHub',
    href: 'https://github.com/khakhi-code',
    currentColor: true,
    paths: [{ d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' }],
  },
]

export const WHATSAPP_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'

export const PROJECTS = [
  {
    id: 'mehraya', kind: 'project', title: 'Mehraya', category: 'E-Commerce', cats: ['ecommerce'], year: '2026',
    tags: ['Django', 'Python', 'JavaScript', 'PostgreSQL'], mix: 'Python 32% · JavaScript 26%',
    desc: 'A premium fashion storefront engineered in Django. Editorial collection pages, category navigation and a conversion-focused product journey — with a Python-heavy backend and a JavaScript layer for the interactive bits.',
    image: '/assets/projects/mehraya.jpg', images: images('/assets/projects/mehraya.jpg', 'mehraya', 8),
    alt: 'Mehraya fashion e-commerce storefront homepage built with Django',
  },
  {
    id: 'shopistry', kind: 'project', title: 'Shopistry', category: 'E-Commerce', cats: ['ecommerce'], year: '2025',
    tags: ['Next.js', 'React', 'TypeScript'], mix: 'TypeScript 48% · JavaScript 34%',
    desc: 'A modern fashion storefront built with Next.js and React. Server-rendered catalogue pages, a crisp product detail experience and a checkout path designed to remove friction.',
    image: '/assets/projects/shopistry.jpg', images: images('/assets/projects/shopistry.jpg', 'shopistry', 1),
    alt: 'Shopistry fashion storefront homepage built with Next.js and React',
  },
  {
    id: 'grocery', kind: 'project', title: 'Grocery Store', category: 'E-Commerce', cats: ['ecommerce'], year: '2025',
    tags: ['Vue.js', 'Nuxt', 'Django', 'Payments'], mix: 'JavaScript 45% · Vue 35%',
    desc: 'A full grocery platform with category browsing, offers, a smart cart and multi-option checkout. A Vue/Nuxt frontend talks to a Django API for orders, inventory and payments.',
    image: '/assets/projects/grocery.jpg', images: images('/assets/projects/grocery.jpg', 'grocery', 10),
    alt: 'Grocery e-commerce website product listing and checkout page',
  },
  {
    id: 'autolab', kind: 'project', title: 'Autolab Sales & Service', category: 'Business', cats: ['business'], year: '2025',
    tags: ['Django', 'Python', 'PostgreSQL'], mix: 'Python 40% · JavaScript 30%',
    desc: 'An automotive service platform with service pages, an emergency call funnel and trust-building content. Built on Django with a clean content model and fast, responsive templates.',
    image: '/assets/projects/autolab.jpg', images: images('/assets/projects/autolab.jpg', 'autolab', 7),
    alt: 'Autolab Sales and Service automotive website homepage built with Django',
  },
  {
    id: 'signature-pro', kind: 'project', title: 'Signature Pro Services', category: 'Business', cats: ['business'], year: '2025',
    tags: ['Laravel', 'PHP', 'Vue.js', 'Lead Gen'], mix: 'PHP 38% · JavaScript 32%',
    desc: 'A corporate business-setup platform with a five-minute callback promise, service pages and a consultation funnel. A Laravel backend powers lead capture and routing.',
    image: '/assets/projects/signature-pro.jpg', images: images('/assets/projects/signature-pro.jpg', 'signature-pro', 10),
    alt: 'Signature Pro Services business setup website homepage with callback form',
  },
  {
    id: 'nick-wayde', kind: 'project', title: 'Nick Wayde Designs', category: 'Business', cats: ['business'], year: '2024',
    tags: ['Nuxt', 'Vue.js', 'Node.js', 'SEO'], mix: 'JavaScript 44% · Vue 30%',
    desc: 'A renovation studio site with a project gallery, process storytelling and testimonial-led trust. A Nuxt/Vue frontend keeps the gallery fast while staying easy to update.',
    image: '/assets/projects/nick-wayde.jpg', images: images('/assets/projects/nick-wayde.jpg', 'nick-wayde', 13),
    alt: 'Nick Wayde Designs renovation studio website with project gallery',
  },
  {
    id: 'closure', kind: 'project', title: 'Closure', category: 'Business', cats: ['business'], year: '2024',
    tags: ['Next.js', 'React', 'TypeScript'], mix: 'TypeScript 42% · React 34%',
    desc: 'An estate-closure platform with clear product flows and a calm, trustworthy visual tone. A typed Next.js frontend makes sensitive information easy to understand.',
    image: '/assets/projects/closure.jpg', images: images('/assets/projects/closure.jpg', 'closure', 6),
    alt: 'Closure estate closure services website homepage',
  },
  {
    id: 'hilma', kind: 'project', title: 'Hilma Biocare', category: 'Business', cats: ['business'], year: '2024',
    tags: ['Django', 'Python', 'React', 'Branding'], mix: 'Python 38% · JavaScript 30%',
    desc: 'A high-impact supplement brand site with bold product storytelling, a React interaction layer and a Django content backend built around trust and clarity.',
    image: '/assets/projects/hilma.jpg', images: images('/assets/projects/hilma.jpg', 'hilma', 6),
    alt: 'Hilma Biocare supplement brand website homepage',
  },
  {
    id: 'studify', kind: 'project', title: 'The Studify', category: 'Platforms', cats: ['platform'], year: '2025',
    tags: ['Next.js', 'React', 'Node.js'], mix: 'TypeScript 45% · Node 28%',
    desc: 'An education platform with services, an about section and WhatsApp lead capture. A Next.js frontend with a lightweight Node service keeps enquiries instant.',
    image: '/assets/projects/studify.jpg', images: images('/assets/projects/studify.jpg', 'studify', 7),
    alt: 'The Studify online learning platform website homepage',
  },
  {
    id: 'timeortaste', kind: 'project', title: 'TimeorTaste', category: 'Platforms', cats: ['platform'], year: '2024',
    tags: ['Nuxt', 'Vue.js', 'PostgreSQL'], mix: 'JavaScript 40% · Vue 32%',
    desc: 'A food content platform with recipe taxonomy, popular posts and rich editorial layouts. Nuxt and Vue keep browsing fast while the recipe data stays structured.',
    image: '/assets/projects/timeortaste.jpg', images: images('/assets/projects/timeortaste.jpg', 'timeortaste', 6),
    alt: 'TimeorTaste food recipe blog homepage with popular posts',
  },
  {
    id: 'quiz', kind: 'project', title: 'Quiz Website', category: 'Platforms', cats: ['platform'], year: '2024',
    tags: ['React', 'Next.js', 'TypeScript'], mix: 'TypeScript 46% · React 30%',
    desc: 'An interactive quiz experience with a step-by-step personalisation flow, clear progress feedback and tailored results — engineered as a typed React application.',
    image: '/assets/projects/quiz.jpg', images: images('/assets/projects/quiz.jpg', 'quiz', 10),
    alt: 'Interactive quiz website personalisation question screen',
  },
  {
    id: 'wordpress', kind: 'project', title: 'WordPress Portfolio', category: 'CMS', cats: ['cms'], year: '2024',
    tags: ['WordPress', 'Headless CMS', 'PHP'], mix: 'PHP 40% · JavaScript 28%',
    desc: 'A small collection of content-managed sites with custom themes and reusable blocks, so clients can edit their own pages confidently. The only CMS build in this selection.',
    image: '/assets/projects/wordpress.jpg', images: images('/assets/projects/wordpress.jpg', 'wordpress', 3),
    alt: 'WordPress content-managed website portfolio',
  },
]

export const DEVOPS = [
  {
    id: 'devops-tier1', kind: 'devops', title: 'High Availability 3-Tier Web App', category: 'AWS Architecture', year: '2025',
    tags: ['AWS', 'Terraform', 'EC2', 'RDS', 'Route 53'], mix: 'Multi-AZ · Auto Scaling · HTTPS',
    desc: 'Deployed a secure, highly available three-tier web application on AWS: load balancing, auto-scaling, Multi-AZ RDS and security groups for zero-downtime infrastructure as code.',
    image: '/assets/devops/tier1.jpg', images: ['/assets/devops/tier1.jpg'],
    alt: 'High availability 3-tier AWS architecture diagram',
  },
  {
    id: 'devops-cicd', kind: 'devops', title: 'CI/CD Pipeline with Blue/Green Deploy', category: 'Automation', year: '2025',
    tags: ['CodePipeline', 'CodeBuild', 'CodeDeploy', 'CloudWatch'], mix: 'Zero downtime · Auto rollback',
    desc: 'Built an end-to-end CI/CD pipeline with AWS CodePipeline that automates build, test and zero-downtime blue/green deployment, with CloudWatch monitoring and automatic rollback.',
    image: '/assets/devops/cicd.jpg', images: ['/assets/devops/cicd.jpg'],
    alt: 'CI/CD blue-green deployment pipeline diagram',
  },
  {
    id: 'devops-eks', kind: 'devops', title: 'Microservices on Kubernetes (EKS)', category: 'Containers', year: '2025',
    tags: ['Kubernetes', 'Docker', 'Helm', 'Prometheus', 'Grafana'], mix: 'Helm charts · HPA · ECR',
    desc: 'Containerised a microservices application and deployed it to Amazon EKS with NGINX ingress, ConfigMaps, secrets, horizontal pod autoscaling and Helm-based management.',
    image: '/assets/devops/eks.jpg', images: ['/assets/devops/eks.jpg'],
    alt: 'Microservices deployment on Kubernetes EKS diagram',
  },
  {
    id: 'devops-terraform', kind: 'devops', title: 'Automated Infrastructure with Terraform', category: 'Infrastructure as Code', year: '2025',
    tags: ['Terraform', 'AWS', 'S3', 'DynamoDB', 'IAM'], mix: 'Remote state · State locking',
    desc: 'Provisioned reusable AWS infrastructure with Terraform — VPC, subnets, EC2, RDS, S3 and IAM roles — with remote state in S3 and state locking via DynamoDB.',
    image: '/assets/devops/terraform.jpg', images: ['/assets/devops/terraform.jpg'],
    alt: 'Automated infrastructure with Terraform diagram',
  },
  {
    id: 'devops-monitoring', kind: 'devops', title: 'Monitoring & Logging with ELK + Prometheus', category: 'Observability', year: '2025',
    tags: ['Prometheus', 'Grafana', 'ELK', 'Fluentbeat'], mix: 'Real-time metrics · Central logs',
    desc: 'Implemented a full observability stack: Prometheus metrics, Grafana dashboards, centralised logs with Elasticsearch/Logstash/Kibana and proactive Alertmanager routing.',
    image: '/assets/devops/monitoring.jpg', images: ['/assets/devops/monitoring.jpg'],
    alt: 'Monitoring and logging with ELK and Prometheus diagram',
  },
  {
    id: 'devops-disaster-recovery', kind: 'devops', title: 'Disaster Recovery & Backup Automation', category: 'Resilience', year: '2025',
    tags: ['AWS', 'Route 53', 'S3', 'Lambda', 'CloudFormation'], mix: 'Automated failover · Tested restore',
    desc: 'Built a resilient disaster-recovery setup with Route 53 health checks and failover, scheduled Lambda snapshots into a versioned S3 vault, a warm RDS standby in a second region and repeatable CloudFormation restores.',
    image: '/assets/devops/disaster-recovery.svg', images: ['/assets/devops/disaster-recovery.svg'],
    alt: 'Disaster recovery and backup automation architecture diagram',
  },
]

export const ALL_ITEMS = [...PROJECTS, ...DEVOPS]

export const LIVE_SITES = [
  { url: 'https://tuvsmat.com/', name: 'tuvsmat.com', note: 'Materials & supply marketplace', letter: 'T', hue: 18, image: '/assets/live/tuvsmat.jpg' },
  { url: 'https://eliteod.com/', name: 'eliteod.com', note: 'Premium service brand website', letter: 'E', hue: 210, image: '/assets/live/eliteod.jpg' },
  { url: 'https://samplethis.com/', name: 'samplethis.com', note: 'Product sampling platform', letter: 'S', hue: 280, image: '/assets/live/samplethis.jpg' },
  { url: 'https://aparavi.com/', name: 'aparavi.com', note: 'Learning & education platform', letter: 'A', hue: 145, image: '/assets/live/aparavi.jpg' },
  { url: 'https://www.ivani.com/', name: 'ivani.com', note: 'Corporate brand website', letter: 'I', hue: 330, image: '/assets/live/ivani.jpg' },
  { url: 'https://www.worldnomads.com/row/travel-insurance', name: 'worldnomads.com', note: 'Travel insurance landing experience', letter: 'W', hue: 195, image: '/assets/live/worldnomads.jpg' },
  { url: 'https://ecoguardians.ae/', name: 'ecoguardians.ae', note: 'Sustainability consultancy site', letter: 'E', hue: 110, image: '/assets/live/ecoguardians.jpg' },
  { url: 'https://brain-based-sales.com/', name: 'brain-based-sales.com', note: 'Sales training & consulting site', letter: 'B', hue: 250, image: '/assets/live/brain-based-sales.jpg' },
]

