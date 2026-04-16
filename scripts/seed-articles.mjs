import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "t8kejz9n",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN,
});

const articles = [
  {
    _type: "article",
    title:
      "How to successfully navigate a career change in 2024 — a step-by-step strategic guide",
    slug: { _type: "slug", current: "navigate-career-change-2024" },
    excerpt:
      "Whether you are leaving a sector, pivoting to a new function, or moving from employment to entrepreneurship, this guide walks you through every stage of a successful career transition.",
    category: "career-advice",
    readTime: 9,
    featured: true,
    publishedAt: "2024-03-15T09:00:00Z",
    author: { name: "Sarah Jenkins", role: "Lead Consultant" },
    tags: ["career change", "strategy", "guide"],
    body: [
      {
        _type: "block",
        _key: "b1a",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1a",
            text: "Career transitions are among the most significant professional decisions you will ever make. Whether you are moving across industries, stepping into leadership, or launching your own venture, the process requires strategic thinking, self-awareness, and a plan that actually works.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b1b",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1b",
            text: "Step 1: Audit Your Transferable Skills",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b1c",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1c",
            text: "Before you begin applying anywhere, take stock of what you bring to the table. Communication, project management, stakeholder engagement, and analytical thinking are valued across virtually every sector. List your top ten skills and map them to your target industry.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b1d",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1d",
            text: "Step 2: Research, Don't Guess",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b1e",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1e",
            text: "Speak to people already in the field. Attend industry events. Shadow professionals if you can. The more first-hand insight you gather, the better positioned you will be to make a confident move and articulate your value in interviews.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b1f",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1f",
            text: "Step 3: Build a Financial Safety Net",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b1g",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1g",
            text: "Transitions take time. Having three to six months of living expenses set aside gives you the breathing room to be selective rather than desperate. This single step dramatically improves the quality of career decisions.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: "article",
    title: "Five leadership habits that separate good managers from great ones",
    slug: { _type: "slug", current: "five-leadership-habits" },
    excerpt:
      "The skills that got you promoted are not always the ones that make you an effective people leader. Here are the habits that matter most.",
    category: "leadership",
    readTime: 6,
    featured: false,
    publishedAt: "2024-03-12T10:00:00Z",
    author: { name: "David Chen", role: "Recruitment Specialist" },
    tags: ["leadership", "management", "habits"],
    body: [
      {
        _type: "block",
        _key: "b2a",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s2a",
            text: "Management is a title. Leadership is a behaviour. The best leaders we have worked with across hundreds of organisations share a common set of daily habits that set them apart from competent but unremarkable managers.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b2b",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s2b",
            text: "1. They Listen Before They Solve",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b2c",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s2c",
            text: "Great leaders resist the urge to jump straight to solutions. They ask clarifying questions, acknowledge emotions, and make their people feel genuinely heard before offering direction. This builds trust and often surfaces better solutions.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b2d",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s2d",
            text: "2. They Delegate Outcomes, Not Tasks",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b2e",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s2e",
            text: "Micro-management kills motivation. The best leaders define what success looks like and then trust their team to find the way there. This approach develops capability and frees the leader to focus on strategy.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: "article",
    title: "What hiring managers are really looking for in a CV in 2024",
    slug: { _type: "slug", current: "what-hiring-managers-look-for-cv-2024" },
    excerpt:
      "Formats change. Expectations evolve. We spoke to 12 hiring managers across sectors to find out what actually makes a CV stand out on the pile.",
    category: "recruitment",
    readTime: 5,
    featured: false,
    publishedAt: "2024-03-10T08:30:00Z",
    author: { name: "James Wilson", role: "Recruitment Director" },
    tags: ["CV", "recruitment", "hiring"],
    body: [
      {
        _type: "block",
        _key: "b3a",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s3a",
            text: "We surveyed 12 hiring managers across technology, finance, healthcare, and professional services to find out what they genuinely look for when reviewing a CV. The answers may surprise you.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b3b",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s3b",
            text: "Impact Over Responsibility",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b3c",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s3c",
            text: "Every single hiring manager told us the same thing: they want to see what you achieved, not just what you were responsible for. Use numbers wherever possible. 'Increased client retention by 18%' will always beat 'Responsible for client relationships'.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b3d",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s3d",
            text: "Tailoring Matters More Than Length",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b3e",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s3e",
            text: "A two-page CV that speaks directly to the advertised role will outperform a one-page or three-page CV that takes a generic approach. Mirror the language used in the job description. If they ask for 'stakeholder engagement', use that exact phrase.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: "article",
    title:
      "The rise of skills-based hiring — what it means for employers and candidates",
    slug: { _type: "slug", current: "rise-of-skills-based-hiring" },
    excerpt:
      "Degree requirements are dropping. Skills portfolios are rising. We examine the shift and what both sides of the hiring table need to know now.",
    category: "workplace-culture",
    readTime: 7,
    featured: false,
    publishedAt: "2024-03-08T11:00:00Z",
    author: { name: "Elena Rodriguez", role: "Strategy Consultant" },
    tags: ["skills-based hiring", "workplace trends", "recruitment"],
    body: [
      {
        _type: "block",
        _key: "b4a",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s4a",
            text: "A quiet revolution is reshaping the recruitment landscape. Across the UK and globally, organisations are moving away from rigid degree requirements and towards skills-based assessments. The results are striking: wider talent pools, stronger performance, and more diverse teams.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b4b",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s4b",
            text: "Why the Shift is Happening Now",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b4c",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s4c",
            text: "Several factors are driving this change. Technology skills evolve faster than curricula can keep pace. The cost of higher education has made degrees inaccessible to many talented individuals. And forward-thinking employers have recognised that credentials do not always predict performance.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b4d",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s4d",
            text: "What Candidates Should Do",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b4e",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s4e",
            text: "Build a portfolio. Document your projects. Get certified in relevant tools and methodologies. When you can demonstrate a skill rather than just claim it, you immediately stand out from the competition.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: "article",
    title:
      "Building a learning culture — why ongoing development is your biggest retention tool",
    slug: { _type: "slug", current: "building-a-learning-culture" },
    excerpt:
      "Organisations that invest in continuous development retain top talent for longer. Here is how to build a learning culture that sticks.",
    category: "training",
    readTime: 8,
    featured: false,
    publishedAt: "2024-03-05T14:00:00Z",
    author: { name: "Marcus Thorne", role: "Training Lead" },
    tags: ["learning culture", "corporate training", "retention"],
    body: [
      {
        _type: "block",
        _key: "b5a",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s5a",
            text: "The data is unambiguous: organisations with strong learning cultures experience 30–50% higher retention rates. Yet many companies still treat training as a one-off event rather than an ongoing strategic investment. Here is how to change that.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b5b",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s5b",
            text: "Start With Leadership Buy-In",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b5c",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s5c",
            text: "Learning culture starts at the top. When leaders visibly invest in their own development — attending workshops, sharing what they have learned, asking for feedback — it signals to every employee that growth is valued and expected.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b5d",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s5d",
            text: "Make Learning Accessible and Relevant",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b5e",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s5e",
            text: "Nobody wants to sit through a generic e-learning module. Effective learning programmes are personalised, role-relevant, and available in bite-sized formats that fit into the working day. Micro-learning, peer coaching, and on-the-job stretch assignments are all powerful tools.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: "article",
    title: "UK employment law changes you need to know in 2025",
    slug: { _type: "slug", current: "uk-employment-law-changes-2025" },
    excerpt:
      "A plain-English summary of the legislative updates affecting hiring, contracts, and employment rights this year.",
    category: "industry-news",
    readTime: 6,
    featured: false,
    publishedAt: "2024-02-28T09:00:00Z",
    author: { name: "Dr. Alistair Vance", role: "Head of Training" },
    tags: ["employment law", "UK", "legislation"],
    body: [
      {
        _type: "block",
        _key: "b6a",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s6a",
            text: "Employment law in the UK is evolving rapidly. Whether you are an employer reviewing your contracts or a job seeker understanding your rights, staying informed is essential. Here are the key changes taking effect in 2025.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b6b",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s6b",
            text: "Enhanced Flexible Working Rights",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b6c",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s6c",
            text: "From day one of employment, workers now have the right to request flexible working arrangements. Employers must respond within two months and provide a clear business reason if they decline. This represents a significant shift from the previous requirement of 26 weeks' continuous service.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b6d",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s6d",
            text: "Pay Transparency and Reporting",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b6e",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s6e",
            text: "Employers with more than 250 staff are now required to publish more detailed pay gap information, including ethnicity and disability pay gaps alongside the existing gender pay gap data. This increased transparency is driving meaningful conversations about equity.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: "article",
    title:
      "How to prepare for a promotion interview — insider tips from senior recruiters",
    slug: { _type: "slug", current: "prepare-for-promotion-interview" },
    excerpt:
      "Internal promotion interviews require a different approach from external ones. Our senior recruiters share what really makes the difference.",
    category: "career-advice",
    readTime: 7,
    featured: false,
    publishedAt: "2024-02-20T10:00:00Z",
    author: { name: "Elizabeth Ritem", role: "Founder & CEO" },
    tags: ["promotion", "interview", "career growth"],
    body: [
      {
        _type: "block",
        _key: "b7a",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s7a",
            text: "You have been in the role for two years. You know the business inside out. The promotion opportunity finally opens up — and suddenly you feel more nervous than you did for your original interview. Sound familiar? You are not alone.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b7b",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s7b",
            text: "Treat It Like an External Interview",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b7c",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s7c",
            text: "The biggest mistake candidates make in internal interviews is assuming the panel already knows their work. They do — but they want to see you articulate it. Prepare concrete examples, quantify your achievements, and present a clear vision for what you would do in the new role.",
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: "article",
    title: "Why diversity in leadership teams drives better business outcomes",
    slug: { _type: "slug", current: "diversity-in-leadership-teams" },
    excerpt:
      "The business case for diverse leadership is stronger than ever. We look at the evidence and what organisations can do to close the gap.",
    category: "workplace-culture",
    readTime: 8,
    featured: false,
    publishedAt: "2024-02-14T12:00:00Z",
    author: { name: "Aisha Bello", role: "Diversity & Inclusion Lead" },
    tags: ["diversity", "leadership", "workplace culture"],
    body: [
      {
        _type: "block",
        _key: "b8a",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s8a",
            text: "McKinsey's latest research confirms what many progressive organisations already know: companies in the top quartile for ethnic and gender diversity on leadership teams are 39% more likely to outperform their peers. Yet progress remains frustratingly slow in many sectors.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b8b",
        style: "h2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s8b",
            text: "Beyond the Moral Argument",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "b8c",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s8c",
            text: "Diverse teams bring diverse perspectives. They challenge groupthink, identify risks earlier, and develop products and services that better reflect the markets they serve. This is not just a social imperative — it is a competitive advantage.",
            marks: [],
          },
        ],
      },
    ],
  },
];

async function seed() {
  console.log("Seeding", articles.length, "articles to Sanity...\n");

  const transaction = client.transaction();
  for (const article of articles) {
    transaction.create(article);
  }

  const result = await transaction.commit();
  console.log("✅ Successfully seeded", result.documentIds.length, "articles!");
  console.log("Document IDs:", result.documentIds.join(", "));
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err.message);
  process.exit(1);
});
