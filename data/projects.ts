export type ProgressState = 'Completed' | 'In progress' | 'Planned' | 'Deferred';
export type FeatureState = 'Private deployment' | 'Publicly accessible' | 'Implemented locally' | 'In development';
export type Screenshot = {
  src: string; width: number; height: number; title: string; caption: string; alt: string;
  featured: boolean; orientation: 'portrait' | 'landscape'; layout: 'standard' | 'compact';
};
export type Showcase = {
  name: string; disclosure: string; source: 'public interface' | 'synthetic demo' | 'desktop' | 'gameplay' | 'mixed';
  shots: Screenshot[];
};
export type Project = {
  slug: string; title: string; category: string; tagline: string; description: string;
  overview: string; problem: string; status: string; statusDetail: string; liveUrl?: string; previewUrl?: string;
  deployment: 'deployed' | 'local';
  embedding: { state: 'verified' | 'configured' | 'blocked' | 'unavailable'; note: string };
  technologyGroups: { label: string; items: string[] }[];
  architecture: { title: string; detail: string }[];
  features: { title: string; detail: string; state: FeatureState }[];
  milestone: { name: string; state: ProgressState; detail: string; limitation: string };
  roadmap: { title: string; state: ProgressState; detail: string }[];
  ownership: string;
  repository: { visibility: 'private' | 'hidden' | 'public'; url?: string };
  showcase?: Showcase;
};

export const projects: readonly Project[] = [
  {
    slug: 'kitchain', title: 'Kitchain', category: 'Hobby Project / Sports Technology',
    tagline: 'Your Pickleball Companion',
    description: 'A full-stack companion for finding courts, running sessions and researching paddles.',
    overview: 'Courts helps players explore venues. Play organizes multi-court queues, rotations, live scoring, match history and session analytics. Gear compares paddle specifications side by side. PaddleMatch explains physical-specification matches while preserving gaps and conflicts in the evidence.',
    problem: 'Finding a place to play should be a simpler part of getting on court.',
    status: 'Deployed · evolving',
    statusDetail: 'Gear V1 implementation is complete. Production release is pending. Catalog and price coverage depend on reviewed sources.',
    liveUrl: 'https://kitchain-prod.vercel.app/courts',
    deployment: 'deployed',
    embedding: { state: 'verified', note: 'Explore the public application. Availability and data depend on the application service. Use Open externally for unrestricted browsing.' },
    technologyGroups: [
      { label: 'Frontend', items: ['Angular 22', 'TypeScript', 'SCSS', 'RxJS'] },
      { label: 'API & data', items: ['ASP.NET Core 8', 'C#', 'REST APIs', 'EF Core', 'PostgreSQL', 'Supabase', 'SignalR'] },
      { label: 'Delivery & quality', items: ['Vercel', 'Render', 'Docker', 'GitHub', 'Vitest', 'xUnit'] },
    ],
    architecture: [
      { title: 'A modular monolith', detail: 'An Angular client calls a layered ASP.NET Core API. Application services depend on domain contracts; EF Core implements persistence through Infrastructure.' },
      { title: 'Shareable discovery', detail: 'Gear administration requires a server-side key. Filters and pagination live in the route. Published-data queries, explicit DTOs, validation, and cancellation keep discovery predictable.' },
      { title: 'Evidence before recommendations', detail: 'Gear separates paddle models, variants, and source-attributed observations. A local synthetic benchmark with 1,000 fictional variants reduced requests from 1,084 to 10, SELECTs from 8,672 to 20 and response bytes by about 72% using pagination.' },
    ],
    features: [
      { title: 'Court discovery', detail: 'A public Courts interface with venue browsing and discovery controls.', state: 'Publicly accessible' },
      { title: 'Venue detail and submissions', detail: 'Court detail routes and submission/review flows are present in the local frontend and API.', state: 'Implemented locally' },
      { title: 'Play session coordination', detail: 'Multi-court sessions, guest rosters, queues, rotations, live scores and session analytics.', state: 'Implemented locally' },
      { title: 'Paddle catalog and details', detail: 'Published catalog queries, variant specifications, filtering, and attributed evidence.', state: 'Implemented locally' },
      { title: 'Two- or three-paddle comparison', detail: 'Shareable variant selection, differences filtering, and explicit unavailable-data states.', state: 'Implemented locally' },
      { title: 'Explainable PaddleMatch', detail: 'Physical preferences, deterministic matching, and separate match, mismatch, unknown, and evidence-coverage explanations. Answers stay in browser memory.', state: 'Implemented locally' },
    ],
    milestone: { name: 'Gear V1 · Release pending', state: 'In progress', detail: 'PaddleMatch uses a bounded, cursor-paginated public projection instead of fetching every paddle detail. The release candidate includes moderated retailer observations, a browser-only collection and wishlist, and optional match logs with descriptive paddle statistics. Deployment awaits backend and database verification.', limitation: 'Real catalog preparation remains incomplete pending source clearance. Matching reflects available physical specifications, not validated performance or suitability guarantees. Booking integrations and broader authorization remain unfinished.' },
    roadmap: [
      { title: 'Court discovery foundation', state: 'Completed', detail: 'API-backed exploration, filtering, and venue details in the local implementation.' },
      { title: 'Gear catalog → comparison', state: 'Completed', detail: 'Source-attributed catalog, detail, and G4 comparison workflows.' },
      { title: 'G5A–G5C · Explainable PaddleMatch', state: 'Completed', detail: 'Questionnaire, evidence-aware ranking, comparison integration, and bounded recommendation-data retrieval.' },
      { title: 'G5D · Real catalog preparation', state: 'In progress', detail: 'Source clearance and catalog validation remain outstanding. Research candidates are not published product evidence.' },
      { title: 'Connected player journey', state: 'Planned', detail: 'Expand the catalog through permissioned retailer submissions and community measurements. Assess Reclub and official DUPR integrations, player profiles and clubs.' },
    ],
    ownership: 'My work spans the Angular experience, .NET application services, data modeling, and incremental product delivery. Repository history records this work without asserting exclusive authorship.',
    showcase: {
      name: 'Kitchain', source: 'public interface',
      disclosure: 'Find a venue and set up a group session. These public screens show the steps before any player information is entered.',
      shots: [
        { src: '/showcase/kitchain/1.webp', width: 1360, height: 760, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'Court discovery', caption: 'Filter by city, setting, court count, amenities and price.', alt: 'Court search form with five filters beneath the venue header' },
        { src: '/showcase/kitchain/play.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Organize open play', caption: 'Start a group session or join one with a shared code.', alt: 'Open Play entry points for hosts and players' },
        { src: '/showcase/kitchain/session.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Choose how to rotate', caption: 'Run just the queue or include live scoring and match history.', alt: 'Session setup with queue and live scoring options' },
      ],
    },
    repository: { visibility: 'hidden' },
  },
  {
    slug: 'elio', title: 'Elio', category: 'Business SaaS / Invoicing',
    tagline: 'Know what’s due. Know what’s next.',
    description: 'An invoicing and billing workspace for freelancers and businesses.',
    overview: 'Elio brings invoicing and receivables into one workspace for small service businesses, helping keep billing work organized.',
    problem: 'Keeping track of invoices and outstanding payments can become a workflow of its own.',
    status: 'Deployed · evolving',
    statusDetail: 'A deployed application receiving ongoing upgrades. Available workflows continue to evolve.',
    liveUrl: 'https://elio-app-pi.vercel.app/login',
    deployment: 'deployed',
    embedding: { state: 'blocked', note: 'Elio protects its sign-in experience from embedding. Open the application in a separate tab to explore it securely.' },
    technologyGroups: [
      { label: 'Frontend', items: ['Angular 22', 'TypeScript', 'Signals', 'SCSS'] },
      { label: 'API & data', items: ['ASP.NET Core 10', 'EF Core', 'PostgreSQL', 'ASP.NET Identity'] },
      { label: 'Integrations & quality', items: ['PDFsharp / MigraDoc', 'Resend adapter', 'Vercel', 'Render', 'Vitest', 'xUnit'] },
    ],
    architecture: [
      { title: 'Tenant-aware boundaries', detail: 'A same-origin API gateway connects Angular to layered .NET services. Cookie sessions, CSRF checks, and live organization membership protect business operations.' },
      { title: 'Stable financial records', detail: 'Server-authoritative decimal totals, transactional invoice numbering, and frozen issued snapshots separate drafts from finalized documents.' },
      { title: 'Explicit delivery and payment history', detail: 'Durable delivery attempts surround external email calls. Immutable manual payment records and database locking protect receivable balances; Elio does not process charges.' },
    ],
    features: [
      { title: 'Clients and reusable services', detail: 'Organization-scoped contacts and service libraries, with separate PHP and USD amounts.', state: 'Implemented locally' },
      { title: 'Draft → issued invoice', detail: 'Editable line items, server totals, immutable finalization, and downloadable PDFs.', state: 'Implemented locally' },
      { title: 'Receivables and payments', detail: 'Manual external-payment records, partial balances, due dates, and aging.', state: 'Implemented locally' },
      { title: 'Delivery and reminders', detail: 'Audited delivery and manual reminders through a provider boundary; provider acceptance is not proof of inbox delivery.', state: 'Implemented locally' },
      { title: 'Dashboard and read-only demo', detail: 'A synthetic workspace with currency-specific metrics. Mutation guards and expiring sessions are verified in the local implementation.', state: 'Implemented locally' },
    ],
    milestone: { name: 'Phase 9C · Secure portfolio demo', state: 'Completed', detail: 'The latest local commit implements a read-only demo with tenant isolation, a dedicated Demo role, and layered mutation protection.', limitation: 'Public demo availability varies. Full production security acceptance and real-account workflows remain separate validation work.' },
    roadmap: [
      { title: 'Core billing workflows', state: 'Completed', detail: 'Clients, services, invoice issuance, manual payments, and dashboard projections.' },
      { title: 'Secure demo implementation', state: 'Completed', detail: 'Synthetic workspace and read-only session controls are implemented locally.' },
      { title: 'Production demo acceptance', state: 'In progress', detail: 'Public session startup and broader workflow acceptance need further checks.' },
      { title: 'Beyond V1', state: 'Deferred', detail: 'Recurring billing, automated reminders, and customer portals remain outside the documented V1 scope.' },
    ],
    ownership: 'My contributions cover the billing domain, tenant-aware APIs, Angular workflows, PDF/email integration, and deployment hardening. This describes repository-backed work, not exclusive authorship.',
    showcase: {
      name: 'Elio', source: 'synthetic demo',
      disclosure: 'These screens come from a local, read-only Elio workspace. All clients, invoices and payments are fictional.',
      shots: [
        { src: '/showcase/elio/dashboard.webp', width: 1133, height: 824, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'Cash flow at a glance', caption: 'Compare outstanding and overdue balances with recent collections in one currency.', alt: 'Peso balances above a six-month collections chart and receivables aging breakdown' },
        { src: '/showcase/elio/invoices.webp', width: 1133, height: 824, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'From draft to issue', caption: 'Filter invoices by client, currency or status to find drafts and finalized bills.', alt: 'Invoice register with two drafts and numbered invoices' },
        { src: '/showcase/elio/clients.webp', width: 1133, height: 824, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Client directory', caption: 'Find a customer and check their billing currency and account status.', alt: 'Six fictional companies listed with sample email addresses and active status' },
        { src: '/showcase/elio/receivables.webp', width: 1133, height: 824, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Payment tracking', caption: 'Compare the amount billed with payments received to see what remains overdue.', alt: 'Open invoices with unpaid and partially paid balances' },
        { src: '/showcase/elio/services.webp', width: 1133, height: 824, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Reusable services', caption: 'Keep default rates for recurring work together so they can be reused on invoices.', alt: 'Sample service catalog with six prices in Philippine pesos' },
      ],
    },
    repository: { visibility: 'hidden' },
  },
  {
    slug: 'avenor', title: 'Avenor AI', category: 'AI / Executive Automation',
    tagline: 'Executive workflows. Human oversight.',
    description: 'A hosted, read-only executive workspace with synthetic inbox, Calendar, approvals and briefings.',
    overview: 'Avenor AI brings executive information into one source-attributed workspace. The public demo uses fictional records and simulated AI; operational integrations remain disabled.',
    problem: 'Executives need actionable context without surrendering control over consequential decisions.',
    status: 'Public demo',
    statusDetail: 'Explore a fictional executive workspace here or open the standalone demo. You can review records and briefings without changing them.',
    deployment: 'deployed', liveUrl: 'https://avenor-ai-pink.vercel.app/demo', previewUrl: '/avenor/demo',
    embedding: { state: 'configured', note: 'Explore the read-only synthetic workspace in this modal. Free hosting may need about a minute to wake. No real AI, Google connections or email sending is enabled.' },
    technologyGroups: [
      { label: 'Frontend', items: ['Angular 22', 'TypeScript', 'CSS'] },
      { label: 'Backend & identity', items: ['ASP.NET Core 10', 'EF Core', 'PostgreSQL', 'ASP.NET Identity'] },
      { label: 'Hosting & verification', items: ['Vercel Hobby', 'Render Free', 'Neon Free', 'Docker', 'xUnit', 'Vitest', 'Playwright'] },
    ],
    architecture: [
      { title: 'Human decisions remain authoritative', detail: 'Versioned approval records, organization boundaries, secure cookies and antiforgery validation protect the operational workflow. Public demo changes are denied.' },
      { title: 'Source-attributed briefing snapshots', detail: 'Encrypted immutable revisions preserve source coverage and distinguish confirmed records from unverified interpretations.' },
      { title: 'Bounded AI assistance', detail: 'Local Ollama supports development evaluation. Public analysis uses deterministic examples; live inference is disabled.' },
      { title: 'One backend, two presentations', detail: 'Standalone and prefix-aware Angular outputs share the same restricted API. The portfolio proxies a same-origin embedded view without new infrastructure.' },
    ],
    features: [
      { title: 'Executive Inbox', detail: 'Fictional emails and prepared analysis illustrate classification, summaries and action suggestions.', state: 'Publicly accessible' },
      { title: 'Approval Center', detail: 'Inspect human-review states and simulated dispatch records; public mutations are blocked.', state: 'Publicly accessible' },
      { title: 'Calendar context', detail: 'Synthetic meeting records demonstrate the read-only Calendar experience. No Google connection is used in the public demo.', state: 'Publicly accessible' },
      { title: 'Morning and evening briefings', detail: 'Read encrypted snapshots and revision history with explicit coverage and source attribution.', state: 'Publicly accessible' },
      { title: 'Scheduling and Preview delivery', detail: 'Accepted locally; scheduling, background processing and email delivery are disabled on the public host.', state: 'Implemented locally' },
      { title: 'Quality evaluation', detail: 'Synthetic evaluation and independent-review gates remain active. Live AI quality is not represented by the demo.', state: 'In development' },
    ],
    milestone: { name: 'Interactive public demo', state: 'Completed', detail: 'The demo is live in this portfolio. Explore the inbox, calendar and approval history, then see how they come together in a daily briefing.', limitation: 'AI suggestions are simulated. Live analysis has not met quality targets. Google accounts are disconnected and no email is sent. Live email delivery is still unverified.' },
    roadmap: [
      { title: 'Secure workspace', state: 'Completed', detail: 'Approval workflow, tenant boundaries and durable simulated jobs.' },
      { title: 'Email analysis quality', state: 'In progress', detail: 'Email analysis runs locally and still needs independent quality review.' },
      { title: 'Calendar and briefings', state: 'Completed', detail: 'Calendar and briefings work locally. The public demo shows fictional meetings and saved briefings.' },
      { title: 'Portfolio preview', state: 'Completed', detail: 'Explore the workspace directly in the project window.' },
      { title: 'Scheduled background work', state: 'Deferred', detail: 'Automatic processing is disabled in the public demo.' },
      { title: 'Follow-ups and Telegram', state: 'Planned', detail: 'Bring follow-ups together and add optional Telegram notifications.' },
    ],
    ownership: 'I designed and implemented the application foundation, approval architecture, provider integration, deterministic briefings, secure deployment and evaluation tooling. Hosted demo acceptance is distinct from operational readiness.',
    showcase: {
      name: 'Avenor', source: 'synthetic demo',
      disclosure: 'Read-only fictional workspace. Analysis and sends are simulated. Google accounts are disconnected.',
      shots: [
        { src: '/showcase/avenor/0.webp', width: 1360, height: 900, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'Executive overview', caption: 'See pending reviews, meetings and inbox priorities together.', alt: 'Northstar Studio overview with four daily indicators' },
        { src: '/showcase/avenor/1.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Executive Inbox', caption: 'Check where the sample messages came from before reviewing them.', alt: 'Synthetic mailbox and synchronization history' },
        { src: '/showcase/avenor/2.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Approval Center', caption: 'Inspect the decision queue without sending a message.', alt: 'Pending quarterly project update in the approval queue' },
        { src: '/showcase/avenor/3.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Briefing schedule', caption: 'Review the schedule controls. Automatic delivery is disabled here.', alt: 'Morning and evening briefing settings with scheduling disabled' },
      ],
    },
    repository: { visibility: 'hidden' },
  },
  {
    slug:'sage',title:'Sage',category:'Desktop AI / Personal knowledge',
    tagline:'Your Personal AI Desktop Companion.',
    description:'Ask a question from a floating companion, then follow the answer back to the exact document version.',
    overview:'Sage lives on the Windows desktop. A small companion opens a quick chat or a full workspace without losing the conversation. Local inference keeps questions and documents on the machine and avoids metered AI calls.',
    problem:'A useful personal assistant needs to distinguish general advice from facts in private documents, even as those documents change.',
    status:'Local development · Technical preview',
    statusDetail:'The owner installed Sage 0.9.0 on Windows and accepted the personal technical preview after seven usability checks. Sage is now in maintenance. Its unsigned per-user Windows package checks local dependencies and preserves storage on uninstall. AI quality and security still need independent production qualification. This interactive tour uses fixed sample replies and contains no private records or hosted AI.',
    deployment:'local',previewUrl:'/sage/index.html',
    embedding:{state:'configured',note:'Explore a deterministic, synthetic demonstration. No sign-in or connection to a personal computer is required.'},
    technologyGroups:[
      {label:'Desktop',items:['WPF','WebView2','Next.js','TypeScript']},
      {label:'Services',items:['ASP.NET Core','PostgreSQL','pgvector','Ollama']},
    ],
    architecture:[
      {title:'One desktop session',detail:'WPF manages shortcuts, the tray and monitor placement. Mini and Full share one WebView2 session. Retaining that session improves continuity at a measurable memory cost.'},
      {title:'A private evidence path',detail:'The API authorizes a single collection. A worker extracts text and embeds passages. A fenced transaction publishes a complete revision while keeping older citations readable.'},
      {title:'Grounding before fluency',detail:'Exact vector search and identifier matching find passages. The model chooses references and the server verifies each quote. This limits free-form explanation but makes the evidence inspectable.'},
      {title:'Recovery',detail:'PostgreSQL stores documents alongside metadata and worker leases. Protected backups and deletion replay help prevent removed sources from reappearing.'},
    ],
    features:[
      {title:'Sage Buddy',detail:'Open Mini chat and expand without losing the thread.',state:'Implemented locally'},
      {title:'Knowledge',detail:'Index notes, text, Markdown, Word and text-based PDFs.',state:'Implemented locally'},
      {title:'Citations',detail:'Inspect original excerpts, compare versions and see insufficient evidence.',state:'Implemented locally'},
      {title:'Personalization',detail:'Choose topics and preferences without silently changing retrieval scope.',state:'Implemented locally'},
    ],
    milestone:{name:'Private Windows preview',state:'Completed',detail:'The application has passed automated persistence, provider and desktop checks. On a small synthetic workload, all thirteen expected source references were retrieved.',limitation:'Independent multilingual quality, mixed-display behavior and the 300 MiB desktop memory objective remain open.'},
    roadmap:[{title:'Independent evaluation',state:'Planned',detail:'Assess correctness, grounding, fluency and resource use on representative workloads.'},{title:'Windows distribution',state:'In progress',detail:'Qualify installation, servicing and recovery on clean machines.'}],
    ownership:'I designed and implemented the local desktop architecture, document pipeline, retrieval boundaries, recovery workflow and deterministic portfolio tour.',
    showcase: {
      name: 'Sage', source: 'mixed',
      disclosure: 'Windows desktop captures use synthetic notes. The cited answer uses a local model. Sage Mini and the browser tour show fixed replies.',
      shots: [
        { src: '/showcase/sage/answer.webp', width: 1180, height: 800, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'A grounded answer', caption: 'Sage answers a harvest question and cites the relevant passage.', alt: 'Local chat with a September harvest answer and document citation' },
        { src: '/showcase/sage/library.webp', width: 1180, height: 800, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Knowledge library', caption: 'Group notes by collection and check indexing progress.', alt: 'Orchard collection with a ready text file' },
        { src: '/showcase/sage/source.webp', width: 1180, height: 800, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Source inspection', caption: 'Follow a citation back to the version used in the answer.', alt: 'Source panel showing the cited line from Harvest.txt' },
        { src: '/showcase/sage/topics.webp', width: 1180, height: 800, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Topic controls', caption: 'Keep related chats together and choose a collection separately.', alt: 'Light theme with Orchard and General topic controls' },
        { src: '/showcase/sage/mini.webp', width: 408, height: 544, featured: false, orientation: 'portrait', layout: 'compact',
          title: 'Sage Mini', caption: 'Ask a quick question in the compact window. This reply is simulated.', alt: 'Portrait chat window displaying a deterministic simulation notice' },
        { src: '/showcase/sage/tour.webp', width: 440, height: 540, featured: false, orientation: 'portrait', layout: 'compact',
          title: 'Sage Buddy', caption: 'Open a sample chat from the companion in the browser tour. The Windows version floats on the desktop.', alt: 'Sage Buddy launcher in the synthetic browser demo' },
      ],
    },
    repository:{visibility:'public',url:'https://github.com/jmnaidas/sage-chatbot'},
  },
  {
    slug: 'frameon', title: 'FrameOn', category: 'Cinematic Intelligence',
    tagline: 'Your moments. Reimagined.',
    description: 'Plan a short film and explore photo treatments with a controlled local media pipeline.',
    overview: 'FrameOn turns a brief and a collection of approved clips into a proposed edit. Review the sequence, ask for a shorter cut or pair it with an enhanced photo.',
    problem: 'Choosing shots, finding a rhythm and preparing several versions of the same story can take longer than capturing it.',
    status: 'Controlled Local Technical Preview',
    statusDetail: 'The desktop workflow runs locally on approved samples. The public interactive simulation illustrates a film proposal, a revision and a companion photo.',
    deployment: 'local',
    previewUrl: 'https://frameon-ai.vercel.app/',
    embedding: { state: 'configured', note: 'Interactive simulation using illustrated scenes. No uploads, live inference or access to private media.' },
    technologyGroups: [
      { label: 'Application', items: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite'] },
      { label: 'Intelligence & media', items: ['Ollama', 'PyTorch', 'OpenCV', 'FFmpeg', 'NVIDIA NVENC'] },
      { label: 'Integration', items: ['MCP', 'Google Drive API'] },
    ],
    architecture: [
      { title: 'From brief to blueprint', detail: 'A local model proposes a direction. Timing and selection checks flag requests that need more footage.' },
      { title: 'Rendering and recovery', detail: 'A worker claims jobs from SQLite, renders with FFmpeg and verifies outputs before delivery.' },
    ],
    features: [
      { title: 'Video creation', detail: 'Plan a sequence, choose music or silence and revise the cut in plain language.', state: 'Implemented locally' },
      { title: 'Photo enhancement', detail: 'Adjust exposure and white balance, reduce noise and enlarge images with 2× Lanczos interpolation.', state: 'Implemented locally' },
      { title: 'Personalized workflows', detail: 'Reuse creative profiles, schedule jobs and follow progress through local notifications.', state: 'Implemented locally' },
      { title: 'Controlled integrations', detail: 'Submit authorized jobs over local MCP and transfer selected test files through Google Drive.', state: 'Implemented locally' },
    ],
    milestone: {
      name: 'Controlled Local Technical Preview', state: 'Completed',
      detail: 'Validated sample workflows include video revisions, photo processing, scheduled jobs and recovery.',
      limitation: 'Decoder isolation is incomplete. Personal media and live remote commands remain disabled. Cinematic quality, automatic person removal and reconstruction have yet to meet their acceptance thresholds.',
    },
    roadmap: [
      { title: 'Security qualification', state: 'Planned', detail: 'Isolate remaining decoders and validate dependency updates before admitting selected personal media.' },
      { title: 'Personal-media processing', state: 'Deferred', detail: 'Require explicit file authorization after security checks pass.' },
      { title: 'Creative quality refinement', state: 'Planned', detail: 'Improve framing, pacing and continuity across mixed photographs and footage.' },
      { title: 'Remote automation', state: 'Deferred', detail: 'Qualify command authorization and recovery beyond the current simulation.' },
    ],
    ownership: 'I designed the local creative workflow, media pipeline, job recovery and permission boundaries, and evaluated the results on controlled samples.',
    showcase: {
      name: 'FrameOn', source: 'synthetic demo',
      disclosure: 'An illustrated simulation of a creative brief. No media uploads, inference or rendering occur in this demo.',
      shots: [
        { src: '/showcase/frameon/0.webp', width: 1360, height: 1200, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'From brief to sequence', caption: 'Review a proposed 15-second film with three timed scenes.', alt: 'Illustrated sunset and scene list for Last light on the lake' },
        { src: '/showcase/frameon/revision.webp', width: 988, height: 300, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Revision options', caption: 'Compare the proposed nine-second cut with the original and review a suggested photo adjustment. These are simulated edits.', alt: 'Expanded sample film, shorter revision and companion photo options' },
      ],
    },
    repository: { visibility: 'private' },
  },
  {
    slug: 'tripweave', title: 'TripWeave', category: 'Collaborative travel',
    tagline: 'Travel together. Plan intelligently.',
    description: 'A private travel app for families to plan together, join by QR code and track shared expenses offline.',
    overview: 'TripWeave v1.1 runs privately on Render with persistent Neon PostgreSQL storage. Families can plan a day, agree on a meeting point and reconcile expenses from their phones. The public preview is a separate, fictional Kyoto trip.',
    problem: 'Meeting points get buried in chat, and a dropped connection can leave someone’s expenses out of the group total.',
    status: 'Personal v1.1', statusDetail: 'The private app is deployed for remote and offline use. Explore the public demo below without signing in.',
    liveUrl: 'https://tripweave-app-ai.vercel.app/', deployment: 'deployed',
    embedding: { state: 'verified', note: 'Fictional data only. The demo resets on reload.' },
    technologyGroups: [
      { label: 'Hosted client', items: ['React', 'TypeScript', 'PWA', 'Encrypted offline storage', 'Web Crypto'] },
      { label: 'Hosted services', items: ['ASP.NET Core 10', 'C#', 'EF Core 10', 'SignalR', 'Render', 'Neon PostgreSQL 18', 'Docker'] },
      { label: 'Local development only', items: ['Hangfire', 'Python', 'FastAPI', 'Ollama', 'Receipt OCR'] },
      { label: 'Public demo', items: ['React', 'Vite', 'Vercel'] },
    ],
    architecture: [
      { title: 'Private by design', detail: 'The app and API share one HTTPS origin. Cookies carry revocable sessions. The server protects authentication keys in PostgreSQL so sessions survive restarts.' },
      { title: 'A repeatable split', detail: 'Each expense keeps its exchange rate. The server allocates leftover centavos in a stable order and checks that every share adds up to the original total.' },
    ],
    features: [
      { title: 'Family access', detail: 'Four travelers joined a test trip through individual, single-use QR invitations without creating accounts. Organizers can revoke access.', state: 'Private deployment' },
      { title: 'Shared Wallet', detail: 'Record PHP and CNY purchases, choose among four split methods and track repayments. Only the recipient can confirm a settlement.', state: 'Private deployment' },
      { title: 'Offline travel kit', detail: 'Organizers can allow up to 30 days of encrypted itinerary access. Expense drafts survive expiry and sync without duplicates after interrupted requests.', state: 'Private deployment' },
      { title: 'Backup and recovery', detail: 'A portable encrypted backup restored two sample trips with all six expenses reconciled.', state: 'Private deployment' },
      { title: 'Interactive Kyoto trip', detail: 'Try an itinerary, dinner poll and yen calculator. Travel Buddy uses fixed examples for AI and receipt scanning.', state: 'Publicly accessible' },
    ],
    milestone: { name: 'Remote and Offline Personal Technical Preview — v1.1', state: 'Completed', detail: 'Release v1.1.0-personal-preview.1 passed hosted tests for collaboration, financial reconciliation, restart recovery and offline synchronization.', limitation: 'Mobile tests used browser emulation. Physical devices and mainland China connectivity remain unverified. This release is intended for personal use.' },
    roadmap: [
      { title: 'Real-device testing', state: 'Planned', detail: 'Check installation, storage retention and multi-day offline use on Android and iPhone.' },
      { title: 'Connectivity in transit', state: 'Planned', detail: 'Test access on mainland China networks and recovery from longer outages. Downloadable schedules provide a fallback.' },
      { title: 'Document and AI tools', state: 'Deferred', detail: 'Keep uploads, OCR and model inference local pending stronger processing isolation and accuracy checks.' },
    ],
    ownership: 'I built the trip permissions, expense calculations and offline sync, deployed the private app and tested recovery from an encrypted backup.',
    showcase: {
      name: 'TripWeave', source: 'synthetic demo',
      disclosure: 'These views use fictional Kyoto data from the public demo. Private trips and accounts stay separate.',
      shots: [
        { src: '/showcase/tripweave/0.webp', width: 1180, height: 1023, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'Today in Kyoto', caption: 'Find the next stop and meeting point at a glance.', alt: 'Kyoto day overview with an 08:30 meeting at Kiyomizu-dera' },
        { src: '/showcase/tripweave/1.webp', width: 1180, height: 1026, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'A day in the old town', caption: 'Check off each stop as the day unfolds.', alt: 'April 8 itinerary with one of three stops visited' },
        { src: '/showcase/tripweave/2.webp', width: 1180, height: 1075, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Choosing dinner', caption: 'Change a vote and compare the group’s choices.', alt: 'Fictional dinner poll with Riverside bento selected' },
        { src: '/showcase/tripweave/3.webp', width: 1180, height: 1243, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Splitting a bill', caption: 'See how the sample Wallet divides a yen total.', alt: 'Dark mode Wallet showing a dinner split and settlement preview' },
        { src: '/showcase/tripweave/4.webp', width: 386, height: 394, featured: false, orientation: 'portrait', layout: 'compact',
          title: 'Travel Buddy on mobile', caption: 'Explore simulated suggestions without sending personal data.', alt: 'Mobile Travel Buddy with sample planning tools' },
      ],
    },
    repository: { visibility: 'private' },
  },
  {
    slug: 'itrush', title: 'IT Rush 2.0: Tech Empire', category: 'Game development / Time management',
    tagline: 'Keep the office running, one shift at a time.',
    description: 'Grow a helpdesk into four departments. Repair devices, keep servers online and ship software across 50 shifts.',
    overview: 'Start with a single PC and a queue of impatient coworkers. Spend the first credits on a faster drive or save for another bench. By the final chapter, a rack fault can stall a software release while repair jobs pile up.',
    problem: 'Can you cool a server, roll back a faulty release and keep the helpdesk moving with the same crew?',
    status: 'Playable beta · v2.0.0-beta.1', statusDetail: 'Play here or open the standalone game to prepare it for offline use. Windows remains on the separate v0.2 beta.',
    deployment: 'deployed', liveUrl: 'https://itrush-game-web.vercel.app/',
    embedding: { state: 'verified', note: 'Install from the standalone game. Saves in the preview may be separate. Export a backup before changing browsers.' },
    technologyGroups: [
      { label: 'Browser', items: ['JavaScript', 'Responsive HTML and CSS', 'Web Audio API'] },
      { label: 'Offline', items: ['Service worker', 'Cache Storage', 'Local saves'] },
      { label: 'Delivery', items: ['Playwright', 'GitHub', 'Vercel'] },
    ],
    architecture: [
      { title: 'One clock for four teams', detail: 'The simulation tracks deadlines, bench capacity and server health together. Pausing freezes the clock and saves the current repair.' },
      { title: 'Offline updates', detail: 'A service worker checks asset integrity before replacing the previous cache. Existing game tabs can finish a shift before an update takes over.' },
    ],
    features: [
      { title: 'Five chapters', detail: 'Play 50 career days from the first login request to a company-wide emergency. Choose Junior for hints and longer deadlines.', state: 'Publicly accessible' },
      { title: 'Hands-on repairs', detail: 'Free a printer jam, fit a battery, reconnect cables and remove screen screws in diagonal pairs.', state: 'Publicly accessible' },
      { title: 'Office upgrades', detail: 'Choose from 25 purchases including extra benches, automated testing, specialists and Bolt, a reassignable robot.', state: 'Publicly accessible' },
      { title: 'Operations', detail: 'Reroute network traffic, distribute power and decide whether to ship or roll back a release.', state: 'Publicly accessible' },
      { title: 'Travel play', detail: 'Prepare the standalone PWA online, test offline on your device and keep separate progress in four local profiles.', state: 'Publicly accessible' },
    ],
    milestone: { name: 'Tech Empire browser beta', state: 'Completed', detail: 'The five-chapter campaign is live. Classic remains available from the game menu.', limitation: 'Physical phone installation and long trips still need testing. Clearing site data can remove saves and offline files.' },
    roadmap: [
      { title: 'Device testing', state: 'Planned', detail: 'Check installation, backgrounding and airplane-mode restarts on Android and iPhone.' },
      { title: 'Shift balance', state: 'Planned', detail: 'Use player feedback to tune rushes and challenge days.' },
    ],
    ownership: 'I designed the ticket workflows, connected four departments through a shared simulation and tested campaign progression, save migration and interrupted offline updates.',
    showcase: {
      name: 'IT Rush', source: 'gameplay',
      disclosure: 'Production browser gameplay captured with test profiles, including mobile viewport emulation.',
      shots: [
        { src: '/showcase/itrush/beta-repair.webp', width: 1360, height: 900, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'A cracked screen', caption: 'Remove the corner screws in diagonal pairs before fitting a new panel.', alt: 'Workshop board with a partly disassembled screen' },
        { src: '/showcase/itrush/beta-home.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'First day', caption: 'Start a career, try a short shift or play for an Endless record.', alt: 'Career briefing and player controls' },
        { src: '/showcase/itrush/beta-desk.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Call the next customer', caption: 'Bring in a second request early and watch both deadlines.', alt: 'Helpdesk calls with separate patience timers' },
        { src: '/showcase/itrush/beta-market.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Hiring decisions', caption: 'Choose which jobs to automate with earned credits.', alt: 'Staff and automation purchases in the marketplace' },
        { src: '/showcase/itrush/beta-staff.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Delegate a repair', caption: 'Let a technician work while you take another call.', alt: 'Repair assigned to a technician while Bolt covers the desk' },
        { src: '/showcase/itrush/beta-rack.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Keep the racks cool', caption: 'Reserve power slows processing but limits damage while you cool each rack.', alt: 'Three racks with individual temperatures and reserve enabled' },
        { src: '/showcase/itrush/beta-release.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Build, test, ship', caption: 'Put the stages in order before sending work to the queue.', alt: 'Software pipeline after scheduling a build' },
        { src: '/showcase/itrush/beta-storm.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'The Perfect Storm', caption: 'A live crash and a hot rack compete for attention on Day 50.', alt: 'Final shift showing simultaneous delivery and infrastructure incidents' },
        { src: '/showcase/itrush/beta-mobile.webp', width: 390, height: 844, featured: false, orientation: 'portrait', layout: 'compact',
          title: 'Reconnect the ports', caption: 'Select a lead and its numbered socket using touch controls.', alt: 'Portrait repair board with cable A selected' },
        { src: '/showcase/itrush/beta-pause.webp', width: 390, height: 844, featured: false, orientation: 'portrait', layout: 'compact',
          title: 'Leave and return', caption: 'Resume a saved shift or export a local backup.', alt: 'Paused portrait game with profile and backup options' },
      ],
    },
    repository: { visibility: 'private' },
  },
  {
    slug: 'pulseops', title: 'PulseOps', category: 'Engineering operations',
    tagline: 'Every project. Every signal. One platform.',
    description: 'Investigate a slow checkout, trace a failed job and decide whether a release is ready.',
    overview: 'PulseOps is a unified engineering intelligence and operations platform. One project workspace connects service health to delivery evidence and engagement.',
    problem: 'A passing build can hide an unresolved incident. Engineers need the checks, tasks and test history together before making a release decision.',
    status: 'Interactive demo', statusDetail: 'First release candidate with a private local workspace and a resettable synthetic demo.',
    liveUrl: 'https://pulseops-observability-ten.vercel.app/', deployment: 'deployed',
    embedding: { state: 'verified', note: 'Fictional projects only. Changes reset on reload.' },
    technologyGroups: [
      { label: 'Browser', items: ['JavaScript', 'HTML', 'CSS', 'SVG'] },
      { label: 'Local workspace', items: ['Node.js 24', 'SQLite'] },
      { label: 'Verification', items: ['Playwright', 'Node test runner'] },
    ],
    architecture: [
      { title: 'Two execution profiles', detail: 'The static demo runs in memory. The authenticated local server stores private records in SQLite and limits checks to approved endpoints.' },
      { title: 'Shared intelligence', detail: 'Deterministic rules compare checks, blockers, test evidence and open tasks. Recommendations never approve deployments.' },
    ],
    features: [
      { title: 'Observe', detail: 'Explore latency and correlated events.', state: 'Publicly accessible' },
      { title: 'API Sentinel', detail: 'Acknowledge an incident and simulate recovery.', state: 'Publicly accessible' },
      { title: 'LinkPulse', detail: 'Compare aggregate clicks across time windows without tracking visitors.', state: 'Publicly accessible' },
      { title: 'DevTrack', detail: 'Update a milestone and review test evidence.', state: 'Publicly accessible' },
      { title: 'Private workspace', detail: 'Persist projects and schedule approved HTTPS checks.', state: 'Implemented locally' },
    ],
    milestone: { name: 'First release candidate', state: 'In progress', detail: 'Four engineering workflows share one evidence-based briefing.', limitation: 'Public data and incidents are simulated.' },
    roadmap: [
      { title: 'Trace analysis', state: 'Planned', detail: 'Add span relationships and richer dependency timelines.' },
      { title: 'Delivery evidence', state: 'Planned', detail: 'Connect workflow runs to individual releases.' },
    ],
    ownership: 'I built the monitoring logic, delivery journal, local API and isolated browser demonstration.',
    showcase: {
      name: 'PulseOps', source: 'synthetic demo',
      disclosure: 'Synthetic, in-memory service data. The briefing illustrates a workflow without live telemetry or model inference.',
      shots: [
        { src: '/showcase/pulseops/0.webp', width: 1360, height: 900, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'Service overview', caption: 'Spot a degraded checkout service and its open incident.', alt: 'Orbit Pay dashboard with a latency spike and failed tests' },
        { src: '/showcase/pulseops/1.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Latency and events', caption: 'Compare response times with host activity over a selected interval.', alt: 'Response time chart above a host snapshot' },
        { src: '/showcase/pulseops/2.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Incident response', caption: 'Inspect a threshold breach and the available recovery simulation.', alt: 'Monitor panel with a degraded service and acknowledgment control' },
        { src: '/showcase/pulseops/3.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Traffic analysis', caption: 'Compare click volume across the selected reporting period.', alt: 'Seven-day clicks chart with a rising trend' },
      ],
    },
    repository: { visibility: 'private' },
  },
  {
    "slug": "spendly",
    "title": "Spendly",
    "category": "Personal Financial Intelligence Platform",
    "tagline": "Know your money. Own your decisions.",
    "description": "Follow cash, card debt and savings across accounts. See how one purchase affects a budget and several billing cycles.",
    "overview": "Spendly separates purchases, billing schedules and payments. Try a fictional household in the browser or explore the private prototype through synthetic screenshots.",
    "problem": "Counting a card purchase and its repayment as expenses overstates monthly spending.",
    "status": "Synthetic demo live",
    "statusDetail": "The private prototype runs locally and remains separate from the public site.",
    "liveUrl": "https://spendly-finance-iota.vercel.app/",
    "deployment": "deployed",
    "embedding": {
      "state": "verified",
      "note": "All data is fictional. Reload or reset to start again."
    },
    "technologyGroups": [
      {
        "label": "Interface",
        "items": [
          "React 19",
          "TypeScript",
          "Vite"
        ]
      },
      {
        "label": "Ledger",
        "items": [
          "ASP.NET Core 10",
          "EF Core",
          "PostgreSQL"
        ]
      },
      {
        "label": "Extraction and tests",
        "items": [
          "Python",
          "FastAPI",
          "Playwright",
          "Docker"
        ]
      }
    ],
    "architecture": [
      {
        "title": "A balanced journal",
        "detail": "Each currency balances independently. Reversals preserve the original transactions."
      },
      {
        "title": "Two separate applications",
        "detail": "The demo runs in the browser. The local ledger uses owner authentication, optional MFA and restricted database permissions."
      },
      {
        "title": "Testing the edge cases",
        "detail": "PostgreSQL tests cover simultaneous retries, leap-year installments and partial repayments across overlapping statements. Browser checks cover four screen widths."
      }
    ],
    "features": [
      {
        "title": "Interactive household",
        "detail": "Approve a sample fare, record a fictional repayment and reset the demo.",
        "state": "Publicly accessible"
      },
      {
        "title": "Card statements",
        "detail": "Match partial repayments to issued statements and track principal separately.",
        "state": "Implemented locally"
      },
      {
        "title": "Spending limits",
        "detail": "Compare net expenses with saved monthly budgets.",
        "state": "Implemented locally"
      },
      {
        "title": "Import review",
        "detail": "Review synthetic CSV entries before posting.",
        "state": "Implemented locally"
      }
    ],
    "milestone": {
      "name": "Private prototype",
      "state": "In progress",
      "detail": "Ledger, card facilities and statement allocation work locally.",
      "limitation": "Synthetic testing only. Real financial data onboarding remains unqualified."
    },
    "roadmap": [
      {
        "title": "Statement processing",
        "state": "In progress",
        "detail": "Connect the PDF adapter to a recoverable review queue."
      },
      {
        "title": "Recovery",
        "state": "Planned",
        "detail": "Verify recovery after loss of the Windows profile."
      }
    ],
    "ownership": "I built the journal, statement review workflow, private application and public demo.",
    "repository": {
      "visibility": "private"
    },
    "showcase": {
      "name": "Spendly",
      "source": "mixed",
      "disclosure": "All balances are synthetic. The public demo simulates a household. Private screens show the local prototype.",
      "shots": [
        {
          "src": "/showcase/spendly/Overview-1366.webp",
          "width": 1366,
          "height": 900,
          "title": "A month in review",
          "caption": "Compare cash, savings and card debt for a fictional household.",
          "alt": "A month in review. Compare cash, savings and card debt for a fictional household.",
          "featured": true,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/spendly/private-1440.webp",
          "width": 1440,
          "height": 900,
          "title": "The private ledger",
          "caption": "A repayment reduces debt without increasing spending.",
          "alt": "The private ledger. A repayment reduces debt without increasing spending.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/spendly/private-cards.webp",
          "width": 1050,
          "height": 1243,
          "title": "One shared limit",
          "caption": "The private prototype schedules principal across a leap-year February.",
          "alt": "One shared limit. The private prototype schedules principal across a leap-year February.",
          "featured": false,
          "orientation": "portrait",
          "layout": "compact"
        },
        {
          "src": "/showcase/spendly/Import-1366.webp",
          "width": 1366,
          "height": 900,
          "title": "Review a discrepancy",
          "caption": "The demo highlights a rail fare that needs approval.",
          "alt": "Review a discrepancy. The demo highlights a rail fare that needs approval.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/spendly/Planning-1366.webp",
          "width": 1366,
          "height":  998,
          "title": "A trip within the budget",
          "caption": "The household reserves part of its savings for Baguio.",
          "alt": "A trip within the budget. The household reserves part of its savings for Baguio.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/spendly/Insights-1366.webp",
          "width": 1366,
          "height": 900,
          "title": "Understanding surplus",
          "caption": "Compare income and net expenses in the demo.",
          "alt": "Understanding surplus. Compare income and net expenses in the demo.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/spendly/private-390.webp",
          "width": 390,
          "height": 844,
          "title": "Mobile ledger",
          "caption": "The private app groups statement controls below the PHP summary.",
          "alt": "Mobile ledger. The private app groups statement controls below the PHP summary.",
          "featured": false,
          "orientation": "portrait",
          "layout": "compact"
        }
      ]
    }
  },
  {
    "slug": "office-reset",
    "title": "Office Reset",
    "category": "Game development / Simulation",
    "tagline": "From chaos to order.",
    "description": "Clean stained desks, get computers online and turn a cluttered office into a working headquarters. Spend earned coins on tools and better gear.",
    "overview": "Clean. Organize. Restore. Upgrade. Start with five bag slots, a cloth and a broom. Each of the 160 desks needs a chair, a clean surface and a full set of equipment before you can connect it. A single offline campaign spans eight departments and 6,000 tasks.",
    "problem": "How can a few minutes of cleaning and sorting make a visible difference across a whole office?",
    "status": "v0.4 · Personal release",
    "statusDetail": "Workplace Restoration Simulator · Corporate Headquarters. Touch controls tested in browser emulation. Physical phone checks are pending.",
    "liveUrl": "https://cablechaos-game.vercel.app/",
    "deployment": "deployed",
    "embedding": {
      "state": "verified",
      "note": "Click inside to capture the mouse. Open separately for installation and offline saves. Embedded storage can be separate."
    },
    "technologyGroups": [
      {
        "label": "Simulation",
        "items": [
          "Three.js",
          "TypeScript",
          "Instanced meshes"
        ]
      },
      {
        "label": "Interface",
        "items": [
          "React",
          "Vite"
        ]
      },
      {
        "label": "Offline",
        "items": [
          "IndexedDB",
          "Service workers",
          "Web App Manifest"
        ]
      },
      {
        "label": "Qualification",
        "items": [
          "Vitest",
          "Playwright"
        ]
      }
    ],
    "architecture": [
      {
        "title": "5,200 objects in one building",
        "detail": "A seeded layout scatters supplies across desks and floors. Nearby items share geometry and distant objects leave the rendering list."
      },
      {
        "title": "Progress without duplicate rewards",
        "detail": "Completed activities determine coin earnings. Separate installation kits keep every workstation solvable even after all the spare parts are filed."
      },
      {
        "title": "Recovery between sessions",
        "detail": "IndexedDB keeps a previous checkpoint. The service worker verifies asset contents before reporting offline readiness."
      }
    ],
    "features": [
      {
        "title": "First-person restoration",
        "detail": "Collect loose equipment, recycle rubbish and clean stains in passes.",
        "state": "Publicly accessible"
      },
      {
        "title": "Workstation setup",
        "detail": "Return chairs, install four components and bring desks and rack consoles online.",
        "state": "Publicly accessible"
      },
      {
        "title": "Upgrade Market",
        "detail": "Spend earned coins on faster movement, a bigger bag and cleaning tools.",
        "state": "Publicly accessible"
      },
      {
        "title": "Offline sessions",
        "detail": "Resume with the same carried IDs, export a backup or restore a previous checkpoint.",
        "state": "Publicly accessible"
      }
    ],
    "milestone": {
      "name": "Product evolution",
      "state": "Completed",
      "detail": "Office Reset brings together sorting, cleaning, furniture, equipment deployment and rack restoration in one persistent workplace.",
      "limitation": "One deterministic map. Hardware performance and installation still need real-device testing."
    },
    "roadmap": [
      {
        "title": "00 · Concept and technical planning",
        "detail": "Define a hands-on cable organization game that can resume offline after short interruptions.",
        "state": "Completed"
      },
      {
        "title": "0.1 · Cable management prototype",
        "detail": "Test guided routing, equipment activation and local saves at four miniature workbenches.",
        "state": "Completed"
      },
      {
        "title": "0.2 · Gameplay Reimagined",
        "detail": "Move into a first-person bedroom with object placement, wiping and cable connections. Owner playtesting called for a longer challenge and quicker controls.",
        "state": "Completed"
      },
      {
        "title": "Batch 04 · The Great IT Cleanup",
        "detail": "Replace the bedroom with eight connected departments, 5,000 sortable items and a skill tree.",
        "state": "Completed"
      },
      {
        "title": "Batch 05 · Office Reset",
        "detail": "Rename Cable Chaos after playtesting revealed that orderly receiving rows left too little room for discovery. Scatter items, add workstation assembly and replace skill points with a coin market.",
        "state": "Completed"
      },
      {
        "title": "Next · Device qualification",
        "detail": "Check comfort, sustained frame times and airplane-mode recovery on physical Android and iPhone devices.",
        "state": "Planned"
      }
    ],
    "ownership": "Original facility, equipment models, interaction design, progression rules and offline recovery.",
    "repository": {
      "visibility": "private"
    },
    "showcase": {
      "name": "Office Reset · Corporate Headquarters",
      "source": "gameplay",
      "disclosure": "Browser gameplay with an emulated touch layout. The final three images trace earlier releases of Cable Chaos.",
      "shots": [
        {
          "src": "/showcase/office-reset/entrance.webp",
          "title": "Production floor",
          "caption": "A dirty desk and a displaced chair mark the first job.",
          "alt": "Production floor — A dirty desk and a displaced chair mark the first job.",
          "featured": true,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        },
        {
          "src": "/showcase/office-reset/five.webp",
          "title": "Five at once",
          "caption": "Carry several items before returning to a cabinet.",
          "alt": "Five at once — Carry several items before returning to a cabinet.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        },
        {
          "src": "/showcase/office-reset/wipe.webp",
          "title": "Desktop cleaning",
          "caption": "Use the cloth to clear stains in passes.",
          "alt": "Desktop cleaning — Use the cloth to clear stains in passes.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        },
        {
          "src": "/showcase/office-reset/sweep.webp",
          "title": "Floor care",
          "caption": "Use the broom on the floor near the first desk.",
          "alt": "Floor care — Use the broom on the floor near the first desk.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        },
        {
          "src": "/showcase/office-reset/install.webp",
          "title": "Installation",
          "caption": "Fit the equipment before connecting the workstation.",
          "alt": "Installation — Fit the equipment before connecting the workstation.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        },
        {
          "src": "/showcase/office-reset/online.webp",
          "title": "Back online",
          "caption": "A green display confirms that the workstation is ready.",
          "alt": "Back online — A green display confirms that the workstation is ready.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        },
        {
          "src": "/showcase/office-reset/server.webp",
          "title": "Server room",
          "caption": "Rack consoles have their own installation bays.",
          "alt": "Server room — Rack consoles have their own installation bays.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        },
        {
          "src": "/showcase/office-reset/market.webp",
          "title": "Upgrade Market",
          "caption": "Spend coins from completed work on permanent upgrades.",
          "alt": "Upgrade Market — Spend coins from completed work on permanent upgrades.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        },
        {
          "src": "/showcase/office-reset/phone-held.webp",
          "title": "Touch controls",
          "caption": "The landscape layout keeps the bag and actions within reach.",
          "alt": "Touch controls — The landscape layout keeps the bag and actions within reach.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 844,
          "height": 390
        },
        {
          "src": "/showcase/office-reset/archive-prototype.webp",
          "title": "Archive · Version 0.1",
          "caption": "The original guided cable workbench.",
          "alt": "Archive · Version 0.1 — The original guided cable workbench.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1280,
          "height": 720
        },
        {
          "src": "/showcase/office-reset/archive-bedroom.webp",
          "title": "Archive · Version 0.2",
          "caption": "Golden hour explored first-person room restoration.",
          "alt": "Archive · Version 0.2 — Golden hour explored first-person room restoration.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1000,
          "height": 600
        },
        {
          "src": "/showcase/office-reset/archive-entrance.webp",
          "title": "Archive · Version 0.3",
          "caption": "Start at A01 and find the loose CAT5e leads.",
          "alt": "Cable Storage — Start at A01 and find the loose CAT5e leads.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard",
          "width": 1100,
          "height": 630
        }
      ]
    }
  },
  {
    "slug": "crownchaos",
    "title": "Crown Chaos",
    "category": "Game development / Mobile web",
    "tagline": "One crown. Everyone wants it.",
    "description": "Steal the crown across five arenas with twelve powers and six ways to play. Challenge bots offline or invite friends to a private match with a QR code.",
    "overview": "Royal Mayhem brings twelve powers to the chase. Blink through a portal, dodge moving pillars or defend a teammate. Drag to steer and tap to steal, dash or use a stored power. On a keyboard use WASD, Space, Shift and E.",
    "problem": "Give families short games they can play together while waiting, with solo practice when disconnected.",
    "status": "Playable · Private multiplayer",
    "statusDetail": "Play solo in this preview or open the game separately for private online matches. Creating a room requires a host key. Guests need only the invitation.",
    "deployment": "deployed",
    "embedding": {
      "state": "verified",
      "note": "Play solo here. Open externally to install and prepare offline play."
    },
    "technologyGroups": [
      {
        "label": "Game",
        "items": [
          "Phaser",
          "React",
          "TypeScript",
          "Vite"
        ]
      },
      {
        "label": "Connectivity",
        "items": [
          "WebSocket",
          "Cloudflare Workers",
          "Durable Objects",
          "Node.js",
          "Service worker"
        ]
      },
      {
        "label": "Delivery & testing",
        "items": [
          "IndexedDB",
          "PWA",
          "Vercel",
          "Node test runner",
          "Playwright"
        ]
      }
    ],
    "architecture": [
      {
        "title": "Shared rules",
        "detail": "The same simulation runs in the browser for solo play, on Cloudflare for private online rooms and on Node.js for optional desktop LAN play."
      },
      {
        "title": "Offline preparation",
        "detail": "A service worker checks cached assets. Local browser storage keeps controls, results and the cosmetic collection."
      },
      {
        "title": "Room authority",
        "detail": "A Durable Object validates actions and publishes snapshots over WSS. Reconnection rotates the session key."
      }
    ],
    "features": [
      {
        "title": "Offline play",
        "detail": "Open externally and wait for Offline Ready before testing airplane mode.",
        "state": "Publicly accessible"
      },
      {
        "title": "Six modes",
        "detail": "Chase one crown or two, race to a target, survive the ring, face chaos events or score for a team.",
        "state": "Publicly accessible"
      },
      {
        "title": "Solo matches",
        "detail": "Choose up to seven bots and three difficulty levels.",
        "state": "Publicly accessible"
      },
      {
        "title": "Royal Collection",
        "detail": "Earn coins and twelve achievements on this device. Unlock new looks for your next round.",
        "state": "Publicly accessible"
      },
      {
        "title": "Private online rooms",
        "detail": "Use an invitation QR or code. Return after a disconnect and rematch in the same room.",
        "state": "Private deployment"
      },
      {
        "title": "Desktop LAN",
        "detail": "A separate Node host serves games on a trusted local network.",
        "state": "Implemented locally"
      }
    ],
    "milestone": {
      "name": "Royal Mayhem family playtest",
      "state": "In progress",
      "detail": "Production browser tests completed an online match with three clients, a guest refresh and a rematch.",
      "limitation": "Physical phone testing is pending. Offline multiplayer between phones is unavailable."
    },
    "roadmap": [
      {
        "title": "Mixed devices",
        "state": "Planned",
        "detail": "Test on Android and iPhone with mobile data off."
      },
      {
        "title": "Peer connections",
        "state": "In progress",
        "detail": "Test local WebRTC signaling without a relay on real phones and isolated hotspots."
      }
    ],
    "ownership": "John Marie Naidas",
    "repository": {
      "visibility": "private"
    },
    "showcase": {
      "name": "Crown Chaos",
      "source": "gameplay",
      "disclosure": "Browser captures of the public solo game and a local test lobby. Invitation details are masked.",
      "shots": [
        {
          "src": "/showcase/crownchaos/court.webp",
          "width": 900,
          "height": 480,
          "title": "Royal Courtyard",
          "caption": "Track the crown on the minimap.",
          "alt": "Royal Courtyard — Track the crown on the minimap.",
          "featured": true,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/crownchaos/blink.webp",
          "width": 900,
          "height": 480,
          "title": "Blink",
          "caption": "Jump ahead and cross the courtyard through a portal.",
          "alt": "Blink — Jump ahead and cross the courtyard through a portal.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/crownchaos/ice.webp",
          "width": 900,
          "height": 480,
          "title": "Slippery Kingdom",
          "caption": "Slide across the ice in Golden Crown.",
          "alt": "Slippery Kingdom — Slide across the ice in Golden Crown.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/crownchaos/ruins.webp",
          "width": 900,
          "height": 480,
          "title": "Enchanted Ruins",
          "caption": "Chase two crowns in Double Trouble.",
          "alt": "Enchanted Ruins — Chase two crowns in Double Trouble.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/crownchaos/inferno.webp",
          "width": 900,
          "height": 480,
          "title": "Inferno Fortress",
          "caption": "Dodge hazards in Chaos Mode.",
          "alt": "Inferno Fortress — Dodge hazards in Chaos Mode.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/crownchaos/sky.webp",
          "width": 900,
          "height": 480,
          "title": "Skybound Kingdom",
          "caption": "Share points in Team Kingdoms.",
          "alt": "Skybound Kingdom — Share points in Team Kingdoms.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/crownchaos/survival.webp",
          "width": 900,
          "height": 480,
          "title": "Royal Survival",
          "caption": "Stay inside the shrinking ring.",
          "alt": "Royal Survival — Stay inside the shrinking ring.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/crownchaos/home.webp",
          "width": 390,
          "height": 850,
          "title": "Royal Mayhem",
          "caption": "Choose offline solo or a private room.",
          "alt": "Royal Mayhem — Choose offline solo or a private room.",
          "featured": false,
          "orientation": "portrait",
          "layout": "compact"
        },
        {
          "src": "/showcase/crownchaos/setup.webp",
          "width": 900,
          "height": 960,
          "title": "Choose a contender",
          "caption": "Configure a solo round.",
          "alt": "Choose a contender — Configure a solo round.",
          "featured": false,
          "orientation": "portrait",
          "layout": "compact"
        },
        {
          "src": "/showcase/crownchaos/results.webp",
          "width": 900,
          "height": 663,
          "title": "Round results",
          "caption": "Compare scores and collect Royal Coins.",
          "alt": "Round results — Compare scores and collect Royal Coins.",
          "featured": false,
          "orientation": "landscape",
          "layout": "standard"
        },
        {
          "src": "/showcase/crownchaos/collection.webp",
          "width": 390,
          "height": 1660,
          "title": "Royal Collection",
          "caption": "Spend earned coins on cosmetic unlocks.",
          "alt": "Royal Collection — Spend earned coins on cosmetic unlocks.",
          "featured": false,
          "orientation": "portrait",
          "layout": "compact"
        },
        {
          "src": "/showcase/crownchaos/lobby.webp",
          "width": 844,
          "height": 1255,
          "title": "Local lobby",
          "caption": "Guests ready up before the host starts a round.",
          "alt": "Local lobby — Guests ready up before the host starts a round.",
          "featured": false,
          "orientation": "portrait",
          "layout": "compact"
        }
      ]
    },
    "liveUrl": "https://crownchaos-game.vercel.app/"
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}

// Exact allowlist: never accept iframe URLs from query strings or user input.
const previewUrls: Readonly<Record<string, string>> = {
  crownchaos: 'https://crownchaos-game.vercel.app/',
  'office-reset': 'https://cablechaos-game.vercel.app/',
  spendly: 'https://spendly-finance-iota.vercel.app/',
  itrush: 'https://itrush-game-web.vercel.app/',
  pulseops: "https://pulseops-observability-ten.vercel.app/",
  tripweave: 'https://tripweave-app-ai.vercel.app/',
  kitchain: 'https://kitchain-prod.vercel.app/courts',
  avenor: '/avenor/demo',
  sage: '/sage/index.html',
  frameon: 'https://frameon-ai.vercel.app/',
};
export function getPreviewUrl(project: Project): string | undefined {
  const approved = previewUrls[project.slug];
  if (project.slug === 'itrush' && (project.liveUrl !== approved || project.previewUrl !== undefined)) return undefined;
  if(project.slug === 'sage' || project.slug === 'frameon') return project.deployment === 'local' && !project.liveUrl && project.embedding.state === 'configured' && project.previewUrl === approved ? approved : undefined;
  return project.deployment === 'deployed' && (project.embedding.state === 'verified' || project.slug === 'avenor' && project.embedding.state === 'configured') && approved === (project.previewUrl ?? project.liveUrl) ? approved : undefined;
}
