const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
    datasourceUrl: 'postgresql://postgres@localhost:5432/JobSeeker',
});

const companies = [
    {
        name: 'Vercel',
        description: 'Vercel is the platform for frontend developers, providing the speed and reliability innovators need to create at the moment of inspiration.',
        mission: 'To enable the world to ship the best products.',
        culture: 'Fast-paced, developer-first culture that values shipping quality software quickly. Remote-first with async communication.',
        website: 'https://vercel.com',
        size: '500-1000',
        founded: 2015,
        techStack: ['Next.js', 'React', 'TypeScript', 'Go', 'Rust', 'PostgreSQL'],
        benefits: ['Unlimited PTO', 'Health Insurance', 'Home Office Stipend', 'Learning Budget', 'Stock Options'],
        industry: 'Developer Tools',
        headquarters: 'San Francisco, CA',
        logo: null,
    },
    {
        name: 'Stripe',
        description: 'Stripe is a financial infrastructure platform for businesses. Millions of companies use Stripe to accept payments and grow revenue.',
        mission: 'To increase the GDP of the internet.',
        culture: 'Intellectually curious, rigorous, and user-focused. Values clear writing and deep technical work.',
        website: 'https://stripe.com',
        size: '5000-10000',
        founded: 2010,
        techStack: ['Ruby', 'Java', 'Go', 'React', 'TypeScript', 'Scala'],
        benefits: ['Competitive Salary', 'Equity', 'Health/Dental/Vision', '401k Match', 'Wellness Stipend', 'Parental Leave'],
        industry: 'Fintech',
        headquarters: 'San Francisco, CA',
        logo: null,
    },
    {
        name: 'GitLab',
        description: 'GitLab is the most comprehensive AI-powered DevSecOps platform for software innovation.',
        mission: 'Everyone can contribute.',
        culture: 'All-remote since inception. Strong emphasis on transparency, documentation, and async communication.',
        website: 'https://gitlab.com',
        size: '1000-5000',
        founded: 2011,
        techStack: ['Ruby on Rails', 'Go', 'Vue.js', 'PostgreSQL', 'Redis', 'GraphQL'],
        benefits: ['All-Remote', 'Unlimited PTO', 'Equity', 'Growth Budget', 'Home Office Allowance', 'Coworking Space'],
        industry: 'Developer Tools',
        headquarters: 'Remote (Global)',
        logo: null,
    },
    {
        name: 'Notion',
        description: 'Notion is the connected workspace where better, faster work happens. It is the all-in-one workspace for notes, docs, wikis, and project management.',
        mission: 'Make toolmaking ubiquitous.',
        culture: 'Craft-oriented team that deeply cares about user experience and product quality.',
        website: 'https://notion.so',
        size: '500-1000',
        founded: 2013,
        techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Kotlin'],
        benefits: ['Flexible PTO', 'Health Benefits', 'Lunch Stipend', 'Learning Budget', 'Wellness Allowance'],
        industry: 'Productivity',
        headquarters: 'San Francisco, CA',
        logo: null,
    },
    {
        name: 'Figma',
        description: 'Figma is the leading collaborative design tool for building meaningful products. It connects everyone in the design process.',
        mission: 'Make design accessible to all.',
        culture: 'Collaborative, design-driven culture that values creativity and good communication.',
        website: 'https://figma.com',
        size: '1000-5000',
        founded: 2012,
        techStack: ['TypeScript', 'C++', 'WebAssembly', 'React', 'Node.js', 'Rust'],
        benefits: ['Health/Dental/Vision', 'Equity', 'PTO', 'Home Office Setup', 'Professional Development'],
        industry: 'Design Tools',
        headquarters: 'San Francisco, CA',
        logo: null,
    },
    {
        name: 'Shopify',
        description: 'Shopify is a leading global commerce company powering millions of businesses worldwide.',
        mission: 'Making commerce better for everyone.',
        culture: 'Digital by default. Entrepreneurial, fast-moving, and focused on merchant success.',
        website: 'https://shopify.com',
        size: '10000+',
        founded: 2006,
        techStack: ['Ruby on Rails', 'React', 'TypeScript', 'Go', 'MySQL', 'GraphQL'],
        benefits: ['Flexible PTO', 'Equity', 'Health Benefits', 'Home Office Allowance', 'Surf Office'],
        industry: 'E-Commerce',
        headquarters: 'Ottawa, Canada',
        logo: null,
    },
    {
        name: 'Supabase',
        description: 'Supabase is an open source Firebase alternative. It provides a Postgres database, authentication, instant APIs, edge functions, and storage.',
        mission: 'Build in a weekend, scale to millions.',
        culture: 'Open source first, remote friendly, developer-focused. Values speed and simplicity.',
        website: 'https://supabase.com',
        size: '100-500',
        founded: 2020,
        techStack: ['PostgreSQL', 'TypeScript', 'Elixir', 'Go', 'React', 'Deno'],
        benefits: ['Remote-First', 'Equity', 'Unlimited PTO', 'Learning Stipend', 'Home Office Budget'],
        industry: 'Developer Tools',
        headquarters: 'Remote (Global)',
        logo: null,
    },
    {
        name: 'Linear',
        description: 'Linear is the issue tracking tool that streamlines software projects, sprints, tasks, and bug tracking.',
        mission: 'Streamline software development.',
        culture: 'Quality and craft-obsessed. Small, senior, high-performance team.',
        website: 'https://linear.app',
        size: '50-100',
        founded: 2019,
        techStack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis'],
        benefits: ['Remote-First', 'Equity', 'Health Benefits', 'Home Office Budget', 'Offsites'],
        industry: 'Developer Tools',
        headquarters: 'Remote (Global)',
        logo: null,
    },
    {
        name: 'Automattic',
        description: 'Automattic is the company behind WordPress.com, WooCommerce, Tumblr, and more. We build products for the open web.',
        mission: 'Democratize publishing.',
        culture: 'Fully distributed since day one. Communication through internal blogs (P2). Deep focus on autonomy.',
        website: 'https://automattic.com',
        size: '1000-5000',
        founded: 2005,
        techStack: ['PHP', 'JavaScript', 'React', 'Node.js', 'MySQL', 'WordPress'],
        benefits: ['Open Vacation', 'Home Office Setup', 'Coworking Allowance', 'Professional Growth', 'Sabbatical'],
        industry: 'Media & Publishing',
        headquarters: 'Remote (Global)',
        logo: null,
    },
    {
        name: 'Zapier',
        description: 'Zapier lets you connect your apps and automate workflows. Build custom automations without code.',
        mission: 'Make automation work for everyone.',
        culture: '100% remote. Async-first communication with strong documentation culture.',
        website: 'https://zapier.com',
        size: '500-1000',
        founded: 2011,
        techStack: ['Python', 'Django', 'React', 'Node.js', 'PostgreSQL', 'AWS'],
        benefits: ['Remote-First', 'Unlimited PTO', 'Equity', 'Health Benefits', 'Learning Budget', 'Profit Sharing'],
        industry: 'Automation',
        headquarters: 'Remote (Global)',
        logo: null,
    },
    {
        name: 'Doist',
        description: 'Doist builds productivity tools like Todoist and Twist. We build tools for remote teams to work with purpose.',
        mission: 'Help people achieve more productive and fulfilling lives.',
        culture: 'Async remote work. Deep work focused. No meetings culture. Work-life balance emphasis.',
        website: 'https://doist.com',
        size: '50-100',
        founded: 2007,
        techStack: ['Python', 'TypeScript', 'React', 'Kotlin', 'Swift', 'PostgreSQL'],
        benefits: ['Remote-First', '40-Day PTO', 'Equity', 'Health Budget', 'Coworking Allowance', 'Sabbatical'],
        industry: 'Productivity',
        headquarters: 'Remote (Global)',
        logo: null,
    },
    {
        name: 'Buffer',
        description: 'Buffer is a suite of social media tools for brands, agencies, and individuals to grow on social media.',
        mission: 'Build a better social media experience.',
        culture: 'Fully remote and transparent. Open salaries, open equity, radical transparency.',
        website: 'https://buffer.com',
        size: '50-100',
        founded: 2010,
        techStack: ['Node.js', 'React', 'MongoDB', 'Python', 'Go', 'AWS'],
        benefits: ['4-Day Work Week', 'Transparent Salary', 'Health Insurance', 'Home Office Budget', 'Retreat Offsites'],
        industry: 'Social Media',
        headquarters: 'Remote (Global)',
        logo: null,
    },
    {
        name: 'PostHog',
        description: 'PostHog is an open-source product analytics platform. Build better products with data-driven insights.',
        mission: 'Increase the number of successful products in the world.',
        culture: 'All-remote, open source, handbook-first. Strong engineering-led culture.',
        website: 'https://posthog.com',
        size: '50-100',
        founded: 2020,
        techStack: ['Python', 'Django', 'TypeScript', 'React', 'ClickHouse', 'PostgreSQL'],
        benefits: ['Remote-First', 'Unlimited PTO', 'Equity', '$200/month Coworking', 'Learning Budget'],
        industry: 'Analytics',
        headquarters: 'Remote (Global)',
        logo: null,
    },
    {
        name: 'Loom',
        description: 'Loom is a video messaging platform that helps you get your message across through shareable video.',
        mission: 'Empower everyone at work to communicate more effectively.',
        culture: 'Remote-first, async communication through video. Emphasis on clarity and speed.',
        website: 'https://loom.com',
        size: '200-500',
        founded: 2015,
        techStack: ['TypeScript', 'React', 'Ruby on Rails', 'Go', 'PostgreSQL', 'AWS'],
        benefits: ['Flexible PTO', 'Health Benefits', 'Equity', 'Home Office Setup', 'Wellness Stipend'],
        industry: 'Communication',
        headquarters: 'San Francisco, CA',
        logo: null,
    },
    {
        name: 'Railway',
        description: 'Railway is a deployment platform where you can provision infrastructure, develop with that infrastructure locally, and then deploy to the cloud.',
        mission: 'Bring back the joy of programming.',
        culture: 'Small, tight-knit team. Developer-experience obsessed. Ship fast, iterate faster.',
        website: 'https://railway.app',
        size: '10-50',
        founded: 2020,
        techStack: ['TypeScript', 'Rust', 'Go', 'React', 'PostgreSQL', 'Kubernetes'],
        benefits: ['Remote-First', 'Equity', 'Unlimited PTO', 'Hardware Budget', 'Team Retreats'],
        industry: 'Developer Tools',
        headquarters: 'San Francisco, CA',
        logo: null,
    },
];

const jobsData = [
    // Vercel Jobs
    { title: 'Senior Frontend Engineer', company: 'Vercel', companyIdx: 0, description: 'Build and improve our next-generation frontend development platform. Work on Next.js, our deployment infrastructure, and developer experience tools. You will collaborate with a world-class team to shape the future of web development.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['React', 'Next.js', 'TypeScript', 'CSS', 'Node.js'], salary: '$150K - $200K', salaryMin: 150000, salaryMax: 200000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://vercel.com/careers' },
    { title: 'DevRel Engineer', company: 'Vercel', companyIdx: 0, description: 'Create compelling content, demos, and sample applications that showcase the power of the Vercel platform. Engage with the developer community through talks, tutorials, and open source contributions.', location: 'Remote (US)', jobType: 'Full-time', skills: ['Next.js', 'Technical Writing', 'Public Speaking', 'React', 'JavaScript'], salary: '$130K - $170K', salaryMin: 130000, salaryMax: 170000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: false, experienceLevel: 'MID', category: 'Developer Relations', applyUrl: 'https://vercel.com/careers' },
    { title: 'Product Designer', company: 'Vercel', companyIdx: 0, description: 'Design intuitive and beautiful interfaces for the Vercel dashboard and developer tools. Work closely with engineering and product to deliver pixel-perfect designs.', location: 'Remote (US/EU)', jobType: 'Full-time', skills: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping', 'CSS'], salary: '$140K - $180K', salaryMin: 140000, salaryMax: 180000, currency: 'USD', timezone: 'US/EU Timezones', visaSponsorship: true, experienceLevel: 'SENIOR', category: 'Design', applyUrl: 'https://vercel.com/careers' },

    // Stripe Jobs
    { title: 'Backend Engineer — Payments', company: 'Stripe', companyIdx: 1, description: 'Build and scale the financial infrastructure that powers millions of businesses. Design highly available payment processing systems that handle billions in transactions. Work on API design, distributed systems, and financial compliance.', location: 'Remote (US)', jobType: 'Full-time', skills: ['Ruby', 'Java', 'Distributed Systems', 'API Design', 'PostgreSQL'], salary: '$170K - $250K', salaryMin: 170000, salaryMax: 250000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: true, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://stripe.com/jobs' },
    { title: 'Machine Learning Engineer', company: 'Stripe', companyIdx: 1, description: 'Develop ML models for fraud detection, risk assessment, and revenue optimization. Work with large-scale data pipelines and real-time inference systems.', location: 'Remote (US)', jobType: 'Full-time', skills: ['Python', 'TensorFlow', 'Machine Learning', 'Data Engineering', 'SQL'], salary: '$190K - $270K', salaryMin: 190000, salaryMax: 270000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: true, experienceLevel: 'SENIOR', category: 'Data & ML', applyUrl: 'https://stripe.com/jobs' },

    // GitLab Jobs
    { title: 'Senior Fullstack Engineer — Plan', company: 'GitLab', companyIdx: 2, description: 'Work on project planning features including issues, boards, milestones, and epics. Build features used by millions of developers worldwide in a fully remote, async-first environment.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Ruby on Rails', 'Vue.js', 'PostgreSQL', 'GraphQL', 'Git'], salary: '$120K - $180K', salaryMin: 120000, salaryMax: 180000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://about.gitlab.com/jobs' },
    { title: 'Technical Writer', company: 'GitLab', companyIdx: 2, description: 'Create and maintain technical documentation for GitLab product features. Collaborate with engineering teams to ensure accurate, comprehensive, and user-friendly documentation.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Technical Writing', 'Markdown', 'Git', 'Ruby', 'Documentation'], salary: '$90K - $130K', salaryMin: 90000, salaryMax: 130000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Content', applyUrl: 'https://about.gitlab.com/jobs' },

    // Notion Jobs
    { title: 'iOS Engineer', company: 'Notion', companyIdx: 3, description: 'Build the Notion iOS app used by millions. Work on performance, offline sync, and rich text editing on mobile. Collaborate closely with the design team on craft-quality user experiences.', location: 'Remote (US)', jobType: 'Full-time', skills: ['Swift', 'iOS', 'UIKit', 'SwiftUI', 'Core Data'], salary: '$160K - $220K', salaryMin: 160000, salaryMax: 220000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: true, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://notion.so/careers' },
    { title: 'Data Analyst', company: 'Notion', companyIdx: 3, description: 'Drive data-informed product decisions. Analyze user behavior, run A/B experiments, and build dashboards. Partner with product managers and engineers.', location: 'Remote (US)', jobType: 'Full-time', skills: ['SQL', 'Python', 'Data Analysis', 'Statistics', 'Tableau'], salary: '$120K - $160K', salaryMin: 120000, salaryMax: 160000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: false, experienceLevel: 'MID', category: 'Data & ML', applyUrl: 'https://notion.so/careers' },

    // Figma Jobs
    { title: 'Staff Engineer — Rendering', company: 'Figma', companyIdx: 4, description: 'Work on Figma\'s rendering engine. Optimize WebGL and WebAssembly performance for real-time collaborative design. Push the boundaries of what\'s possible in the browser.', location: 'Remote (US)', jobType: 'Full-time', skills: ['C++', 'WebAssembly', 'WebGL', 'TypeScript', 'Performance'], salary: '$200K - $300K', salaryMin: 200000, salaryMax: 300000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: true, experienceLevel: 'LEAD', category: 'Engineering', applyUrl: 'https://figma.com/careers' },
    { title: 'Product Manager — Collaboration', company: 'Figma', companyIdx: 4, description: 'Define the future of real-time collaboration in design tools. Work with engineering and design to ship features that delight millions of designers.', location: 'Remote (US/EU)', jobType: 'Full-time', skills: ['Product Management', 'UX Research', 'Data Analysis', 'Agile', 'Design Tools'], salary: '$160K - $220K', salaryMin: 160000, salaryMax: 220000, currency: 'USD', timezone: 'US/EU Timezones', visaSponsorship: true, experienceLevel: 'SENIOR', category: 'Product', applyUrl: 'https://figma.com/careers' },

    // Shopify Jobs
    { title: 'Senior React Native Developer', company: 'Shopify', companyIdx: 5, description: 'Build the Shop app used by millions of consumers. Create smooth, performant mobile experiences for shopping, order tracking, and product discovery.', location: 'Remote (Americas)', jobType: 'Full-time', skills: ['React Native', 'TypeScript', 'iOS', 'Android', 'GraphQL'], salary: '$140K - $190K', salaryMin: 140000, salaryMax: 190000, currency: 'USD', timezone: 'Americas', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://shopify.com/careers' },
    { title: 'UX Researcher', company: 'Shopify', companyIdx: 5, description: 'Conduct qualitative and quantitative research to inform product decisions. Lead usability studies, surveys, and data analysis to improve the merchant experience.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['UX Research', 'User Interviews', 'Data Analysis', 'Figma', 'Survey Design'], salary: '$110K - $150K', salaryMin: 110000, salaryMax: 150000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Design', applyUrl: 'https://shopify.com/careers' },

    // Supabase Jobs
    { title: 'Fullstack Engineer — Dashboard', company: 'Supabase', companyIdx: 6, description: 'Build the Supabase Studio dashboard. Work on the SQL editor, database management UI, and real-time features. Open source contributions are a plus.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Node.js'], salary: '$130K - $180K', salaryMin: 130000, salaryMax: 180000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Engineering', applyUrl: 'https://supabase.com/careers' },
    { title: 'Developer Advocate', company: 'Supabase', companyIdx: 6, description: 'Create technical content, sample apps, and tutorials for the Supabase platform. Engage with the open source community and represent Supabase at conferences.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['JavaScript', 'PostgreSQL', 'Technical Writing', 'Video Production', 'Open Source'], salary: '$100K - $140K', salaryMin: 100000, salaryMax: 140000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Developer Relations', applyUrl: 'https://supabase.com/careers' },

    // Linear Jobs
    { title: 'Product Engineer', company: 'Linear', companyIdx: 7, description: 'Work on building the best issue tracking tool. Ship features end-to-end from database to pixel-perfect UI. Strong focus on performance and craft.', location: 'Remote (US/EU)', jobType: 'Full-time', skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'CSS'], salary: '$160K - $210K', salaryMin: 160000, salaryMax: 210000, currency: 'USD', timezone: 'US/EU Timezones', visaSponsorship: true, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://linear.app/careers' },

    // Automattic Jobs
    { title: 'WordPress Core Developer', company: 'Automattic', companyIdx: 8, description: 'Contribute to WordPress core, the CMS powering 40% of the web. Work on PHP backend, REST API, and block editor. Fully distributed team.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['PHP', 'JavaScript', 'React', 'MySQL', 'WordPress'], salary: '$100K - $170K', salaryMin: 100000, salaryMax: 170000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Engineering', applyUrl: 'https://automattic.com/work-with-us' },
    { title: 'WooCommerce Engineer', company: 'Automattic', companyIdx: 8, description: 'Build and improve WooCommerce, the most popular open-source e-commerce platform. Work on payments, shipping, and merchant tools.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['PHP', 'React', 'WooCommerce', 'REST API', 'MySQL'], salary: '$110K - $160K', salaryMin: 110000, salaryMax: 160000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Engineering', applyUrl: 'https://automattic.com/work-with-us' },
    { title: 'Customer Support — Happiness Engineer', company: 'Automattic', companyIdx: 8, description: 'Help WordPress.com users solve problems and build amazing websites. Troubleshoot technical issues, write support documentation, and improve the user experience.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['WordPress', 'Customer Support', 'HTML/CSS', 'Technical Writing', 'Communication'], salary: '$60K - $100K', salaryMin: 60000, salaryMax: 100000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'ENTRY', category: 'Customer Support', applyUrl: 'https://automattic.com/work-with-us' },

    // Zapier Jobs
    { title: 'Senior Backend Engineer — Platform', company: 'Zapier', companyIdx: 9, description: 'Build the core automation platform powering millions of workflows. Work on event-driven systems, API integrations, and high-throughput data pipelines.', location: 'Remote (Americas)', jobType: 'Full-time', skills: ['Python', 'Django', 'PostgreSQL', 'AWS', 'Distributed Systems'], salary: '$150K - $200K', salaryMin: 150000, salaryMax: 200000, currency: 'USD', timezone: 'Americas', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://zapier.com/jobs' },
    { title: 'Growth Marketing Manager', company: 'Zapier', companyIdx: 9, description: 'Drive user acquisition and retention through data-driven marketing campaigns. Own SEO, content marketing, and paid acquisition channels.', location: 'Remote (Americas)', jobType: 'Full-time', skills: ['Growth Marketing', 'SEO', 'Analytics', 'Content Strategy', 'Paid Acquisition'], salary: '$120K - $160K', salaryMin: 120000, salaryMax: 160000, currency: 'USD', timezone: 'Americas', visaSponsorship: false, experienceLevel: 'MID', category: 'Marketing', applyUrl: 'https://zapier.com/jobs' },

    // Doist Jobs
    { title: 'Android Developer', company: 'Doist', companyIdx: 10, description: 'Build the Todoist Android app. Focus on offline-first architecture, smooth animations, and delightful UX. We value quality over speed.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Kotlin', 'Android', 'Jetpack Compose', 'Room', 'Coroutines'], salary: '$80K - $130K', salaryMin: 80000, salaryMax: 130000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Engineering', applyUrl: 'https://doist.com/careers' },
    { title: 'QA Engineer', company: 'Doist', companyIdx: 10, description: 'Ensure the quality of Todoist and Twist across platforms. Design test strategies, write automated tests, and maintain testing infrastructure.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Test Automation', 'Selenium', 'Python', 'CI/CD', 'Manual Testing'], salary: '$70K - $110K', salaryMin: 70000, salaryMax: 110000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Engineering', applyUrl: 'https://doist.com/careers' },

    // Buffer Jobs
    { title: 'Senior Product Designer', company: 'Buffer', companyIdx: 11, description: 'Design social media management tools used by millions. Work on publishing, analytics, and engagement features. 4-day work week!', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping', 'User Research'], salary: '$120K - $160K', salaryMin: 120000, salaryMax: 160000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Design', applyUrl: 'https://buffer.com/journey' },
    { title: 'Data Engineer', company: 'Buffer', companyIdx: 11, description: 'Build data pipelines and analytics infrastructure. Process social media data at scale. Support product and marketing teams with insights.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Python', 'SQL', 'dbt', 'Snowflake', 'Airflow'], salary: '$130K - $170K', salaryMin: 130000, salaryMax: 170000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Data & ML', applyUrl: 'https://buffer.com/journey' },

    // PostHog Jobs
    { title: 'Product Engineer — Analytics', company: 'PostHog', companyIdx: 12, description: 'Build product analytics features: funnels, trends, retention, paths. Work with ClickHouse at scale. Open source contributions welcome.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['TypeScript', 'React', 'Python', 'Django', 'ClickHouse'], salary: '$130K - $200K', salaryMin: 130000, salaryMax: 200000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://posthog.com/careers' },
    { title: 'Content Marketing Manager', company: 'PostHog', companyIdx: 12, description: 'Create developer-focused content for the PostHog blog. Write tutorials, comparisons, and thought leadership pieces. SEO and community building.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Content Marketing', 'Technical Writing', 'SEO', 'Developer Marketing', 'Analytics'], salary: '$90K - $140K', salaryMin: 90000, salaryMax: 140000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Marketing', applyUrl: 'https://posthog.com/careers' },

    // Loom Jobs
    { title: 'Frontend Engineer — Video Player', company: 'Loom', companyIdx: 13, description: 'Build and optimize the Loom video player. Work on streaming, encoding, and playback performance. Collaborate with the design team on viewer experience.', location: 'Remote (US)', jobType: 'Full-time', skills: ['TypeScript', 'React', 'Video APIs', 'WebRTC', 'Performance'], salary: '$150K - $200K', salaryMin: 150000, salaryMax: 200000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: true, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://loom.com/careers' },
    { title: 'Sales Development Representative', company: 'Loom', companyIdx: 13, description: 'Generate and qualify leads for the Loom enterprise sales team. Use cold outreach, social selling, and demo-led strategies.', location: 'Remote (US)', jobType: 'Full-time', skills: ['Sales', 'Cold Outreach', 'CRM', 'SaaS', 'Communication'], salary: '$60K - $90K', salaryMin: 60000, salaryMax: 90000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: false, experienceLevel: 'ENTRY', category: 'Sales', applyUrl: 'https://loom.com/careers' },

    // Railway Jobs
    { title: 'Infrastructure Engineer', company: 'Railway', companyIdx: 14, description: 'Build the deployment platform of the future. Work on container orchestration, networking, and infrastructure-as-code. Rust and Go experience preferred.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Rust', 'Go', 'Kubernetes', 'Docker', 'Networking'], salary: '$140K - $200K', salaryMin: 140000, salaryMax: 200000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://railway.app/careers' },
    { title: 'Developer Experience Engineer', company: 'Railway', companyIdx: 14, description: 'Improve the Railway developer experience. Build CLIs, SDKs, and documentation. Create templates and examples that make deploying apps effortless.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['TypeScript', 'Go', 'CLI Tools', 'Documentation', 'Open Source'], salary: '$120K - $160K', salaryMin: 120000, salaryMax: 160000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Engineering', applyUrl: 'https://railway.app/careers' },

    // Additional diverse jobs
    { title: 'Part-time Content Writer', company: 'Linear', companyIdx: 7, description: 'Write blog posts, case studies, and product updates. Create content that resonates with product-minded engineers and designers.', location: 'Remote (US/EU)', jobType: 'Part-time', skills: ['Content Writing', 'SaaS', 'Technical Writing', 'SEO', 'Marketing'], salary: '$50K - $70K', salaryMin: 50000, salaryMax: 70000, currency: 'USD', timezone: 'US/EU Timezones', visaSponsorship: false, experienceLevel: 'MID', category: 'Content', applyUrl: 'https://linear.app/careers' },
    { title: 'Contract Security Auditor', company: 'Stripe', companyIdx: 1, description: 'Audit Stripe systems for security vulnerabilities. Perform penetration testing, code review, and compliance assessments for PCI DSS and SOC 2.', location: 'Remote (US)', jobType: 'Contract', skills: ['Security', 'Penetration Testing', 'Compliance', 'Python', 'Networking'], salary: '$180K - $250K', salaryMin: 180000, salaryMax: 250000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Security', applyUrl: 'https://stripe.com/jobs' },
    { title: 'VP of Engineering', company: 'Supabase', companyIdx: 6, description: 'Lead the engineering organization at Supabase. Set technical direction, hire and grow the team, and ensure we deliver a world-class developer experience.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Engineering Leadership', 'Team Management', 'System Design', 'PostgreSQL', 'Open Source'], salary: '$250K - $350K', salaryMin: 250000, salaryMax: 350000, currency: 'USD', timezone: 'Any', visaSponsorship: true, experienceLevel: 'EXECUTIVE', category: 'Engineering', applyUrl: 'https://supabase.com/careers' },
    { title: 'Junior Frontend Developer', company: 'Shopify', companyIdx: 5, description: 'Join the Shopify frontend team as a junior developer. Work on the merchant dashboard, learn from senior engineers, and contribute to UI components.', location: 'Remote (Americas)', jobType: 'Full-time', skills: ['React', 'TypeScript', 'HTML', 'CSS', 'JavaScript'], salary: '$80K - $110K', salaryMin: 80000, salaryMax: 110000, currency: 'USD', timezone: 'Americas', visaSponsorship: false, experienceLevel: 'ENTRY', category: 'Engineering', applyUrl: 'https://shopify.com/careers' },
    { title: 'Site Reliability Engineer', company: 'GitLab', companyIdx: 2, description: 'Ensure GitLab.com is reliable, available, and performant. Work on infrastructure automation, monitoring, and incident response for a platform serving millions of developers.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Go', 'Kubernetes', 'Terraform', 'Prometheus', 'Linux'], salary: '$140K - $200K', salaryMin: 140000, salaryMax: 200000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'SENIOR', category: 'Infrastructure', applyUrl: 'https://about.gitlab.com/jobs' },
    { title: 'People Operations Manager', company: 'Zapier', companyIdx: 9, description: 'Build and scale people operations at a remote-first company. Own onboarding, culture programs, and employee experience.', location: 'Remote (Americas)', jobType: 'Full-time', skills: ['HR', 'People Operations', 'Culture Building', 'Remote Work', 'Project Management'], salary: '$100K - $140K', salaryMin: 100000, salaryMax: 140000, currency: 'USD', timezone: 'Americas', visaSponsorship: false, experienceLevel: 'MID', category: 'People & HR', applyUrl: 'https://zapier.com/jobs' },
    { title: 'Head of Design', company: 'PostHog', companyIdx: 12, description: 'Lead the design function at PostHog. Set design vision, build the design system, and ensure product quality across all surfaces.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Design Leadership', 'Design Systems', 'Figma', 'Product Design', 'User Research'], salary: '$170K - $230K', salaryMin: 170000, salaryMax: 230000, currency: 'USD', timezone: 'Any', visaSponsorship: true, experienceLevel: 'LEAD', category: 'Design', applyUrl: 'https://posthog.com/careers' },
    { title: 'Customer Success Manager', company: 'Notion', companyIdx: 3, description: 'Help enterprise customers get the most out of Notion. Onboard new teams, drive adoption, and ensure customer satisfaction and retention.', location: 'Remote (US)', jobType: 'Full-time', skills: ['Customer Success', 'SaaS', 'Communication', 'Project Management', 'Data Analysis'], salary: '$100K - $140K', salaryMin: 100000, salaryMax: 140000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: false, experienceLevel: 'MID', category: 'Customer Support', applyUrl: 'https://notion.so/careers' },
    { title: 'Finance Manager', company: 'Doist', companyIdx: 10, description: 'Manage financial operations for a globally distributed company. Handle budgeting, forecasting, international payroll, and financial reporting.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Finance', 'Accounting', 'Budgeting', 'International Payroll', 'Excel'], salary: '$90K - $130K', salaryMin: 90000, salaryMax: 130000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Finance', applyUrl: 'https://doist.com/careers' },
    { title: 'Solutions Architect', company: 'Stripe', companyIdx: 1, description: 'Help enterprise customers integrate Stripe into their platforms. Design complex payment flows, build proof-of-concepts, and advise on best practices.', location: 'Remote (US/EU)', jobType: 'Full-time', skills: ['API Integration', 'JavaScript', 'Python', 'Payments', 'Solution Design'], salary: '$160K - $220K', salaryMin: 160000, salaryMax: 220000, currency: 'USD', timezone: 'US/EU Timezones', visaSponsorship: true, experienceLevel: 'SENIOR', category: 'Engineering', applyUrl: 'https://stripe.com/jobs' },
    { title: 'Video Producer', company: 'Loom', companyIdx: 13, description: 'Produce marketing and product videos for Loom. Script, storyboard, and edit video content that showcases the power of async video communication.', location: 'Remote (US)', jobType: 'Contract', skills: ['Video Production', 'Adobe Premiere', 'After Effects', 'Storytelling', 'Motion Graphics'], salary: '$80K - $120K', salaryMin: 80000, salaryMax: 120000, currency: 'USD', timezone: 'US Timezones', visaSponsorship: false, experienceLevel: 'MID', category: 'Content', applyUrl: 'https://loom.com/careers' },
    { title: 'Community Manager', company: 'Supabase', companyIdx: 6, description: 'Build and nurture the Supabase developer community. Manage Discord, create community programs, and organize virtual events.', location: 'Remote (Worldwide)', jobType: 'Full-time', skills: ['Community Management', 'Discord', 'Content Creation', 'Developer Relations', 'Event Planning'], salary: '$80K - $120K', salaryMin: 80000, salaryMax: 120000, currency: 'USD', timezone: 'Any', visaSponsorship: false, experienceLevel: 'MID', category: 'Marketing', applyUrl: 'https://supabase.com/careers' },
];

async function main() {
    console.log('🌱 Seeding database...');

    // Clean existing data
    await prisma.savedJob.deleteMany();
    await prisma.jobAlert.deleteMany();
    await prisma.userProfile.deleteMany();
    await prisma.job.deleteMany();
    await prisma.company.deleteMany();
    await prisma.user.deleteMany();

    // Create companies
    const createdCompanies = [];
    for (const company of companies) {
        const created = await prisma.company.create({ data: company });
        createdCompanies.push(created);
        console.log(`  ✅ Company: ${created.name}`);
    }

    // Create jobs
    let jobCount = 0;
    for (const job of jobsData) {
        const companyRef = createdCompanies[job.companyIdx];
        await prisma.job.create({
            data: {
                title: job.title,
                description: job.description,
                company: job.company,
                location: job.location,
                jobType: job.jobType,
                skills: job.skills,
                salary: job.salary,
                salaryMin: job.salaryMin,
                salaryMax: job.salaryMax,
                currency: job.currency,
                timezone: job.timezone,
                visaSponsorship: job.visaSponsorship,
                experienceLevel: job.experienceLevel,
                category: job.category,
                applyUrl: job.applyUrl,
                companyId: companyRef.id,
            },
        });
        jobCount++;
    }
    console.log(`  ✅ ${jobCount} jobs created`);
    console.log('🎉 Seeding complete!');
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
