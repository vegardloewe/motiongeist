export function getCategoryDescription(category: string): string {
  if (category === "Product") {
    return "Curated product launch videos, feature announcements, SaaS demos, and AI product videos for teams studying how software companies explain new capabilities through motion.";
  }

  if (category === "Brand") {
    return "Curated brand videos, rebrands, identity films, and positioning videos from technology companies using motion to express a clearer product and company story.";
  }

  return `Curated ${category.toLowerCase()} videos from Motiongeist, collected as references for product marketers, designers, founders, and motion teams.`;
}

export function getTagDescription(tag: string): string {
  return `A curated set of product and brand videos tagged ${tag}. Use these examples to compare launch messaging, UI motion, pacing, and visual storytelling across related software products.`;
}

export function getCreatorDescription(creator: string): string {
  return `Product and brand videos from ${creator}, collected by Motiongeist as references for launch strategy, motion design, product storytelling, and software marketing inspiration.`;
}

export function getPatternDescription(pattern: string): string {
  const descriptions: Record<string, string> = {
    "AI workflow":
      "AI product videos that explain agents, assistants, automation, and intelligent workflows through concrete product context instead of generic AI claims.",
    "Brand film":
      "Brand films from technology companies, collected for teams studying identity, tone, positioning, and motion-led storytelling beyond a feature demo.",
    "Consumer product demo":
      "Consumer product demos that introduce new capabilities inside familiar everyday workflows, with an emphasis on clarity and adoption.",
    "Creative tool demo":
      "Creative tool videos that show what users can make, balancing interface clarity with expressive output and product capability.",
    "Developer tool demo":
      "Developer tool videos that communicate technical capability quickly, using workflow context, naming, and proof instead of broad platform language.",
    "Embedded assistant":
      "Videos showing AI assistants inside existing products, useful for studying how new intelligence layers are introduced without making the host product feel unfamiliar.",
    "Feature announcement":
      "Feature announcement videos that focus on a specific capability, showing what changed, why it matters, and how the update fits into the product workflow.",
    "Identity system":
      "Motion references for identity systems, visual language, and brand expression in technology products.",
    "Integration demo":
      "Integration demo videos that show how connectors, data flows, and connected tools unlock more useful product workflows.",
    "Interface showcase":
      "Interface-led videos where the product surface, interaction design, and UI motion carry much of the story.",
    "Marketplace launch":
      "Marketplace launch and relaunch videos that need to speak to multiple audiences while keeping the product value easy to understand.",
    "New surface":
      "Product videos introducing a new app, mode, browser, workspace, or surface under an existing product or brand.",
    "Product launch":
      "Product launch videos that introduce a new product, product direction, or major capability through a clear narrative and visible product proof.",
    "Productivity app demo":
      "Productivity app videos for work, notes, spreadsheets, browsers, and collaboration tools where workflow clarity is central.",
    Rebrand:
      "Rebrand videos from technology companies, useful for studying how new identity systems are revealed while maintaining product credibility.",
    "SaaS launch":
      "SaaS launch videos that package product upgrades, platform changes, and customer-facing benefits into a clear announcement.",
    "Technology positioning":
      "Technology positioning videos that explain a broader company, platform, or product direction rather than one narrow feature.",
    "Version launch":
      "Version launch videos for major releases, useful for studying how teams make product maturity and step-change improvements feel concrete.",
    "Workflow automation":
      "Workflow automation videos that show sequences, triggers, agents, and repeatable systems in a way that makes product value easy to grasp.",
  };

  return (
    descriptions[pattern] ??
    `Curated ${pattern.toLowerCase()} videos from Motiongeist, collected as motion and product storytelling references.`
  );
}
