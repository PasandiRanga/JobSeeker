import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    datasourceUrl: 'postgresql://postgres@localhost:5432/JobSeeker',
});

const jobs = [
    {
        title: 'Senior Frontend Engineer',
        description: 'We are looking for a Senior Frontend Engineer to join our remote team. You will be responsible for building and maintaining our web applications using React and Next.js. You\'ll collaborate with designers and backend engineers to deliver exceptional user experiences.',
        company: 'TechFlow Inc.',
        location: 'Remote - Worldwide',
        jobType: 'Full-time',
        skills: ['React', 'Next.js', 'TypeScript', 'CSS', 'GraphQL'],
    },
    {
        title: 'Backend Developer',
        description: 'Join our engineering team as a Backend Developer. You will design and implement scalable APIs, work with databases, and ensure our infrastructure meets growing demand. Experience with Node.js and PostgreSQL is essential.',
        company: 'CloudBase Systems',
        location: 'Remote - US/EU',
        jobType: 'Full-time',
        skills: ['Node.js', 'PostgreSQL', 'Docker', 'REST API', 'Redis'],
    },
    {
        title: 'Full Stack Developer',
        description: 'We need a versatile Full Stack Developer who can work across the entire stack. You will build features end-to-end, from database schema design to polished UI components. This is a great opportunity for someone who loves variety in their work.',
        company: 'StartupLab',
        location: 'Remote - Worldwide',
        jobType: 'Full-time',
        skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'Tailwind CSS'],
    },
    {
        title: 'DevOps Engineer',
        description: 'As a DevOps Engineer, you will manage our cloud infrastructure, CI/CD pipelines, and monitoring systems. You will work closely with development teams to improve deployment processes and system reliability.',
        company: 'InfraScale',
        location: 'Remote - US Only',
        jobType: 'Full-time',
        skills: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'CI/CD'],
    },
    {
        title: 'UI/UX Designer',
        description: 'We are seeking a talented UI/UX Designer to create beautiful and intuitive interfaces for our products. You will conduct user research, create wireframes and prototypes, and collaborate with engineers to bring designs to life.',
        company: 'DesignCraft Studio',
        location: 'Remote - Worldwide',
        jobType: 'Full-time',
        skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'CSS'],
    },
    {
        title: 'Data Analyst',
        description: 'Join our analytics team to help derive insights from our product data. You will create dashboards, perform statistical analysis, and present findings to stakeholders to drive data-informed decisions.',
        company: 'DataVista',
        location: 'Remote - US/EU',
        jobType: 'Full-time',
        skills: ['SQL', 'Python', 'Tableau', 'Statistics', 'Excel'],
    },
    {
        title: 'Mobile Developer (React Native)',
        description: 'Build cross-platform mobile applications using React Native. You will work on our consumer-facing app, implementing new features and ensuring smooth performance across iOS and Android devices.',
        company: 'AppForge',
        location: 'Remote - Worldwide',
        jobType: 'Full-time',
        skills: ['React Native', 'TypeScript', 'iOS', 'Android', 'REST API'],
    },
    {
        title: 'Technical Writer',
        description: 'Create clear, concise documentation for our developer platform. You will write API docs, tutorials, and guides that help developers integrate our services quickly and effectively.',
        company: 'DocuFlow',
        location: 'Remote - Worldwide',
        jobType: 'Contract',
        skills: ['Technical Writing', 'API Documentation', 'Markdown', 'Git'],
    },
    {
        title: 'QA Engineer',
        description: 'Ensure the quality of our software products through comprehensive testing strategies. You will create test plans, automate test cases, and work with developers to identify and fix bugs before they reach production.',
        company: 'QualityFirst',
        location: 'Remote - US/EU',
        jobType: 'Full-time',
        skills: ['Selenium', 'Cypress', 'Jest', 'Test Automation', 'CI/CD'],
    },
    {
        title: 'Product Manager',
        description: 'Lead the product strategy for our SaaS platform. You will work with cross-functional teams to define product roadmaps, prioritize features, and ensure we are building the right things for our users.',
        company: 'ProductScope',
        location: 'Remote - US Only',
        jobType: 'Full-time',
        skills: ['Product Strategy', 'Agile', 'User Research', 'Analytics', 'Roadmapping'],
    },
    {
        title: 'Freelance Graphic Designer',
        description: 'We need a creative Graphic Designer for various branding projects. You will design logos, marketing materials, and social media assets. This is a flexible freelance role with competitive pay.',
        company: 'BrandWave',
        location: 'Remote - Worldwide',
        jobType: 'Contract',
        skills: ['Adobe Illustrator', 'Photoshop', 'Branding', 'Typography'],
    },
    {
        title: 'Machine Learning Engineer',
        description: 'Develop and deploy machine learning models that power our recommendation engine. You will work with large datasets, experiment with different algorithms, and optimize model performance for production.',
        company: 'AI Solutions Lab',
        location: 'Remote - US/EU',
        jobType: 'Full-time',
        skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'SQL'],
    },
    {
        title: 'Customer Success Manager',
        description: 'Help our customers achieve their goals with our platform. You will onboard new clients, provide training, and act as the main point of contact for customer concerns and feature requests.',
        company: 'SuccessHub',
        location: 'Remote - US Only',
        jobType: 'Full-time',
        skills: ['Customer Relations', 'SaaS', 'Communication', 'CRM', 'Onboarding'],
    },
    {
        title: 'Part-time Content Writer',
        description: 'Write engaging blog posts, case studies, and whitepapers about technology and remote work. This is a part-time role perfect for someone who loves writing about tech trends and workplace culture.',
        company: 'RemoteVoice',
        location: 'Remote - Worldwide',
        jobType: 'Part-time',
        skills: ['Content Writing', 'SEO', 'Research', 'Blogging', 'Editing'],
    },
    {
        title: 'Security Engineer',
        description: 'Protect our systems and data from security threats. You will conduct security audits, implement security best practices, and respond to security incidents. Experience with cloud security is a plus.',
        company: 'SecureStack',
        location: 'Remote - US/EU',
        jobType: 'Full-time',
        skills: ['Cybersecurity', 'AWS Security', 'Penetration Testing', 'SIEM', 'Compliance'],
    },
    {
        title: 'WordPress Developer',
        description: 'Build and customize WordPress websites for our clients. You will create custom themes and plugins, optimize site performance, and ensure responsive designs across all devices.',
        company: 'WebCraft Agency',
        location: 'Remote - Worldwide',
        jobType: 'Contract',
        skills: ['WordPress', 'PHP', 'CSS', 'JavaScript', 'MySQL'],
    },
    {
        title: 'Scrum Master',
        description: 'Facilitate agile ceremonies and help our engineering teams deliver value continuously. You will remove impediments, coach team members on agile practices, and drive continuous improvement.',
        company: 'AgileWorks',
        location: 'Remote - US/EU',
        jobType: 'Full-time',
        skills: ['Scrum', 'Agile', 'JIRA', 'Facilitation', 'Coaching'],
    },
    {
        title: 'Part-time Social Media Manager',
        description: 'Manage our social media presence across multiple platforms. You will create content calendars, design engaging posts, and analyze performance metrics to grow our online community.',
        company: 'SocialBuzz',
        location: 'Remote - Worldwide',
        jobType: 'Part-time',
        skills: ['Social Media', 'Content Creation', 'Analytics', 'Copywriting'],
    },
    {
        title: 'Platform Engineer',
        description: 'Build and maintain our internal developer platform. You will create tools and workflows that help engineering teams ship faster, including CI/CD pipelines, infrastructure as code, and developer documentation.',
        company: 'PlatformOps',
        location: 'Remote - US Only',
        jobType: 'Full-time',
        skills: ['Kubernetes', 'Go', 'Terraform', 'AWS', 'Python'],
    },
    {
        title: 'Email Marketing Specialist',
        description: 'Design and execute email marketing campaigns that drive engagement and conversions. You will segment audiences, A/B test subject lines, and analyze campaign performance to optimize results.',
        company: 'MailForge',
        location: 'Remote - Worldwide',
        jobType: 'Part-time',
        skills: ['Email Marketing', 'HTML/CSS', 'Analytics', 'Copywriting', 'A/B Testing'],
    },
];

async function main() {
    console.log('🌱 Seeding database...');

    // Clear existing data
    await prisma.savedJob.deleteMany();
    await prisma.job.deleteMany();
    await prisma.user.deleteMany();

    // Seed jobs with staggered dates
    for (let i = 0; i < jobs.length; i++) {
        const daysAgo = jobs.length - i;
        const createdAt = new Date();
        createdAt.setDate(createdAt.getDate() - daysAgo);

        await prisma.job.create({
            data: {
                ...jobs[i],
                createdAt,
                isApproved: true,
                isPublished: true,
            },
        });
    }

    console.log(`✅ Seeded ${jobs.length} jobs successfully!`);
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
