export type NavLink = { label: string; href: string };

export const CONTACT_EMAIL = 'hello@agentforge.example'; // TODO(content): replace with real contact email

export const site = {
  name: 'AgentForge',
  nav: [
    { label: 'Platform', href: '/platform' },
    { label: 'Agents', href: '/agents' },
    { label: 'Integrations', href: '/integrations' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
  ] as NavLink[],
  footer: {
    product: [
      { label: 'Platform', href: '/platform' },
      { label: 'Agents', href: '/agents' },
      { label: 'Integrations', href: '/integrations' },
      { label: 'Pricing', href: '/pricing' },
    ],
    company: [
      { label: 'About', href: '/about' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Contact', href: '/contact' },
    ],
    account: [
      { label: 'Log in', href: '/login' },
      { label: 'Create account', href: '/register' },
    ],
  },
  home: {
    meta: { title: 'AgentForge — Build AI agents that do the work', description: 'Design AI agents, connect tools through MCP, and automate workflows in one secure platform.' },
    hero: {
      eyebrow: '01 / Agent platform',
      title: ['Build', 'AI agents', 'that do the work'],
      accent: [1, 2],
      lead: 'Design agents, connect your tools through MCP, and automate workflows in one platform built for real operations.',
      primary: { label: 'Start building', href: '/register' },
      secondary: { label: 'See the platform', href: '/platform' },
    },
    marquee: ['MCP', 'LangChain', 'LangGraph', 'React', 'Node.js', 'MongoDB'],
    builtFor: {
      eyebrow: '02 / Built for operations',
      title: ['Built for', 'better operations'],
      accent: [2],
      lead: 'Give your team a clear way to design, run, and manage AI agents without losing control.',
      cards: [
        { icon: 'chat', title: 'Chat interface', desc: 'Work with agents in a focused chat where instructions, context, and results stay in one place.', href: '/platform' },
        { icon: 'builder', title: 'Agent builder', desc: 'Define goals, connect tools, and shape agent behavior with a practical builder made for iteration.', href: '/agents' },
        { icon: 'workflow', title: 'Workflow automation', desc: 'Turn repeatable work into workflows that run with the right tools, steps, and permissions.', href: '/integrations' },
      ],
    },
    expertise: {
      eyebrow: '03 / Our AI expertise',
      title: ['Practical AI,', 'ready to run'],
      accent: [2, 3],
      lead: 'From first prototype to daily operations, AgentForge helps teams build agents that are useful, connected, and secure.',
      cta: { label: 'Explore the platform', href: '/platform' },
    },
    services: {
      eyebrow: '04 / What you can build',
      title: ['The building blocks', 'of AgentForge'],
      accent: [3],
      rows: [
        { num: '01', name: 'Agent builder', desc: 'Create agents with clear goals, instructions, and tool access.', href: '/agents' },
        { num: '02', name: 'MCP integrations', desc: 'Connect agents to the systems your team already uses through MCP.', href: '/integrations' },
        { num: '03', name: 'Workflow automation', desc: 'Run multi-step work reliably with agents and connected tools.', href: '/platform' },
        { num: '04', name: 'Secure by default', desc: 'Protect access with authentication, MFA, roles, and session controls.', href: '/platform#security' },
      ],
    },
    stats: [
      { value: 12, suffix: '+', label: 'Example agent workflows' }, // TODO(content): replace with real product metric
      { value: 6, suffix: '', label: 'Integration categories' }, // TODO(content): replace with real product metric
      { value: 5, suffix: ' min', label: 'To create your first agent' }, // TODO(content): replace with real product metric
      { value: 99, suffix: '%', label: 'Built for reliable runs' }, // TODO(content): replace with real product metric
    ],
    statsNote: 'Illustrative',
    orangeBand: {
      eyebrow: '05 / Get started',
      title: ['Stay ahead with', 'practical AI'],
      accent: [3],
      lead: 'Build agents that handle real work, connect to your tools, and fit the way your team already operates.',
      primary: { label: 'Create free account', href: '/register' },
      secondary: { label: 'Talk to us', href: '/contact' },
    },
    teams: {
      eyebrow: '06 / Teams',
      title: ['Built for', 'every team'],
      accent: [2],
      items: ['Sales', 'Marketing', 'Finance', 'Operations', 'Human Resources', 'Customer Service'],
    },
    framework: {
      eyebrow: '07 / Framework',
      title: ['A practical framework', 'for AI adoption'],
      accent: [3, 4],
      lead: 'Start small, prove value, then scale with confidence.',
      tabs: [
        { id: 'discover', label: 'Discover', title: 'Find the right workflow', desc: 'Identify repetitive, high-value tasks where an agent can save time and reduce manual effort. Start with one clear job and a measurable outcome.', points: ['Map the workflow', 'Choose the right tools', 'Define success'] },
        { id: 'build', label: 'Build', title: 'Design and connect', desc: 'Create an agent, write clear instructions, and connect the tools it needs through MCP. Test in chat before putting it into production.', points: ['Set agent instructions', 'Connect MCP tools', 'Test in chat'] },
        { id: 'scale', label: 'Scale', title: 'Run and improve', desc: 'Move working agents into workflows, manage access by role, and improve them as your team learns what works.', points: ['Automate workflows', 'Manage access', 'Iterate safely'] },
      ],
    },
    betterWay: {
      eyebrow: '08 / Why AgentForge',
      title: ['A better way to', 'get work done'],
      accent: [4, 5, 6],
      lead: 'Replace scattered prompts and manual handoffs with agents that follow clear instructions and use the right tools.',
      body: 'AgentForge brings chat, agent building, and workflow automation into one place so teams can move from idea to working automation without losing visibility or control.',
      chartLabel: 'Illustrative',
    },
    statement: {
      eyebrow: '09 / Our approach',
      text: 'AI should be useful before it is impressive. The best agents do specific jobs well: they understand the goal, use the right tools, and produce work your team can trust. AgentForge is built around that idea — practical systems, clear controls, and measurable outcomes.',
    },
    examples: {
      eyebrow: '10 / Example agents',
      title: ['Agents you can', 'build'],
      accent: [3, 4],
      cards: [
        { title: 'Lead qualifier', quote: 'Review new leads, enrich details from connected tools, and surface the ones worth a follow-up.', tag: 'Sales' },
        { title: 'Support triage', quote: 'Sort incoming requests, gather context, and draft a helpful first response for your team.', tag: 'Support', featured: true },
        { title: 'Report writer', quote: 'Pull data from your tools and turn it into a clear weekly summary your team can act on.', tag: 'Operations' },
      ],
    },
    faq: {
      eyebrow: '11 / FAQ',
      title: ['Questions,', 'answered'],
      accent: [1],
      items: [
        { q: 'What is AgentForge?', a: 'AgentForge is a platform for designing AI agents, connecting them to tools through MCP, and running workflows that automate real work.' },
        { q: 'Do I need to code to build an agent?', a: 'No. You can define an agent’s goal, instructions, and connected tools in the builder, then test it in chat before using it in workflows.' },
        { q: 'What is MCP?', a: 'MCP (Model Context Protocol) is a standard way to connect AI agents to external tools and data sources. AgentForge uses MCP so agents can work with the systems your team already uses.' },
        { q: 'Is AgentForge secure?', a: 'AgentForge includes secure authentication with refresh-token rotation, optional TOTP multi-factor authentication, role-based access control, session management, and rate limiting.' },
        { q: 'Can I use AgentForge with my team?', a: 'Yes. AgentForge supports team workflows with roles and permissions so you can control who can access and manage agents.' },
        { q: 'How do I get started?', a: 'Create an account, start with one workflow, and build your first agent in the platform. You can begin from the dashboard after signing up.' },
      ],
    },
    cta: {
      title: ['Ready to build', 'your first agent?'],
      accent: [3, 4, 5],
      lead: 'Create an account and start turning real workflows into working AI agents.',
      primary: { label: 'Start building', href: '/register' },
      secondary: { label: 'Talk to us', href: '/contact' },
    },
  },
  platform: {
    meta: { title: 'Platform — AgentForge', description: 'One platform for chat, agent building, MCP integrations, workflows, and secure team operations.' },
    hero: { eyebrow: '01 / Platform', title: ['One platform for', 'chat, agents and workflows'], accent: [3, 5], lead: 'AgentForge brings the core pieces of AI operations together so teams can build, connect, and run agents with confidence.', primary: { label: 'Start building', href: '/register' }, secondary: { label: 'View pricing', href: '/pricing' } },
    features: {
      eyebrow: '02 / Platform features',
      title: ['Everything you need', 'to run agents'],
      accent: [3, 4, 5],
      items: [
        { icon: 'chat', title: 'Interactive chat', desc: 'Test ideas and work with agents in a focused conversational interface.' },
        { icon: 'builder', title: 'Custom agents', desc: 'Define goals, instructions, and behavior for each agent you build.' },
        { icon: 'workflow', title: 'Workflows', desc: 'Turn repeatable processes into reliable, multi-step automations.' },
        { icon: 'plug', title: 'MCP integrations', desc: 'Connect agents to external tools and data sources through MCP.' },
        { icon: 'dashboard', title: 'Team dashboard', desc: 'Manage agents and workflows from a clear, central workspace.' },
        { icon: 'shield', title: 'Roles and permissions', desc: 'Control access with role-based permissions for users and admins.' },
      ],
    },
    diagram: { eyebrow: '03 / How it fits together', title: ['From prompt to', 'real work'], accent: [3, 4] },
    security: {
      eyebrow: '05 / Secure by default',
      title: ['Security built', 'into the foundation'],
      accent: [2, 3, 4],
      lead: 'AgentForge uses real security controls from authentication to session management.',
      items: [
        'Short-lived access tokens with refresh-token rotation and reuse detection',
        'TOTP multi-factor authentication',
        'Role-based access control',
        'Session management',
        'Rate limiting',
        'Google sign-in',
      ],
    },
  },
  agents: {
    meta: { title: 'Agents — AgentForge', description: 'Design AI agents with clear goals, connected tools, and practical workflows.' },
    hero: { eyebrow: '01 / Agents', title: ['Design agents with', 'clear jobs'], accent: [3, 4], lead: 'Build agents that know what to do, which tools to use, and how to deliver useful results.', primary: { label: 'Create an agent', href: '/register' }, secondary: { label: 'See integrations', href: '/integrations' } },
    steps: {
      eyebrow: '02 / How it works',
      title: ['From idea to', 'working agent'],
      accent: [3, 4],
      items: [
        { num: '01', title: 'Define the goal', desc: 'Give the agent a clear job, instructions, and the outcome you expect.' },
        { num: '02', title: 'Connect tools', desc: 'Add MCP tools so the agent can access the systems it needs.' },
        { num: '03', title: 'Test in chat', desc: 'Run real prompts, review outputs, and refine the behavior.' },
        { num: '04', title: 'Deploy to workflows', desc: 'Use the agent in repeatable workflows when it’s ready.' },
      ],
    },
    builder: { eyebrow: '03 / Agent builder', title: ['A clear view of', 'how agents work'], accent: [4, 5, 6], lead: 'See the moving parts: instructions, model behavior, tools, and output — all in one system.' },
    examples: {
      eyebrow: '04 / Example agents',
      title: ['Example agents', 'you can build'],
      accent: [3, 4, 5],
      lead: 'These examples show the kinds of focused jobs AgentForge agents can handle.',
      items: [
        { title: 'Lead qualifier', desc: 'Review incoming leads, enrich context, and highlight the best next actions.' },
        { title: 'Support triage', desc: 'Categorize requests, gather details, and draft first responses.' },
        { title: 'Report writer', desc: 'Turn source data into clear summaries and status updates.' },
        { title: 'Meeting summariser', desc: 'Capture key points, decisions, and follow-up tasks from notes.' },
        { title: 'Invoice checker', desc: 'Compare invoice details against expected records and flag issues.' },
        { title: 'Research assistant', desc: 'Collect information from connected sources and organize findings.' },
      ],
    },
  },
  integrations: {
    meta: { title: 'Integrations — AgentForge', description: 'Connect AI agents to your tools through MCP with a clear, secure integration model.' },
    hero: { eyebrow: '01 / Integrations', title: ['Connect your tools through', 'MCP'], accent: [4], lead: 'Give agents access to the systems your team uses every day with MCP-based integrations.', primary: { label: 'Get started', href: '/register' }, secondary: { label: 'See solutions', href: '/solutions' } },
    what: {
      eyebrow: '02 / What is MCP',
      title: ['A standard bridge', 'to your tools'],
      accent: [3, 4, 5],
      lead: 'MCP gives agents a consistent way to use external tools and data sources.',
      steps: [
        { title: 'Agent', desc: 'An AgentForge agent decides what needs to happen.' },
        { title: 'MCP server', desc: 'The MCP layer exposes tools in a structured, controlled way.' },
        { title: 'Your tool', desc: 'The agent reads or acts in the connected system and returns results.' },
      ],
    },
    categories: {
      eyebrow: '03 / Integration categories',
      title: ['Connect the tools', 'your team relies on'],
      accent: [3, 4, 5],
      items: [
        { title: 'Databases', desc: 'Query and update structured business data.', examples: 'Examples: Postgres, MySQL, MongoDB' },
        { title: 'Email and calendar', desc: 'Read messages, draft replies, and manage schedules.', examples: 'Examples: inbox, calendar, contacts' },
        { title: 'Docs and files', desc: 'Search, read, and summarize documents.', examples: 'Examples: docs, storage, knowledge bases' },
        { title: 'CRM', desc: 'Work with leads, accounts, and pipeline data.', examples: 'Examples: CRM records, deals, contacts' },
        { title: 'Dev tools', desc: 'Connect development and project systems.', examples: 'Examples: issue trackers, repos, CI' },
        { title: 'Messaging', desc: 'Send updates and coordinate team communication.', examples: 'Examples: chat, alerts, notifications' },
      ],
    },
    how: {
      eyebrow: '04 / How to connect',
      title: ['Connect in', 'three steps'],
      accent: [2],
      items: [
        { num: '01', title: 'Choose a tool', desc: 'Pick the system your agent needs to access.' },
        { num: '02', title: 'Add MCP access', desc: 'Connect the MCP server and configure permissions.' },
        { num: '03', title: 'Use it in an agent', desc: 'Select the tool in your agent and test the workflow.' },
      ],
    },
    faq: {
      eyebrow: '05 / FAQ',
      title: ['Integration', 'questions'],
      accent: [1],
      items: [
        { q: 'What does MCP stand for?', a: 'MCP stands for Model Context Protocol. It is a standard way for AI agents to connect to tools and data sources.' },
        { q: 'Do I need custom code for every integration?', a: 'MCP provides a consistent integration pattern. The exact setup depends on the tool and the MCP server you connect.' },
        { q: 'Can agents use multiple tools?', a: 'Yes. An agent can be configured to use the MCP tools it needs for its job, based on the access you provide.' },
      ],
    },
  },
  solutions: {
    meta: { title: 'Solutions — AgentForge', description: 'AI agent solutions for sales, marketing, finance, operations, HR, and customer service teams.' },
    hero: { eyebrow: '01 / Solutions', title: ['AI for', 'every team'], accent: [2], lead: 'Give every team agents that handle repetitive work, use the right tools, and keep people focused on higher-value decisions.', primary: { label: 'Create account', href: '/register' }, secondary: { label: 'Talk to us', href: '/contact' } },
    teams: {
      eyebrow: '02 / Team solutions',
      title: ['One platform,', 'many workflows'],
      accent: [2, 3],
      items: [
        { name: 'Sales', problem: 'Sales teams lose time on research, qualification, and follow-up busywork.', workflows: ['Qualify new inbound leads and summarize context', 'Draft personalized follow-up messages from CRM notes', 'Prepare account briefs before calls'], tools: 'CRM, email, calendar, docs' },
        { name: 'Marketing', problem: 'Marketing teams need faster ways to turn ideas and data into usable output.', workflows: ['Summarize campaign performance into weekly reports', 'Draft content briefs from research and notes', 'Collect competitor updates into a shared digest'], tools: 'Docs, analytics, messaging, web sources' },
        { name: 'Finance', problem: 'Finance work often depends on careful checks across multiple sources.', workflows: ['Check invoices against expected records', 'Prepare monthly spend summaries', 'Flag missing or inconsistent entries for review'], tools: 'Spreadsheets, databases, docs, email' },
        { name: 'Operations', problem: 'Operations teams manage repeatable processes that need consistency.', workflows: ['Route requests to the right owner with context', 'Generate status updates from connected systems', 'Track recurring process checklists'], tools: 'Project tools, docs, messaging, databases' },
        { name: 'Human Resources', problem: 'HR teams handle repeated questions and document-heavy workflows.', workflows: ['Answer common policy questions from approved docs', 'Summarize candidate notes for hiring teams', 'Prepare onboarding checklists and reminders'], tools: 'Docs, email, calendar, HR systems' },
        { name: 'Customer Service', problem: 'Support teams need faster triage without losing quality.', workflows: ['Classify incoming tickets by urgency and topic', 'Draft first responses using knowledge sources', 'Summarize long conversations for handoff'], tools: 'Help desk, knowledge base, messaging, CRM' },
      ],
    },
    start: {
      eyebrow: '03 / Start small',
      title: ['Start with', 'one workflow'],
      accent: [2, 3],
      items: [
        { num: '01', title: 'Pick one task', desc: 'Choose a repetitive workflow with clear inputs and outputs.' },
        { num: '02', title: 'Build one agent', desc: 'Connect the needed tools and test the agent in chat.' },
        { num: '03', title: 'Measure and expand', desc: 'Improve the workflow, then roll it out to more teams.' },
      ],
    },
  },
  pricing: {
    meta: { title: 'Pricing — AgentForge', description: 'Simple plans for building AI agents and workflows. Start small and scale with your team.' },
    hero: { eyebrow: '01 / Pricing', title: ['Simple plans that', 'scale with you'], accent: [3, 4, 5], lead: 'Choose a plan that fits your team today and grow as your agents do more work.', primary: { label: 'Create account', href: '/register' }, secondary: { label: 'Talk to sales', href: '/contact' } },
    currency: '₹', // TODO(content): confirm currency symbol
    plans: [
      { name: 'Starter', monthly: 0, yearly: 0, // TODO(content): replace with real prices
        desc: 'For individuals exploring their first AI workflows.', cta: { label: 'Get started', href: '/register' }, featured: false,
        features: ['1 workspace', 'Up to 3 agents', 'Chat interface', 'Basic MCP integrations', 'Community support'] }, // TODO(content): confirm plan limits
      { name: 'Pro', monthly: 1999, yearly: 1599, // TODO(content): replace with real prices
        desc: 'For builders running agents in daily work.', cta: { label: 'Start with Pro', href: '/register' }, featured: true, tag: 'Most popular',
        features: ['Up to 20 agents', 'Workflow automation', 'MCP integrations', 'Session management & MFA', 'Priority support'] }, // TODO(content): confirm plan limits
      { name: 'Team', monthly: 4999, yearly: 3999, // TODO(content): replace with real prices
        desc: 'For teams that need collaboration and control.', cta: { label: 'Talk to us', href: '/contact' }, featured: false,
        features: ['Unlimited agents', 'Team roles & permissions', 'Advanced workflows', 'Admin controls', 'Dedicated onboarding'] }, // TODO(content): confirm plan limits
    ],
    comparison: {
      eyebrow: '03 / Compare plans',
      title: ['Compare', 'plans'],
      accent: [1],
      columns: ['Starter', 'Pro', 'Team'],
      rows: [
        { feature: 'Agents', values: ['Up to 3', 'Up to 20', 'Unlimited'] }, // TODO(content): confirm plan limits
        { feature: 'Chat interface', values: ['Yes', 'Yes', 'Yes'] },
        { feature: 'MCP integrations', values: ['Basic', 'Yes', 'Yes'] },
        { feature: 'Workflow automation', values: ['—', 'Yes', 'Advanced'] },
        { feature: 'MFA & session controls', values: ['Yes', 'Yes', 'Yes'] },
        { feature: 'Roles & permissions', values: ['Basic', 'Basic', 'Team roles'] },
        { feature: 'Support', values: ['Community', 'Priority', 'Dedicated'] },
      ],
    },
    faq: {
      eyebrow: '04 / Pricing FAQ',
      title: ['Billing', 'questions'],
      accent: [1],
      items: [
        { q: 'Can I start for free?', a: 'Yes. The Starter plan is designed to help you explore AgentForge and build your first workflows.' },
        { q: 'Can I cancel anytime?', a: 'Yes. You can change or cancel your plan. Your access continues according to your billing period.' },
        { q: 'What counts toward plan limits?', a: 'Plan limits depend on the plan you choose, such as the number of agents or team features. Contact us if you need a custom setup.' }, // TODO(content): confirm limits
        { q: 'Is AgentForge secure?', a: 'Yes. AgentForge includes secure authentication, refresh-token rotation, optional MFA, role-based access control, session management, and rate limiting.' },
      ],
    },
  },
  about: {
    meta: { title: 'About — AgentForge', description: 'AgentForge builds practical AI agent systems that help teams do real work with clear controls.' },
    hero: { eyebrow: '01 / About', title: ['Practical AI,', 'built carefully'], accent: [2], lead: 'We’re building AgentForge to make AI agents useful in everyday work — connected to real tools, guided by clear instructions, and safe to run.', primary: { label: 'See the platform', href: '/platform' }, secondary: { label: 'Contact us', href: '/contact' } },
    mission: { eyebrow: '02 / Mission', title: ['Useful AI,', 'not hype'], accent: [2], body: 'AgentForge exists to help teams turn AI into dependable systems. We believe the best agents are practical: they have a clear job, use the right tools, and make work easier to understand, not harder to control.' },
    values: {
      eyebrow: '03 / Values',
      title: ['What guides', 'our work'],
      accent: [2, 3],
      items: [
        { title: 'Clarity first', desc: 'Agents should be easy to understand, test, and improve.' },
        { title: 'Real utility', desc: 'We focus on workflows that save time and reduce manual effort.' },
        { title: 'Built-in trust', desc: 'Security and access controls are part of the product, not an afterthought.' },
        { title: 'Start small', desc: 'The best AI adoption begins with one useful workflow and grows from there.' },
      ],
    },
    how: {
      eyebrow: '04 / How we build',
      title: ['A careful', 'product approach'],
      accent: [2],
      items: [
        { num: '01', title: 'Start with real workflows', desc: 'We focus on jobs teams actually do, not demo-only prompts.' },
        { num: '02', title: 'Keep humans in control', desc: 'Agents should support decisions with clear outputs and permissions.' },
        { num: '03', title: 'Ship secure foundations', desc: 'Authentication, roles, sessions, and limits are built into the platform.' },
      ],
    },
    builtWith: { eyebrow: '05 / Built with', title: ['Built with a', 'modern stack'], accent: [3, 4], items: ['React', 'Node.js', 'MongoDB', 'LangChain', 'LangGraph', 'MCP'] },
  },
  contact: {
    meta: { title: 'Contact — AgentForge', description: 'Get in touch with AgentForge. Ask a question, request a demo, or talk about your workflow.' },
    hero: { eyebrow: '01 / Contact', title: ['Let’s', 'talk'], accent: [1], lead: 'Have a question about AgentForge or want to explore a workflow? Send a message and we’ll get back to you.', primary: { label: 'Email us', href: `mailto:${CONTACT_EMAIL}` }, secondary: { label: 'Create account', href: '/register' } },
    form: {
      title: 'Send a message',
      fields: { name: 'Full name', email: 'Work email', company: 'Company (optional)', topic: 'Topic', message: 'Message' },
      topics: ['General question', 'Product demo', 'Pricing', 'Partnership', 'Support'],
      submit: 'Send message',
      note: 'This form opens your email app with the message details. No data is stored by this website.',
    },
    info: [
      { title: 'Email', body: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
      { title: 'Typical response time', body: 'We usually reply within 1–2 business days.' }, // TODO(content): confirm response time
      { title: 'Already a customer?', body: 'Log in to access your dashboard and agents.', href: '/login', linkLabel: 'Log in' },
    ],
    faq: {
      eyebrow: '03 / FAQ',
      title: ['Before you', 'send'],
      accent: [2, 3],
      items: [
        { q: 'Can I request a demo?', a: 'Yes. Choose “Product demo” in the form and tell us a bit about the workflow you want to automate.' },
        { q: 'Do you offer team plans?', a: 'Yes. Use the contact form or the pricing page to reach out about team needs and plan details.' },
        { q: 'Where can I sign up?', a: 'You can create an account any time from the “Create account” button or the registration page.' },
      ],
    },
  },
};
