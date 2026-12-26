export type Service = {
  slug: string;
  name: string;
  /** One line used in menus and lists. */
  short: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  signs: string[];
  includes: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "web-design",
    name: "Websites and online stores",
    short: "A fast site that explains what you sell and brings enquiries.",
    title: "Website Design & Development in Vadodara, India",
    description:
      "Business websites, online stores and landing pages that load fast and bring enquiries. Designed and built in Vadodara for clients in India and abroad.",
    h1: "A website that brings you enquiries, not just compliments",
    intro:
      "Most business websites look fine and do nothing. We start with who you want to hear from and what they need to see before they call, then design and build around that.",
    signs: [
      "People ask for your website and you would rather not send it",
      "The site is slow or awkward on a phone",
      "You get visits, but nobody calls, writes or orders",
      "Changing one line of text means waiting on somebody else",
    ],
    includes: [
      { title: "Design made for your business", text: "Layouts planned around your products, your buyers and your brand." },
      { title: "Built to load fast", text: "Modern code, compressed images and clean pages, tested on ordinary phones." },
      { title: "Online stores", text: "Shopify or a custom checkout, with products, payments and order alerts set up." },
      { title: "WhatsApp, call and enquiry buttons", text: "Placed where buyers decide, and counted so you know which pages bring work." },
      { title: "Search basics included", text: "Titles, page structure, sitemap and Google Search Console from day one." },
      { title: "Logo and brand identity", text: "Logo, colours and type if you are starting fresh or need a tidy-up." },
    ],
    faqs: [
      { q: "How much does a website cost?", a: "It depends on the number of pages, whether you sell online and how much content is ready. Send us a short description and you get a written quote with the scope spelled out, before you pay anything." },
      { q: "Can you redesign my existing site without losing my Google ranking?", a: "Yes. We list your current pages first, keep the addresses that already work, and redirect any that change." },
      { q: "Who owns the website?", a: "You do. Full ownership of the code and design passes to you once the final payment is made." },
    ],
    related: ["seo", "it-support", "software-development"],
  },
  {
    slug: "seo",
    name: "SEO and Google visibility",
    short: "Get found by people already searching for what you sell.",
    title: "SEO Services in Vadodara for Local & Global Search",
    description:
      "Technical SEO, page content and Google Business Profile setup, so customers in Vadodara, across India or abroad can find you. Clear work, no ranking promises.",
    h1: "Get found by people already looking for you",
    intro:
      "Search brings you buyers who already want something. We fix what stops Google reading your site, write pages that answer real searches, and set up your local listing properly.",
    signs: [
      "You do not appear when you search for your own service and city",
      "Competitors with weaker work show up above you",
      "You paid for SEO and never learned what was done",
      "You want customers in another country to find you",
    ],
    includes: [
      { title: "Technical check and fixes", text: "Indexing, speed, page titles, broken links, duplicate pages and structured data." },
      { title: "Search research", text: "The words your customers use, in the cities and countries you want to sell to." },
      { title: "Pages worth ranking", text: "Service, product and location pages written to be useful, not stuffed with keywords." },
      { title: "Google Business Profile", text: "Set up and completed, so you can appear on Maps and in local results." },
      { title: "Measurement", text: "Search Console and Analytics connected, with enquiries counted and not only visits." },
      { title: "A plain report", text: "What we changed, what moved, and what we suggest next." },
    ],
    faqs: [
      { q: "Can you guarantee the first position on Google?", a: "No, and nobody honestly can. We can guarantee the work: what gets fixed, what gets written and what gets measured." },
      { q: "How long does SEO take?", a: "Technical fixes can show results within weeks. Competitive searches usually take several months of steady work." },
      { q: "Do you work on sites you did not build?", a: "Yes, as long as we can get access to edit the site or work with whoever manages it." },
    ],
    related: ["web-design", "ai-automation", "it-support"],
  },
  {
    slug: "software-development",
    name: "Custom software",
    short: "Your own system for orders, stock, staff, billing or bookings.",
    title: "Custom Software Development Company in Vadodara",
    description:
      "Custom business software, admin panels, SaaS products and APIs. Built in stages, with a written scope and code you own. Based in Vadodara, working worldwide.",
    h1: "Software that fits the way your business already works",
    intro:
      "Off-the-shelf software makes you change your process to suit it. When that costs more than it saves, we build the tool you actually need and nothing you do not.",
    signs: [
      "You pay for several tools and still keep a spreadsheet on the side",
      "Only one person knows how the whole process works",
      "Reports take a day because the numbers live in five places",
      "You have a product idea and need someone to build the first version",
    ],
    includes: [
      { title: "Admin panels and internal tools", text: "Orders, stock, staff, billing and approvals in one place, with the right access for each person." },
      { title: "SaaS products", text: "Accounts, subscriptions, dashboards and the first release of your own product." },
      { title: "Booking and customer portals", text: "Let customers book, track, download and pay without phoning you." },
      { title: "APIs and integrations", text: "Connect the systems you already use so nobody types the same thing twice." },
      { title: "Mobile app backends", text: "Data, sign-in and notifications behind iOS and Android apps." },
      { title: "Rescue work", text: "Take over an unfinished or unstable project and tell you honestly what can be kept." },
    ],
    faqs: [
      { q: "Do I need a technical specification?", a: "No. Describe the job in your own words. We turn it into a written scope that you approve before any work starts." },
      { q: "What do you build with?", a: "Mostly Next.js, React, Node.js, Python and PostgreSQL, hosted on Google Cloud, Firebase or similar. These are widely used, so another developer can take over if you ever want that." },
      { q: "What if I need changes halfway through?", a: "Changes outside the agreed scope are quoted in writing first, with the effect on time and cost. Nothing gets added to your bill quietly." },
    ],
    related: ["appsheet", "cloud", "ai-automation"],
  },
  {
    slug: "appsheet",
    name: "AppSheet apps",
    short: "Turn the spreadsheet you rely on into a phone app for your team.",
    title: "AppSheet Developer in India for Business Apps",
    description:
      "Turn Google Sheets into mobile and web apps for stock, field staff, CRM, attendance and approvals. AppSheet development and training by MeridianGrid, India.",
    h1: "Turn your spreadsheet into an app your team can use",
    intro:
      "AppSheet is Google's tool for building apps on top of data you already have. It suits stock, site visits, attendance and approvals, and it costs far less to build than a full custom system.",
    signs: [
      "Your team sends updates on WhatsApp and someone types them into Excel",
      "Two people edit the same sheet and things go missing",
      "Field staff fill in paper forms that reach the office days later",
      "You need something working soon, not in six months",
    ],
    includes: [
      { title: "Stock and purchase", text: "Stock levels, purchase orders, suppliers and low-stock alerts." },
      { title: "Leads and customers", text: "Enquiries, follow-ups and visits, with reminders for your sales team." },
      { title: "Site and field work", text: "Photos, location, signatures and checklists, even where the signal is poor." },
      { title: "Attendance and leave", text: "Check-ins, leave requests and approvals from a phone." },
      { title: "Deliveries", text: "Driver assignments, status updates and proof of delivery." },
      { title: "Training and handover", text: "We show your team how it works and how to make small changes themselves." },
    ],
    faqs: [
      { q: "Do I need to buy licences?", a: "Usually. Google charges for AppSheet per user, and some Google Workspace plans include it. We check what you already have before recommending anything." },
      { q: "Does it work offline?", a: "Yes. Apps can store data on the phone and sync when the connection returns." },
      { q: "When is AppSheet the wrong choice?", a: "For apps open to the public, very large data or highly custom screens. In those cases we will tell you, and suggest custom software." },
    ],
    related: ["google-workspace", "software-development", "ai-automation"],
  },
  {
    slug: "ai-automation",
    name: "AI and automation",
    short: "Hand repeat work to software: replies, data entry, follow-ups.",
    title: "AI Automation Services for Small Businesses",
    description:
      "Automate enquiries, WhatsApp replies, invoices, data entry and reports. Practical AI assistants connected to the tools your business already uses.",
    h1: "Stop paying people to copy and paste",
    intro:
      "Every business has work that is repeated daily and needs no judgement. We find it, connect the tools involved, and use AI only where it earns its place.",
    signs: [
      "The same customer questions get answered by hand all day",
      "Leads go cold because nobody followed up",
      "Somebody retypes invoices or orders from one system to another",
      "You want to use AI but do not know where it would help",
    ],
    includes: [
      { title: "WhatsApp and website assistants", text: "Answer common questions from your own information, and pass the rest to a person." },
      { title: "Lead follow-up", text: "Enquiries land in one list, get a quick reply and trigger reminders." },
      { title: "Document reading", text: "Pull details from invoices, orders and forms into your sheet or system." },
      { title: "Search across your documents", text: "Ask a question in plain words and get an answer with its source." },
      { title: "Connected tools", text: "Workspace, CRM, billing and messaging passing data to each other." },
      { title: "Scheduled reports", text: "The numbers you check every morning, delivered without anyone preparing them." },
    ],
    faqs: [
      { q: "Will the AI make mistakes?", a: "Sometimes, yes. So we keep a person in the loop for anything involving money, promises or sensitive data, and we test on your real examples first." },
      { q: "Is my business data safe?", a: "Before we start, we agree which data is used, where it goes and which provider processes it. If something should not leave your systems, we design around that." },
      { q: "What does it cost to run?", a: "AI services charge by usage. We estimate the monthly running cost in the quote, separate from the cost of building it." },
    ],
    related: ["software-development", "appsheet", "google-workspace"],
  },
  {
    slug: "google-workspace",
    name: "Google Workspace and email",
    short: "Business email on your domain, set up and moved over properly.",
    title: "Google Workspace Setup & Email Migration, India",
    description:
      "Business email on your own domain, migration from Microsoft 365 or cPanel, security settings and ongoing Google Workspace support for teams in India and abroad.",
    h1: "Professional email that arrives, and files your team can find",
    intro:
      "We set up Google Workspace on your domain, move your old mail across, and fix the settings that decide whether your messages reach the inbox or the spam folder.",
    signs: [
      "Your quotes go to customers from a personal Gmail address",
      "Customers say your emails land in spam",
      "Someone left, and their files and mail left with them",
      "Your mailbox is always full",
    ],
    includes: [
      { title: "Setup on your domain", text: "Accounts, groups, shared addresses and signatures, ready for your team." },
      { title: "Migration", text: "Mail, contacts and calendars moved from Microsoft 365, cPanel or another provider." },
      { title: "Email that gets delivered", text: "SPF, DKIM and DMARC records set correctly, so other mail servers trust you." },
      { title: "Security", text: "Two-step sign-in, sharing rules and lost-device protection." },
      { title: "Shared Drives", text: "Files belong to the company, so nothing disappears when someone leaves." },
      { title: "Training and monthly admin", text: "Your team learns the tools, and we handle new joiners, leavers and problems." },
    ],
    faqs: [
      { q: "Which plan do I need?", a: "Starter suits small teams who mainly need email, with 30 GB per user. Standard adds 2 TB per user and meeting recording. Plus adds 5 TB per user and stronger security controls. Google changes prices, so we quote the current rate for your team size." },
      { q: "Will we lose email during the move?", a: "We copy the old mail first, then switch over, then check for anything that arrived in between. We plan the switch for a quiet time." },
      { q: "Can you fix our email without moving us to Google?", a: "Often, yes. If the problem is spam or DNS records, it may only need the right settings with your current provider." },
    ],
    related: ["it-support", "appsheet", "cloud"],
  },
  {
    slug: "cloud",
    name: "Cloud and hosting",
    short: "Google Cloud and Firebase set up, secured and kept affordable.",
    title: "Google Cloud & Firebase Consulting, India",
    description:
      "Google Cloud and Firebase setup, migration from shared hosting or AWS, backups, monitoring and cost control. Cloud help for growing businesses, from Vadodara.",
    h1: "Hosting you do not have to worry about",
    intro:
      "We put your website, app or database on infrastructure that suits its size, with backups that have been tested and a bill you can explain.",
    signs: [
      "Your site goes down when it gets busy",
      "Nobody is sure whether the backups work",
      "The cloud bill keeps rising and no one knows why",
      "Releasing an update feels like a gamble",
    ],
    includes: [
      { title: "Google Cloud setup", text: "Projects, networking, access and billing arranged properly from the start." },
      { title: "Firebase", text: "Sign-in, database, storage, hosting and functions for web and mobile apps." },
      { title: "Migration", text: "Move from shared hosting, AWS or an office server, with a way back if needed." },
      { title: "Safe releases", text: "Automated deployment, so updates go out the same way every time." },
      { title: "Monitoring and backups", text: "Alerts when something breaks and restores we have actually tried." },
      { title: "Security and cost review", text: "Who has access, what is exposed, and what you are paying for but not using." },
    ],
    faqs: [
      { q: "Do I need the cloud at all?", a: "Maybe not. A simple website can run on very low-cost hosting. We recommend the smallest setup that does the job." },
      { q: "Who pays Google?", a: "The account is in your name and you see every charge. Our fee for setup or management is separate." },
      { q: "Can you take over an existing setup?", a: "Yes. We begin with a review of access, backups, security and cost, and tell you what needs attention first." },
    ],
    related: ["software-development", "it-support", "google-workspace"],
  },
  {
    slug: "it-support",
    name: "IT support and maintenance",
    short: "One person to message when a site, email or system stops working.",
    title: "Remote IT Support & Website Maintenance",
    description:
      "Remote IT help for small businesses: website fixes, email, domains, DNS, hosting, backups and accounts. One-off fixes or a monthly plan, from Vadodara, India.",
    h1: "One person to message when something stops working",
    intro:
      "Small businesses rarely need an IT department. They need someone who answers, understands the whole setup and fixes it. We work remotely, as a one-off or every month.",
    signs: [
      "Your website is down and the developer has vanished",
      "You do not know who controls your domain",
      "Email stopped working after someone changed a setting",
      "Updates and backups are on nobody's list",
    ],
    includes: [
      { title: "Website fixes and updates", text: "Broken pages, forms, content changes, plugin updates and security patches." },
      { title: "Domains and DNS", text: "Find out who owns what, renew it, and put it in your name." },
      { title: "Email problems", text: "Delivery, passwords, new accounts, forwarding and full mailboxes." },
      { title: "Backups and recovery", text: "Regular copies of what matters, and help restoring them." },
      { title: "Accounts and access", text: "New joiners, leavers, shared passwords and two-step sign-in." },
      { title: "Advice before you buy", text: "A straight answer on whether you need the software you are being sold." },
    ],
    faqs: [
      { q: "Do you come to our office?", a: "Our support is remote, by call, WhatsApp and screen sharing. If you are in Vadodara and need a meeting in person, ask and we will arrange a time." },
      { q: "Do I have to sign up for a monthly plan?", a: "No. One-off fixes are fine. A monthly plan makes sense when you need regular updates, backups or account changes." },
      { q: "Can you help with something another developer built?", a: "Usually. We need access to the site, hosting or account, and we will tell you if it cannot be repaired sensibly." },
    ],
    related: ["google-workspace", "web-design", "cloud"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const serviceGroups = [
  { name: "Get found and sell", slugs: ["web-design", "seo"] },
  { name: "Run the work with less effort", slugs: ["software-development", "appsheet", "ai-automation"] },
  { name: "Keep everything running", slugs: ["google-workspace", "cloud", "it-support"] },
].map((g) => ({ name: g.name, items: g.slugs.map((s) => getService(s)!) }));

/** The homepage picker: a problem in the customer's words, and what we would do about it. */
export const problems = [
  {
    problem: "My website brings no enquiries",
    fix: "We check whether people can find it, how fast it opens on a phone, and what it asks visitors to do. Then we repair it or rebuild it, whichever is cheaper for the result.",
    slug: "web-design",
  },
  {
    problem: "We run everything on Excel and WhatsApp",
    fix: "We turn your main sheet into an app your team fills in from their phones, so the numbers are right without anyone retyping them.",
    slug: "appsheet",
  },
  {
    problem: "Our emails land in spam",
    fix: "This is usually a missing or wrong domain record. We correct SPF, DKIM and DMARC, test delivery, and move you to proper business email if you need it.",
    slug: "google-workspace",
  },
  {
    problem: "Staff repeat the same work every day",
    fix: "We watch how the task is done, connect the tools involved and automate the boring part. AI goes in only where it helps.",
    slug: "ai-automation",
  },
  {
    problem: "No software fits our process",
    fix: "We write down how you work, agree a scope, and build your own system in stages, so you see something useful early.",
    slug: "software-development",
  },
  {
    problem: "Something broke and nobody can fix it",
    fix: "Send us the address or a screenshot. We find the cause, tell you what it will take, and look after it afterwards if you want.",
    slug: "it-support",
  },
];
