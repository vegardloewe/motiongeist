export interface EditorialPage {
  slug: string;
  title: string;
  description: string;
  intro: string[];
  videoSlugs: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  takeaways: string[];
}

export const editorialPages: EditorialPage[] = [
  {
    slug: "5-best-product-launch-videos-this-week",
    title: "5 best product launch videos this week",
    description:
      "A shareable Motiongeist roundup of five strong product launch videos, selected for launch structure, motion craft, and product storytelling.",
    intro: [
      "This recurring Motiongeist format highlights five product launch videos worth studying right now. The goal is not to rank companies; it is to make useful patterns easier to spot.",
      "Each pick shows a different way to frame a software release, from major version launches to AI product surfaces and workflow-focused announcements.",
    ],
    videoSlugs: [
      "clickup-4.0",
      "chatgpt-atlas",
      "lovable-2.0",
      "rows-3.0",
      "gamma-3.0",
    ],
    sections: [
      {
        heading: "Why these five stand out",
        body: "They each give the viewer a clear product object and a reason to care. The videos vary in tone, but they all use motion to make product change feel more tangible than a release note.",
      },
      {
        heading: "How to compare them",
        body: "Watch the opening sequence, the first product UI moment, and the final call-to-action. Those three points reveal how each team balances excitement, proof, and clarity.",
      },
    ],
    takeaways: [
      "Major launches need one organizing promise.",
      "The product should appear early enough to ground the story.",
      "Motion works best when it turns a release into a visible workflow.",
    ],
  },
  {
    slug: "how-clickup-structures-product-announcements",
    title: "How ClickUp structures product announcements",
    description:
      "A Motiongeist breakdown of ClickUp product announcement videos, focused on release hierarchy, AI positioning, and productivity workflow storytelling.",
    intro: [
      "ClickUp is useful to study because its product announcements often need to cover a lot of surface area. The company has to explain broad productivity changes without making the release feel scattered.",
      "This breakdown looks at how ClickUp uses major-release framing and AI-feature framing to create structure around complex product updates.",
    ],
    videoSlugs: ["clickup-4.0", "clickup-super-agents"],
    sections: [
      {
        heading: "Start with the release frame",
        body: "ClickUp 4.0 uses versioning to tell viewers that the product has reached a meaningful new stage. That frame gives the announcement permission to cover several improvements while still feeling like one release.",
      },
      {
        heading: "Make AI practical",
        body: "ClickUp Super Agents narrows the story around AI help inside team workflows. The useful lesson is that agent announcements become clearer when they are tied to concrete work rather than broad autonomy claims.",
      },
      {
        heading: "Use product context as proof",
        body: "Both examples rely on the existing ClickUp workspace as context. That helps the videos show where the new capability lives and why it belongs in the product users already know.",
      },
    ],
    takeaways: [
      "Use versioning when the release is broad.",
      "Use workflow specificity when announcing AI agents.",
      "Let the existing product surface make the update credible.",
    ],
  },
  {
    slug: "best-ai-product-demo-videos",
    title: "Best AI product demo videos",
    description:
      "A curated editorial list of AI product demo videos that explain assistants, agents, automation, and AI workflows with concrete product context.",
    intro: [
      "The best AI product demo videos make the technology feel useful before they make it feel impressive. They show a task, a product surface, and an outcome the viewer can understand.",
      "This list collects AI demos and launches that are worth studying for clarity, workflow framing, and product-led proof.",
    ],
    videoSlugs: [
      "chatgpt-atlas",
      "copilot-in-edge",
      "clickup-super-agents",
      "google-ai-mode",
      "gmail-gemini-era",
      "manus-1.5",
    ],
    sections: [
      {
        heading: "Specificity beats magic",
        body: "AI videos often default to abstract possibility. The stronger format shows what the user is trying to do, how the AI responds, and what happens next.",
      },
      {
        heading: "The product surface matters",
        body: "When AI is embedded in a browser, email client, workspace, or app builder, the video should make that context visible. It helps viewers understand adoption and trust.",
      },
    ],
    takeaways: [
      "Show tasks, not just capability.",
      "Make the assistant or agent behavior visible.",
      "Anchor AI claims in recognizable product workflows.",
    ],
  },
  {
    slug: "before-after-feature-launch-motion-patterns",
    title: "Before/after: feature launch motion patterns",
    description:
      "A Motiongeist editorial breakdown of before-and-after motion patterns for feature launch videos and product announcements.",
    intro: [
      "Feature launch videos often need to communicate a before-and-after state without literally showing a split-screen comparison. Motion can do that by showing friction, introducing the new capability, and resolving the workflow.",
      "This breakdown turns that pattern into a reusable way to study product announcement videos.",
    ],
    videoSlugs: [
      "lovable-introducing-connectors",
      "beehiiv-automations-v3",
      "firecrawl-introducing-agent",
      "google-ai-mode",
      "copilot-in-edge",
    ],
    sections: [
      {
        heading: "Before: establish the constraint",
        body: "The opening needs to imply what was hard, slow, disconnected, or limited. This does not always require a literal problem scene; it can be done through setup copy, UI state, or a familiar workflow.",
      },
      {
        heading: "Transition: introduce the feature as the change",
        body: "The feature should appear as the turning point. In strong launch videos, motion directs attention to the exact product behavior that changes the user experience.",
      },
      {
        heading: "After: show the resolved workflow",
        body: "The ending should make the improved state visible. That might mean faster setup, smarter assistance, connected tools, or a cleaner path from input to outcome.",
      },
    ],
    takeaways: [
      "A feature launch needs a visible change in state.",
      "Motion should guide attention to the turning point.",
      "The resolved workflow should feel easier to explain than the old one.",
    ],
  },
  {
    slug: "motion-breakdowns",
    title: "Motion breakdowns",
    description:
      "A recurring Motiongeist editorial format for breaking down motion choices in product launch videos, brand films, and SaaS demos.",
    intro: [
      "Motion breakdowns are short editorial notes that explain why a video works. The focus is on pacing, interface emphasis, transition logic, product proof, and how the motion supports the message.",
      "This format gives Motiongeist a repeatable way to turn a curated gallery into a useful reference library for product marketers, designers, founders, and motion teams.",
    ],
    videoSlugs: [
      "openai-brand",
      "rebranding-resend",
      "spline",
      "rows-3.0",
      "lovable-introducing-connectors",
      "clickup-4.0",
    ],
    sections: [
      {
        heading: "What a breakdown should cover",
        body: "A useful breakdown identifies the product story, the first moment of clarity, the motion pattern being used, and the part of the video that could be reused as a reference for another team.",
      },
      {
        heading: "Why the format is shareable",
        body: "People share references when the commentary helps them see something they can apply. A motion breakdown should make the video more useful than it was as a standalone embed.",
      },
    ],
    takeaways: [
      "Name the motion pattern clearly.",
      "Explain the product communication job.",
      "Keep the commentary specific enough to be reused by another team.",
    ],
  },
];

export function getAllEditorialSlugs(): string[] {
  return editorialPages.map((page) => page.slug);
}

export function getEditorialPageBySlug(
  slug: string
): EditorialPage | undefined {
  return editorialPages.find((page) => page.slug === slug);
}
