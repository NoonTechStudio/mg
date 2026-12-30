export type Guide = {
  slug: string;
  /** The service this guide helps with. */
  service: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  published: string;
  sections: { heading: string; text?: string[]; list?: string[] }[];
};

export const guides: Guide[] = [
  {
    slug: "before-you-pay-for-a-website",
    service: "web-design",
    title: "What to Check Before You Pay for a Website",
    description:
      "Who owns the domain, what the quote must say and how to test the site before the final payment. A plain checklist for business owners.",
    h1: "What to check before you pay for a business website",
    intro:
      "Most website trouble starts before any design is done: nobody wrote down who owns what, or what was included. These checks take one phone call.",
    published: "2026-12-30",
    sections: [
      {
        heading: "Make sure the domain is in your name",
        text: [
          "Your domain is the address people type, such as yourbusiness.in. Your website and your email both depend on it. If a developer registers it in their own name and you fall out, moving it can be slow and difficult.",
          "Buy it yourself, or ask for it to be registered with your name and your email address. Keep the login somewhere safe, and check when it needs renewing.",
        ],
      },
      {
        heading: "Ask for the scope in writing",
        text: ["A price on its own tells you very little. Before you pay an advance, the quote should answer these questions:"],
        list: [
          "How many pages are included, and which ones?",
          "Who writes the text and supplies the photos?",
          "How many rounds of changes are included?",
          "Is the contact form, WhatsApp button and Google setup part of the price?",
          "What do you pay each year for the domain, hosting and email?",
          "When is each payment due, and what do you get for it?",
        ],
      },
      {
        heading: "Agree who owns the finished site",
        text: [
          "Ask one direct question: if we stop working together, what do I keep? You want the design, the content, the code and the logins. If the site runs on a rented platform, ask what happens when you stop paying the monthly fee.",
        ],
      },
      {
        heading: "Test it yourself before the final payment",
        text: ["Open the private link on your own phone, using mobile data instead of office Wi-Fi. Then go through this list:"],
        list: [
          "Does the first screen say what you sell and where you are?",
          "Does it open quickly enough that you would wait for it?",
          "Tap the phone number and the WhatsApp button. Do they reach you?",
          "Fill in the contact form. Does the message arrive, and not in spam?",
          "Read every page once. Are the prices, address and hours right?",
          "Ask someone who does not know your business to find one product.",
        ],
      },
      {
        heading: "If you already have a website",
        text: [
          "A redesign can lose the visitors you already get from Google if page addresses change and nobody redirects the old ones. Ask for a list of your current pages, and what will happen to each of them.",
        ],
      },
      {
        heading: "Decide who looks after it",
        text: [
          "Software needs updates and things sometimes break. Ask how long bugs are fixed for free, what help costs after that, and how quickly somebody replies. A small monthly plan is useful if you change things often. If you do not, paying when you need help may be enough.",
        ],
      },
    ],
  },
  {
    slug: "business-email-going-to-spam",
    service: "google-workspace",
    title: "Why Your Business Email Goes to Spam",
    description:
      "SPF, DKIM and DMARC explained without jargon, how to check your own domain in two minutes, and what to fix first when customers miss your emails.",
    h1: "Why your business email goes to spam, and how to fix it",
    intro:
      "You send a quote and the customer never sees it. Often the email was fine, but your domain could not prove that it really came from you.",
    published: "2026-12-30",
    sections: [
      {
        heading: "The three records that prove it is you",
        text: [
          "Anyone can write your address in the From line, so mail services look for proof. That proof sits in your domain's DNS settings, in three small text records.",
        ],
        list: [
          "SPF lists the services that are allowed to send email for your domain.",
          "DKIM adds a signature to each email, so the receiver can tell it was not altered.",
          "DMARC tells the receiver what to do when a message fails those checks, and where to send reports.",
        ],
      },
      {
        heading: "Check yours in two minutes",
        text: [
          "Send an email from your business address to a personal Gmail account. Open it on a computer, click the three dots beside Reply and choose Show original. Near the top you will see SPF, DKIM and DMARC. Each one should say PASS.",
          "If one says FAIL or is missing, that is the first thing to repair.",
        ],
      },
      {
        heading: "The mistakes we would look for first",
        list: [
          "Two SPF records. A domain may only have one, so a second one breaks both.",
          "A service that was never added. Your billing software, newsletter tool and website form may each send email as you.",
          "DKIM was never switched on. In Google Workspace it has to be turned on in the admin console.",
          "The website sends form messages from the visitor's address. It should send from yours, with the visitor's address as the reply-to.",
        ],
      },
      {
        heading: "Turn on DMARC gently",
        text: [
          "Start with a policy of none. Nothing is blocked, and the reports show who is sending as your domain. Once every real service passes, move to quarantine, then to reject. Starting with reject can block your own invoices.",
        ],
      },
      {
        heading: "Google and Yahoo ask for this now",
        text: [
          "Since February 2024, Gmail has required everyone who sends to personal Gmail accounts to have SPF or DKIM. Anyone sending 5,000 or more messages a day to Gmail needs all three. Yahoo brought in similar rules.",
        ],
      },
      {
        heading: "When the records are fine",
        text: [
          "The content and your habits matter too. Do not send bulk offers to people who never asked for them, and do not send them from your main address. If many people mark you as spam, your everyday emails suffer as well.",
        ],
      },
    ],
  },
  {
    slug: "get-your-business-on-google-maps",
    service: "seo",
    title: "How to Get Your Business on Google Maps",
    description:
      "How to set up a Google Business Profile, get verified, ask for honest reviews and avoid the mistakes that get local listings suspended.",
    h1: "How to get your business on Google Maps",
    intro:
      "When someone nearby searches for what you sell, Google often shows a map with a few businesses above the normal results. Being listed there is free.",
    published: "2026-12-30",
    sections: [
      {
        heading: "Search before you create anything",
        text: [
          "Look up your business name and city on Google Maps. A listing may already exist, added by a customer or a former employee. If it does, open it and claim it. Two listings for one business confuse both customers and Google.",
        ],
      },
      {
        heading: "Fill it in the way your signboard reads",
        list: [
          "Use your real business name. Adding words that are not on your signboard, such as best, cheap or the city, breaks Google's rules and can get the listing suspended.",
          "Choose the main category with care. It has a strong effect on which searches you appear in.",
          "If customers do not visit you, hide the address and list the areas you serve.",
          "Use the same phone number and address as on your website.",
          "Keep the hours correct, including on holidays.",
        ],
      },
      {
        heading: "Be ready for verification",
        text: [
          "Google chooses how you prove the business is real, and often asks for a short video. It should show where you are, the signboard or your equipment, and something that proves you run the place, such as unlocking the door or opening your billing system. The review can take several days.",
        ],
      },
      {
        heading: "Add photos of the real place",
        text: [
          "Show the entrance as people see it from the road, the inside, your products and your team. Photos from your own phone in good light tell a customer more than stock pictures.",
        ],
      },
      {
        heading: "Ask for reviews the honest way",
        text: [
          "Send your review link to customers when the job is done, while they still remember it. Ask everyone, not only the happy ones. Google does not allow you to pay or give a discount for reviews, and fake ones can cost you the listing.",
          "Reply to every review, and stay calm with the bad ones. New customers read your answer as closely as the complaint.",
        ],
      },
      {
        heading: "What decides who appears first",
        text: [
          "Google describes three things: how well you match the search, how close you are to the person, and how well known your business is. You cannot change the distance. A complete profile, steady reviews and a clear website help with the other two.",
          "Nobody can sell you a guaranteed first place, so be careful with anyone who calls to offer one.",
        ],
      },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
