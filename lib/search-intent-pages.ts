export interface SearchIntentPage {
  slug: string;
  title: string;
  description: string;
  intro: string[];
  videoSlugs: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export const searchIntentPages: SearchIntentPage[] = [
  {
    slug: "best-saas-product-launch-videos",
    title: "Best SaaS product launch videos",
    description:
      "A curated set of SaaS product launch videos from Motiongeist, selected for teams studying feature announcements, major releases, and product storytelling.",
    intro: [
      "The best SaaS product launch videos make a product update feel concrete quickly. They show the product, clarify the user problem, and give the release enough narrative shape that it feels like a meaningful step forward rather than a list of features.",
      "Use these examples to compare how software teams package major releases, AI upgrades, new workflows, and platform changes into videos that are useful for buyers, users, designers, and product marketers.",
    ],
    videoSlugs: [
      "clickup-4.0",
      "lovable-2.0",
      "rows-3.0",
      "gamma-3.0",
      "beehiiv-automations-v3",
      "firecrawl-introducing-agent",
    ],
    sections: [
      {
        heading: "What strong SaaS launch videos have in common",
        body: "They create hierarchy. A launch video has to tell the viewer what changed, why it matters, and where to look in the interface. The strongest examples do not give every feature equal weight; they organize the release around one clear product promise.",
      },
      {
        heading: "How to use these references",
        body: "Compare the first ten seconds, the moment where the product UI appears, and the way each video moves from benefit to proof. Those transitions are often where a launch video either becomes memorable or starts to feel like a generic release asset.",
      },
    ],
  },
  {
    slug: "ai-product-demo-video-examples",
    title: "AI product demo video examples",
    description:
      "AI product demo video examples for teams studying how to explain agents, assistants, automation, and AI workflows with clear product context.",
    intro: [
      "AI product demo videos need more specificity than most product launches. Viewers have heard the broad promises already, so the useful work is showing where the assistant, agent, or model actually changes a workflow.",
      "These examples are curated for studying practical AI product communication: visible product surfaces, task-based storytelling, and motion that makes abstract capability easier to understand.",
    ],
    videoSlugs: [
      "chatgpt-atlas",
      "copilot-in-edge",
      "clickup-super-agents",
      "google-ai-mode",
      "gmail-gemini-era",
      "manus-1.5",
      "lovable-introducing-connectors",
      "base44",
    ],
    sections: [
      {
        heading: "The problem with generic AI demos",
        body: "Generic AI videos often show magic without context. Better demos show the user, the task, the product surface, and the outcome. That makes the AI feel useful instead of interchangeable.",
      },
      {
        heading: "What to look for",
        body: "Look for moments where the video explains the prompt, the system response, and the next user action. Those details make AI capability legible and give the viewer confidence that the product can handle real work.",
      },
    ],
  },
  {
    slug: "brand-video-inspiration",
    title: "Brand video inspiration",
    description:
      "Brand video inspiration from technology companies using motion to express identity, positioning, product ambition, and a stronger point of view.",
    intro: [
      "Brand videos do not need to explain every product detail. Their job is to make a company feel recognizable, intentional, and different enough to remember.",
      "This collection focuses on brand films, rebrands, and positioning videos from technology companies where motion carries tone, identity, and product ambition.",
    ],
    videoSlugs: [
      "openai-brand",
      "rebranding-resend",
      "contra",
      "base44",
      "google-gemini-era",
    ],
    sections: [
      {
        heading: "When a brand video is the right format",
        body: "Use a brand video when the message is bigger than one feature: a new identity, a new market position, or a clearer company story. The format works best when it creates a feeling that the product experience can later prove.",
      },
      {
        heading: "Motion as identity",
        body: "Typography, pacing, transitions, UI glimpses, and restraint all become brand signals. The strongest examples use motion as part of the identity system, not just decoration around a logo reveal.",
      },
    ],
  },
  {
    slug: "app-launch-video-examples",
    title: "App launch video examples",
    description:
      "App launch video examples for teams studying how new apps, product surfaces, and major app releases are introduced through motion.",
    intro: [
      "App launch videos need to make a new product or product surface feel immediately understandable. The viewer should know what the app is, who it is for, and what changes in their workflow.",
      "These references include consumer apps, productivity tools, creative tools, and AI products that use launch videos to introduce new product behavior.",
    ],
    videoSlugs: [
      "chatgpt-atlas",
      "goodnotes-6",
      "spline",
      "gamma-3.0",
      "rows-3.0",
      "lovable-2.0",
    ],
    sections: [
      {
        heading: "Show the product early",
        body: "The best app launch videos do not make viewers wait too long for the interface. They establish the category quickly, then use motion to make the product feel smoother, faster, or more capable than the alternatives.",
      },
      {
        heading: "Make the first use case obvious",
        body: "A launch video can suggest a broad future, but it still needs one clear first use case. Without that anchor, the app can feel impressive but hard to place.",
      },
    ],
  },
  {
    slug: "product-announcement-video-examples",
    title: "Product announcement video examples",
    description:
      "Product announcement video examples for feature launches, version releases, integrations, AI updates, and software product announcements.",
    intro: [
      "Product announcement videos sit between product marketing and product education. They need to create excitement while still explaining what is new.",
      "This page collects examples that show different announcement structures: single-feature launches, major version releases, integration announcements, and AI capability updates.",
    ],
    videoSlugs: [
      "lovable-introducing-connectors",
      "beehiiv-automations-v3",
      "firecrawl-introducing-agent",
      "clickup-super-agents",
      "google-ai-mode",
      "manus-1.5",
    ],
    sections: [
      {
        heading: "A product announcement needs a clear object",
        body: "The viewer should be able to name the thing being announced. Whether it is a connector, an agent, a new mode, or a major version, the video works better when the announcement has a clear object and a clear benefit.",
      },
      {
        heading: "Feature proof beats feature volume",
        body: "A short announcement cannot prove everything. Stronger videos choose a few meaningful moments and make them visible through interface motion, task framing, or a clear before-and-after workflow.",
      },
    ],
  },
  {
    slug: "motion-design-examples-for-saas",
    title: "Motion design examples for SaaS",
    description:
      "Motion design examples for SaaS teams looking for product UI motion, launch videos, feature announcements, and brand storytelling references.",
    intro: [
      "Motion design for SaaS has a practical job: it needs to make software easier to understand. The best examples use movement to guide attention, reveal workflow, and make product value feel tangible.",
      "This collection is built for SaaS designers, product marketers, and founders who want references for UI motion, launch pacing, and product storytelling.",
    ],
    videoSlugs: [
      "clickup-4.0",
      "rows-3.0",
      "beehiiv-automations-v3",
      "lovable-introducing-connectors",
      "rebranding-resend",
      "spline",
    ],
    sections: [
      {
        heading: "Motion should clarify the workflow",
        body: "Useful SaaS motion is rarely just polish. It helps the viewer understand what changed, where the action happens, and why the product is easier or more powerful than before.",
      },
      {
        heading: "Balance UI detail and story",
        body: "Too much UI detail can slow down a launch video, while too little makes the claim feel unsupported. These references show different ways to balance interface proof with a broader product or brand story.",
      },
    ],
  },
];

export function getAllSearchIntentSlugs(): string[] {
  return searchIntentPages.map((page) => page.slug);
}

export function getSearchIntentPageBySlug(
  slug: string
): SearchIntentPage | undefined {
  return searchIntentPages.find((page) => page.slug === slug);
}
