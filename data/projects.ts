export type ProgressState = 'Completed' | 'In progress' | 'Planned' | 'Deferred';
export type FeatureState = 'Publicly accessible' | 'Implemented locally' | 'In development';
export type Screenshot = {
  src: string; width: number; height: number; title: string; caption: string; alt: string;
  featured: boolean; orientation: 'portrait' | 'landscape'; layout: 'standard' | 'compact';
};
export type Showcase = {
  name: string; disclosure: string; source: 'public interface' | 'synthetic demo' | 'desktop' | 'gameplay';
  shots: Screenshot[];
};
export type Project = {
  slug: string; title: string; category: string; tagline: string; description: string;
  overview: string; problem: string; status: string; statusDetail: string; liveUrl?: string; previewUrl?: string;
  deployment: 'deployed' | 'local' | 'private';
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
    tagline: 'Your pickleball companion.',
    description: 'Court discovery, play coordination, and evidence-based paddle exploration.',
    overview: 'Kitchain connects court discovery, play coordination, and Gear tools for pickleball players. PaddleMatch explains physical-specification matches while preserving gaps and conflicts in the evidence.',
    problem: 'Finding a place to play should be a simpler part of getting on court.',
    status: 'Deployed · evolving',
    statusDetail: 'A deployed application under active development. Courts, Play, and Gear evolve incrementally; catalog coverage and broader player tools remain ongoing work.',
    liveUrl: 'https://kitchain-prod.vercel.app/courts',
    deployment: 'deployed',
    embedding: { state: 'verified', note: 'Explore the public application. Availability and data depend on the application service. Use Open externally for unrestricted browsing.' },
    technologyGroups: [
      { label: 'Frontend', items: ['Angular 22', 'TypeScript', 'SCSS', 'RxJS'] },
      { label: 'API & data', items: ['ASP.NET Core 8', 'EF Core', 'PostgreSQL', 'SignalR'] },
      { label: 'Delivery & quality', items: ['Vercel', 'Render', 'Docker', 'Vitest', 'xUnit'] },
    ],
    architecture: [
      { title: 'A modular monolith', detail: 'An Angular client calls a layered ASP.NET Core API. Application services depend on domain contracts; EF Core implements persistence through Infrastructure.' },
      { title: 'Shareable discovery', detail: 'Filters and pagination live in the route. Published-data queries, explicit DTOs, validation, and cancellation keep discovery predictable.' },
      { title: 'Evidence before recommendations', detail: 'Gear separates paddle models, variants, and source-attributed observations. Comparison preserves missing and conflicting data instead of inventing a winner.' },
    ],
    features: [
      { title: 'Court discovery', detail: 'A public Courts interface with venue browsing and discovery controls.', state: 'Publicly accessible' },
      { title: 'Venue detail and submissions', detail: 'Court detail routes and submission/review flows are present in the local frontend and API.', state: 'Implemented locally' },
      { title: 'Play session coordination', detail: 'Session codes, guests, queue/game operations, scoring endpoints, and SignalR change notifications.', state: 'Implemented locally' },
      { title: 'Paddle catalog and details', detail: 'Published catalog queries, variant specifications, filtering, and attributed evidence.', state: 'Implemented locally' },
      { title: 'Two- or three-paddle comparison', detail: 'Shareable variant selection, differences filtering, and explicit unavailable-data states.', state: 'Implemented locally' },
      { title: 'Explainable PaddleMatch', detail: 'Physical preferences, deterministic matching, and separate match, mismatch, unknown, and evidence-coverage explanations. Answers stay in browser memory.', state: 'Implemented locally' },
    ],
    milestone: { name: 'Gear G5C · PaddleMatch data retrieval', state: 'Completed', detail: 'PaddleMatch uses a bounded, cursor-paginated public projection instead of fetching every paddle detail. Ranking and source-attributed explanations are preserved.', limitation: 'Real catalog preparation remains incomplete pending source clearance. Matching reflects available physical specifications, not validated performance or suitability guarantees. Booking integrations and broader authorization remain unfinished.' },
    roadmap: [
      { title: 'Court discovery foundation', state: 'Completed', detail: 'API-backed exploration, filtering, and venue details in the local implementation.' },
      { title: 'Gear catalog → comparison', state: 'Completed', detail: 'Source-attributed catalog, detail, and G4 comparison workflows.' },
      { title: 'G5A–G5C · Explainable PaddleMatch', state: 'Completed', detail: 'Questionnaire, evidence-aware ranking, comparison integration, and bounded recommendation-data retrieval.' },
      { title: 'G5D · Real catalog preparation', state: 'In progress', detail: 'Source clearance and catalog validation remain outstanding. Research candidates are not published product evidence.' },
      { title: 'Connected player journey', state: 'Planned', detail: 'Provider availability, booking integrations, accounts, and broader player tools remain product direction.' },
    ],
    ownership: 'My work spans the Angular experience, .NET application services, data modeling, and incremental product delivery. Repository history records this work without asserting exclusive authorship.',
    showcase: {
      name: 'Kitchain', source: 'public interface',
      disclosure: 'The public court finder, shown before any venue results.',
      shots: [
        { src: '/showcase/kitchain/1.webp', width: 1360, height: 760, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'Court discovery', caption: 'Filter by city, setting, court count, amenities and price.', alt: 'Court search form with five filters beneath the venue header' },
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
      name: 'Sage', source: 'desktop',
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
      name: 'Frame On', source: 'synthetic demo',
      disclosure: 'An illustrated simulation of a creative brief. No media uploads, inference or rendering occur in this demo.',
      shots: [
        { src: '/showcase/frameon/0.webp', width: 1360, height: 1200, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'From brief to sequence', caption: 'Review a proposed 15-second film with three timed scenes.', alt: 'Illustrated sunset and scene list for Last light on the lake' },
      ],
    },
    repository: { visibility: 'private' },
  },
  {
    slug: 'elemental-saga', title: 'Elemental Saga', category: 'Private knowledge management',
    tagline: 'A connected archive for a growing fictional universe.',
    description: 'Organize reference material, trace connections and bring documents into a private archive.',
    overview: 'An owner-only workspace brings structured entries, search and authoring together. This engineering overview excludes archive content.',
    problem: 'Scattered notes make it hard to follow relationships and keep references consistent as a manuscript evolves.',
    status: 'Private · 0.9.0 preview', statusDetail: 'The owner uses a restricted application. Only the architecture is shared here.',
    deployment: 'private', repository: { visibility: 'private' },
    embedding: { state: 'unavailable', note: 'Owner access only. No public demo or screenshots.' },
    technologyGroups: [
      { label: 'Interface', items: ['React', 'TypeScript'] },
      { label: 'Storage and compute', items: ['Cloudflare Workers', 'D1'] },
    ],
    architecture: [
      { title: 'Connected records', detail: 'Structured entries keep references navigable without duplicating the surrounding text.' },
      { title: 'Private access', detail: 'A worker mediates access to stored records. The portfolio has no connection to the archive.' },
    ],
    features: [
      { title: 'Authoring', detail: 'Edit structured reference entries.', state: 'Implemented locally' },
      { title: 'Search', detail: 'Find entries across the archive.', state: 'Implemented locally' },
      { title: 'Connections', detail: 'Explore relationships between entries.', state: 'Implemented locally' },
      { title: 'Import review', detail: 'Preview documents within defined import limits.', state: 'Implemented locally' },
    ],
    milestone: { name: 'Private authoring preview', state: 'Completed', detail: 'Version 0.9.0 covers authoring, bounded imports and connection exploration.', limitation: 'Import support is limited to qualified inputs.' },
    roadmap: [{ title: 'Public access', state: 'Deferred', detail: 'The archive remains owner-only. No public release is planned.' }],
    ownership: 'I built the authoring interface and connected structured records with search and document import.',
  },
  {
    slug: 'tripweave', title: 'TripWeave', category: 'Collaborative travel',
    tagline: 'Travel together. Plan intelligently.',
    description: 'Plan a day in Kyoto, vote on dinner and split the bill with friends in a hands-on sample trip.',
    overview: 'TripWeave brings the schedule, group decisions and shared expenses into one place. The public demo uses a fictional trip and resets on reload.',
    problem: 'Families lose meeting details in chat threads and spend time reconciling bills across currencies. Guests need access without another account.',
    status: 'Interactive demo', statusDetail: 'Static React demonstration with a separate private local application.',
    liveUrl: 'https://tripweave-app-ai.vercel.app/', deployment: 'deployed',
    embedding: { state: 'verified', note: 'Sample data only. No sign-in or private services.' },
    technologyGroups: [
      { label: 'Public demo', items: ['React', 'Vite'] },
      { label: 'Local application', items: ['TypeScript', 'C#', 'ASP.NET Core', 'Entity Framework Core', 'PostgreSQL', 'SignalR', 'Hangfire', 'Python', 'FastAPI', 'OpenTelemetry'] },
      { label: 'Planned infrastructure and model validation', items: ['Ollama', 'Docker', 'Terraform', 'AWS-compatible storage and messaging'] },
    ],
    architecture: [
      { title: 'Two access paths', detail: 'Organizers manage trips. Guests redeem a single-use QR invitation for a revocable session restricted to one trip.' },
      { title: 'A verifiable split', detail: 'The server stores an exchange rate with each expense and distributes leftover minor units in a stable order.' },
    ],
    features: [
      { title: 'Day planner', detail: 'Explore three days and add optional stops.', state: 'Publicly accessible' },
      { title: 'Group decisions', detail: 'Try a dinner poll with simulated travelers.', state: 'Publicly accessible' },
      { title: 'Wallet', detail: 'Choose who shares a bill and check the yen totals.', state: 'Publicly accessible' },
      { title: 'Private collaboration', detail: 'Scoped updates, guest revocation and multi-currency settlements.', state: 'Implemented locally' },
    ],
    milestone: { name: 'Private technical preview', state: 'Completed', detail: 'The local preview includes document review and an offline kit. The public sample runs entirely in the browser.', limitation: 'Real trips and personal documents are excluded from the public demo.' },
    roadmap: [
      { title: 'Travel intelligence', state: 'Planned', detail: 'Evaluate local model suggestions and document extraction on controlled samples.' },
      { title: 'Mobile access', state: 'Planned', detail: 'Verify secure phone access and offline data boundaries on physical devices.' },
    ],
    ownership: 'I built the trip permissions, expense allocation engine, collaborative interface and isolated demo.',
    showcase: {
      name: 'TripWeave', source: 'synthetic demo',
      disclosure: 'Four fictional travelers plan three days in Kyoto. Changes stay in the browser.',
      shots: [
        { src: '/showcase/tripweave/0.webp', width: 1360, height: 900, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'A day in Kyoto', caption: 'Work through timed stops and meeting notes for each day.', alt: 'Day one itinerary beginning at Kiyomizu-dera' },
        { src: '/showcase/tripweave/1.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Dinner poll', caption: 'Compare the group’s votes before settling on a meal.', alt: 'Three dinner choices with vote counts' },
        { src: '/showcase/tripweave/2.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Shared expenses', caption: 'Select the diners and see how the extra yen is allocated.', alt: 'A 3,601 yen bill split between four travelers' },
        { src: '/showcase/tripweave/3.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Today’s plan', caption: 'Check the next meeting point alongside the travel wallet.', alt: 'Today tab with the next stop and sample trip recap' },
      ],
    },
    repository: { visibility: 'private' },
  },
  {
    slug: 'itrush', title: 'IT Rush', category: 'Game development / Interactive simulation',
    tagline: 'Every ticket counts. Every second matters.',
    description: 'Run a busy helpdesk. Plan repairs, keep employees happy and upgrade your crew across three workplaces.',
    overview: 'Take a ticket, visit the right workstation and return the fix before patience runs out. Queue another repair while a software update finishes.',
    problem: 'When three people need help at once, the nearest job may cost someone else their deadline. Can you find a better route?',
    status: 'Playable beta · v0.2', statusDetail: 'Play the browser edition here or explore how the Windows edition works below. All incidents and employees are fictional.',
    deployment: 'deployed', liveUrl: 'https://itrush-game-web.vercel.app/',
    embedding: { state: 'verified', note: 'Progress stays in this browser when storage is available. For a larger view, rotate your device or open the game separately.' },
    technologyGroups: [
      { label: 'Windows', items: ['Godot Engine', 'C#', '.NET'] },
      { label: 'Browser', items: ['HTML5 Canvas', 'JavaScript', 'Web Audio API'] },
      { label: 'Delivery', items: ['Local persistence', 'GitHub', 'Vercel'] },
    ],
    architecture: [
      { title: 'One campaign, two editions', detail: 'The Windows game runs deterministic C# rules in Godot. The Canvas edition shares level definitions, station layouts and original artwork.' },
      { title: 'Local saves', detail: 'Each edition saves progress independently. Neither requires an account or a backend.' },
    ],
    features: [
      { title: 'Career', detail: 'Clear 18 shifts across a small office, corporate headquarters and a software studio.', state: 'Publicly accessible' },
      { title: 'Ticket triage', detail: 'Queue and cancel trips across eight ticket categories. Watch patience and collect parts for multi-step repairs.', state: 'Publicly accessible' },
      { title: 'Upgrades', detail: 'Spend credits on equipment, faster processing or a parts runner to automate supply trips.', state: 'Publicly accessible' },
      { title: 'Endless Shift', detail: 'Handle rising demand until three missed tickets end the run. Try to beat your local record.', state: 'Publicly accessible' },
    ],
    milestone: { name: 'Playable portfolio beta', state: 'Completed', detail: 'The browser campaign is live. The Windows edition is packaged for private testing.', limitation: 'Device testing and player feedback are ongoing.' },
    roadmap: [
      { title: 'More workplaces', state: 'Planned', detail: 'Add new incidents, employee behaviors and animations.' },
      { title: 'Mobile and accessibility', state: 'Planned', detail: 'Refine touch controls, text scaling and keyboard feedback.' },
    ],
    ownership: 'I designed the ticket workflows, built both game editions and tested campaign balance with automated player strategies.',
    showcase: {
      name: 'IT Rush', source: 'gameplay',
      disclosure: 'Browser beta gameplay with fictional employees and support requests.',
      shots: [
        { src: '/showcase/itrush/1.webp', width: 1360, height: 900, featured: true, orientation: 'landscape', layout: 'standard',
          title: 'First shift', caption: 'Read the first ticket and find the station that handles the issue.', alt: 'Locked-out intern waiting below the help desk stations' },
        { src: '/showcase/itrush/0.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Start a campaign', caption: 'Choose a workplace or review upgrades before playing.', alt: 'Game menu with campaign and endless modes' },
        { src: '/showcase/itrush/4.webp', width: 1360, height: 900, featured: false, orientation: 'landscape', layout: 'standard',
          title: 'Managing the queue', caption: 'Deliver a completed repair while a second request waits.', alt: 'Help desk technician with a ready repair and a PIN reset ticket' },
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
];

export function getProject(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}

// Exact allowlist: never accept iframe URLs from query strings or user input.
const previewUrls: Readonly<Record<string, string>> = {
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
