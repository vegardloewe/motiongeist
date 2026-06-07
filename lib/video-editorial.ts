export interface VideoEditorial {
  summary: string;
  analysis: string[];
  takeaways: string[];
  patterns: string[];
}

export const videoEditorial: Record<string, VideoEditorial> = {
  "lovable-introducing-connectors": {
    summary:
      "A focused product announcement video for Lovable Connectors, useful for studying how AI builder tools explain integrations without slowing down the launch story.",
    analysis: [
      "This example is useful because it treats integrations as a workflow unlock, not just a feature checklist. For teams building product launch videos, that framing matters: the viewer should understand what changes in the product experience, why the change saves time, and how the new capability fits into the broader product promise.",
      "The video also belongs in a reference library for AI product demos because the subject is abstract. Connectors, agents, and automation layers are easy to explain in vague platform language. A strong motion reference for this kind of launch gives designers and marketers a way to compare pacing, interface emphasis, and the balance between product UI and benefit-led narration.",
    ],
    takeaways: [
      "Frame integrations around the user workflow they make possible.",
      "Keep the message concrete when the product capability is abstract.",
      "Use UI motion to connect setup, action, and outcome.",
    ],
    patterns: ["Feature announcement", "Integration demo", "AI workflow"],
  },
  "beehiiv-automations-v3": {
    summary:
      "A SaaS automation launch reference from Beehiiv, suited for teams studying how to present complex workflow builders in a clear product video.",
    analysis: [
      "Automation products need careful explanation because the value often sits across several steps rather than one obvious screen. This video is worth collecting as a reference for how a product team can introduce a system-level upgrade while keeping the message tied to creator outcomes, campaign control, and repeatable growth workflows.",
      "For Motiongeist, this kind of example helps round out the product video library beyond AI tools. It gives newsletter, CRM, and lifecycle teams a comparable launch format: show the product surface, clarify the upgrade, and make the viewer feel that the new version is more capable without requiring a deep documentation read.",
    ],
    takeaways: [
      "Show automation as a sequence, not a static feature.",
      "Connect product complexity to a simple creator benefit.",
      "Use versioned launches to signal maturity and momentum.",
    ],
    patterns: ["Feature announcement", "Workflow automation", "SaaS launch"],
  },
  "firecrawl-introducing-agent": {
    summary:
      "A developer-facing AI agent announcement for Firecrawl, useful for studying how technical products package a new capability for fast comprehension.",
    analysis: [
      "Developer tools often need to move faster than traditional brand videos because the audience is scanning for capability, use case, and credibility. This video is useful as a reference for an announcement where the product concept is concise but the implications are broad: an agent that can change how teams collect, structure, or act on web data.",
      "The strongest lesson for product marketers is the importance of naming and context. A slash-command style product name creates immediate developer familiarity, while the demo format needs to quickly answer what the agent does, where it fits, and why the viewer should try it now.",
    ],
    takeaways: [
      "Use familiar developer language when launching technical primitives.",
      "Lead with capability, then show the workflow context.",
      "Avoid over-explaining when the audience already understands the problem space.",
    ],
    patterns: ["AI workflow", "Developer tool demo", "Feature announcement"],
  },
  "goodnotes-6": {
    summary:
      "A consumer productivity product launch for Goodnotes 6, useful for studying versioned app announcements and feature-led upgrade storytelling.",
    analysis: [
      "Goodnotes is a useful reference because note-taking products are tactile, personal, and habit-driven. A launch video for this category has to communicate polish and utility at the same time: the viewer should see what is new, but also feel that the product remains dependable for daily work.",
      "For designers, this is a helpful counterpoint to faster SaaS demos. Consumer productivity launches often benefit from calmer pacing, clear interface moments, and a stronger sense of continuity between old habits and new features. That makes it valuable for teams trying to introduce meaningful upgrades without making the product feel unfamiliar.",
    ],
    takeaways: [
      "Balance new features with continuity for existing users.",
      "Let interface details carry part of the emotional story.",
      "Use version numbers when the upgrade needs to feel substantial.",
    ],
    patterns: ["Version launch", "Productivity app demo", "Feature announcement"],
  },
  "copilot-in-edge": {
    summary:
      "A Microsoft Edge and Copilot product video showing how AI assistance can be framed inside an existing browser experience.",
    analysis: [
      "This example is important because the product value depends on context. Copilot in Edge is not a standalone destination; it is an assistant layered into a browser workflow. That gives product teams a useful reference for explaining embedded AI without making the video feel like a generic AI montage.",
      "The launch format is also valuable for mature products. When a feature sits inside a widely known surface, the video needs to show what is different while respecting that the viewer already understands the base product. The motion and pacing should make the new interaction feel accessible, not disruptive.",
    ],
    takeaways: [
      "Show embedded AI inside familiar user journeys.",
      "Make the host product recognizable before introducing the assistant.",
      "Explain the new behavior through tasks instead of platform claims.",
    ],
    patterns: ["AI workflow", "Feature announcement", "Embedded assistant"],
  },
  "openai-brand": {
    summary:
      "A brand video reference from OpenAI, useful for studying how technology companies express identity, restraint, and product ambition through motion.",
    analysis: [
      "Brand films for technical companies work best when they make the company feel legible without reducing it to product screenshots. This example belongs in the library because it gives teams a reference for the more atmospheric side of product communication: tone, identity, visual system, and the feeling of momentum around a platform.",
      "It is especially useful next to the product demos in Motiongeist. Comparing a brand film with feature launches helps teams decide when to explain and when to signal. Not every video should teach the viewer how a product works; some are meant to make the brand feel coherent, trusted, and distinct.",
    ],
    takeaways: [
      "Use brand motion to create recognition beyond product UI.",
      "Keep the message restrained when trust is part of the positioning.",
      "Pair abstract identity work with enough specificity to feel ownable.",
    ],
    patterns: ["Brand film", "Identity system", "Technology positioning"],
  },
  "chatgpt-atlas": {
    summary:
      "An AI product launch example for ChatGPT Atlas, useful for studying how new product surfaces are introduced around familiar assistant behavior.",
    analysis: [
      "This video is a useful reference for launching a new product surface under an already recognizable AI brand. The challenge is different from introducing a startup product: the audience may understand the parent product, but still needs to understand why this specific surface exists and what behavior it changes.",
      "For teams building AI tools, the page is useful as a comparison point for product naming, interface emphasis, and capability framing. It can help answer practical launch questions: how much context is required, how quickly should the UI appear, and where should the video move from brand promise into concrete workflow?",
    ],
    takeaways: [
      "Anchor new surfaces in familiar product behavior.",
      "Show what changes in the user workflow early.",
      "Use the parent brand to build trust without skipping product clarity.",
    ],
    patterns: ["AI workflow", "Product launch", "New surface"],
  },
  "rows-3.0": {
    summary:
      "A versioned SaaS launch for Rows 3.0, useful for studying how spreadsheet products communicate upgrades, AI features, and workflow breadth.",
    analysis: [
      "Spreadsheet products are difficult to explain in motion because they are both familiar and extremely flexible. A strong launch video has to show the recognizable grid while making the upgrade feel more powerful than a list of incremental improvements. This Rows example is useful for that exact challenge.",
      "The versioned framing also gives the video a clear editorial job: make the product feel like it has crossed a threshold. Teams planning major releases can use this as a reference for how to package interface changes, AI assistance, and workflow improvements into one coherent announcement.",
    ],
    takeaways: [
      "Use familiar product surfaces as anchors for new capability.",
      "Make versioned releases feel like a meaningful step forward.",
      "Show breadth without turning the video into a feature dump.",
    ],
    patterns: ["Version launch", "AI workflow", "SaaS launch"],
  },
  "clickup-4.0": {
    summary:
      "A major ClickUp release video, useful for studying how productivity platforms announce broad product upgrades without losing narrative focus.",
    analysis: [
      "Large productivity platforms face a specific launch problem: they have many features, many audiences, and many workflows competing for attention. This video is worth collecting because it can be studied as a reference for compressing a major release into a message that still feels organized.",
      "The lesson for SaaS teams is to create hierarchy. A version launch should not treat every change equally. It needs a central promise, a few proof points, and enough interface evidence to make the release feel real. That balance is what makes this kind of example valuable for Motiongeist.",
    ],
    takeaways: [
      "Give major releases one clear organizing promise.",
      "Use product UI as proof rather than decoration.",
      "Group related improvements into a coherent workflow story.",
    ],
    patterns: ["Version launch", "SaaS launch", "Productivity app demo"],
  },
  "clickup-super-agents": {
    summary:
      "An AI agents launch reference from ClickUp, useful for studying how productivity platforms explain autonomous help inside team workflows.",
    analysis: [
      "AI agent videos need to clarify both the agent behavior and the human benefit. This ClickUp example is useful because it sits in a crowded category where many products make similar claims. The differentiator has to come from workflow specificity: what the agents do, where they live, and why they matter to the team.",
      "For product marketers, it is a good reference for avoiding abstract AI language. The more concrete the tasks, handoffs, and outcomes appear, the easier it is for the viewer to understand the promise. That makes it valuable for any team launching assistant, agent, or automation features inside an existing work platform.",
    ],
    takeaways: [
      "Tie agents to specific team workflows.",
      "Make autonomous behavior visible through concrete tasks.",
      "Use the existing product context to make AI feel practical.",
    ],
    patterns: ["AI workflow", "Workflow automation", "Feature announcement"],
  },
  "lovable-2.0": {
    summary:
      "A versioned AI product launch from Lovable, useful for studying how fast-moving builder tools package a major release.",
    analysis: [
      "AI builder products evolve quickly, so a version launch needs to do more than announce that the tool is better. It has to signal a new level of capability while giving users enough concrete evidence to understand what changed. This Lovable example is useful for studying that balance.",
      "The page also helps compare two different Lovable announcements in the library: one broad version release and one narrower connectors launch. That comparison is valuable for teams deciding whether a video should introduce the whole product direction or focus tightly on a single workflow improvement.",
    ],
    takeaways: [
      "Use version launches to communicate a broader product step change.",
      "Show capability improvements through practical builder workflows.",
      "Keep fast-moving AI narratives grounded in visible product behavior.",
    ],
    patterns: ["Version launch", "AI workflow", "Product launch"],
  },
  spline: {
    summary:
      "A creative tool product video for Spline, useful for studying how visual software can show capability through the work it enables.",
    analysis: [
      "Creative tools need to sell possibility without becoming vague. This Spline example is useful because the category is inherently visual: the product can demonstrate its value through the quality, speed, and range of things users can make. That gives designers a strong reference for capability-led motion.",
      "For teams launching design, 3D, or creative software, the key lesson is to make the output feel central. Interface moments matter, but the viewer also needs to see why the tool expands their creative range. A strong video in this category turns product mechanics into visible creative outcomes.",
    ],
    takeaways: [
      "Let user-created output carry the product promise.",
      "Balance interface clarity with expressive visual results.",
      "Use motion to make creative capability feel immediate.",
    ],
    patterns: ["Creative tool demo", "Product launch", "Interface showcase"],
  },
  "google-ai-mode": {
    summary:
      "A Google AI Mode product video, useful for studying how search-adjacent AI features are explained inside a familiar consumer workflow.",
    analysis: [
      "This example is useful because it introduces AI in a product context that users already understand. Search is familiar, but AI Mode changes the interaction model. A good launch video for this kind of feature has to show the continuity with existing behavior while making the new mode feel worth trying.",
      "For product teams, the reference is about framing. The video should avoid treating AI as a separate abstraction and instead show how the user asks, explores, compares, or completes a task differently. That makes it relevant for any consumer product adding AI to an established habit.",
    ],
    takeaways: [
      "Show AI as a mode inside an existing behavior.",
      "Use familiar tasks to reduce the learning curve.",
      "Explain the interaction change before expanding into broader claims.",
    ],
    patterns: ["AI workflow", "Embedded assistant", "Consumer product demo"],
  },
  "google-gemini-era": {
    summary:
      "A Google Gemini positioning video, useful for studying how large technology companies frame a platform shift around AI.",
    analysis: [
      "Platform videos have a different job from narrow feature demos. They need to make a direction feel inevitable, understandable, and broadly relevant. This Gemini example is useful as a reference for that higher-level communication: less about one screen, more about how a company wants the audience to understand the next phase of its products.",
      "The video also helps product and brand teams compare platform storytelling against tactical launches. When the message is an era, ecosystem, or strategic shift, motion needs to connect multiple use cases without making the story feel scattered. That makes this a valuable brand-positioning reference.",
    ],
    takeaways: [
      "Use platform storytelling when the message is bigger than one feature.",
      "Connect multiple use cases through a shared product direction.",
      "Make strategic shifts feel understandable for a broad audience.",
    ],
    patterns: ["Technology positioning", "AI workflow", "Brand film"],
  },
  "gamma-3.0": {
    summary:
      "A Gamma 3.0 launch video, useful for studying how AI creation tools communicate speed, polish, and a major product upgrade.",
    analysis: [
      "Gamma sits in a category where the output matters as much as the workflow. A strong launch video needs to show that the product can help users move from idea to polished artifact quickly, without making the promise feel generic. This example is useful for studying that creator-product balance.",
      "The versioned release frame gives the announcement a sense of maturity. Teams planning similar launches can compare how much emphasis to place on AI generation, editing control, templates, collaboration, and final output. The best videos in this category make the user feel faster without implying they lose creative direction.",
    ],
    takeaways: [
      "Show the path from idea to finished output.",
      "Balance AI speed with user control.",
      "Use versioning to make product maturity visible.",
    ],
    patterns: ["Version launch", "AI workflow", "Creative tool demo"],
  },
  "rebranding-resend": {
    summary:
      "A Resend rebrand video, useful for studying how developer-focused companies reveal a new identity while maintaining product credibility.",
    analysis: [
      "Rebrand videos need to do more than show a new logo. They have to explain a shift in confidence, scope, or audience while making the company feel continuous with what users already trust. This Resend example is useful because developer brands often need restraint, clarity, and a high bar for craft.",
      "For teams planning identity updates, the reference is especially valuable beside product launches. It shows a different kind of motion job: not teaching a workflow, but making the brand system feel intentional. That can include typography, rhythm, product-adjacent imagery, and a stronger sense of point of view.",
    ],
    takeaways: [
      "Treat a rebrand as a shift in meaning, not only visuals.",
      "Keep product credibility visible for developer audiences.",
      "Use motion to make the identity system feel coherent.",
    ],
    patterns: ["Rebrand", "Brand film", "Technology positioning"],
  },
  contra: {
    summary:
      "A brand relaunch video for Contra, useful for studying how marketplace products communicate a renewed identity and product direction.",
    analysis: [
      "Marketplace brands need to speak to more than one audience. A relaunch video has to make the product feel attractive to both sides of the network while still keeping the story simple. This Contra example is useful for teams studying brand-led repositioning in a product with community and commerce dynamics.",
      "The video belongs in a curated library because relaunches often combine identity, product proof, and audience signaling. The strongest examples make the viewer understand not only what changed, but who the product is now for and why the new direction deserves attention.",
    ],
    takeaways: [
      "Use relaunch videos to clarify audience and direction.",
      "Balance brand personality with product proof.",
      "Make marketplace value understandable from both sides.",
    ],
    patterns: ["Rebrand", "Brand film", "Marketplace launch"],
  },
  base44: {
    summary:
      "A Base44 brand video built around the promise of building ideas your way, useful for studying positioning for AI app creation tools.",
    analysis: [
      "AI app builders often compete on a similar promise: turn ideas into working products faster. This Base44 example is useful because the phrase and framing point toward user agency, not only automation. That distinction matters for tools that want to feel empowering rather than replacing the maker.",
      "For product and brand teams, this is a useful reference for the softer side of AI product marketing. Instead of only showing features, a brand-led video can communicate who the product is for, what kind of ambition it supports, and how the tool wants users to feel when they start building.",
    ],
    takeaways: [
      "Position AI creation around user agency.",
      "Use brand storytelling when the promise is emotional as well as functional.",
      "Make the product category clear without reducing the video to a demo.",
    ],
    patterns: ["Brand film", "AI workflow", "Product launch"],
  },
  "manus-1.5": {
    summary:
      "A Manus 1.5 AI product launch, useful for studying how agentic products communicate improved capability through a versioned release.",
    analysis: [
      "Agentic products are hard to explain because the value often appears across planning, execution, and follow-through. A versioned launch like this gives teams a reference for making incremental capability improvements feel concrete. The viewer should understand what the agent can now handle that previously felt out of reach.",
      "The example is also valuable for comparing AI product narratives. Some launches focus on a single feature, while others frame the product as becoming more capable overall. Manus 1.5 fits the second pattern, making it useful for teams thinking about maturity, trust, and progress in an AI assistant category.",
    ],
    takeaways: [
      "Show agent progress through tasks the viewer can understand.",
      "Use versioning to build confidence in product maturity.",
      "Make improved autonomy feel practical rather than vague.",
    ],
    patterns: ["Version launch", "AI workflow", "Product launch"],
  },
  "gmail-gemini-era": {
    summary:
      "A Gmail and Gemini AI product reference, useful for studying how assistance is introduced inside a mature communication workflow.",
    analysis: [
      "Email is a deeply familiar workflow, which makes AI launches both easier and harder. The viewer already understands the problem space, but the video still needs to prove that the assistant improves real communication tasks. This example is useful for studying how AI can be framed as help inside an existing habit.",
      "For product teams adding intelligence to mature tools, the important lesson is specificity. The strongest videos show how the assistant helps compose, summarize, search, triage, or act on information. That makes the new feature feel like an improvement to the workflow rather than a generic AI layer.",
    ],
    takeaways: [
      "Introduce AI through familiar communication tasks.",
      "Make assistance feel embedded in the workflow.",
      "Use practical outcomes to avoid generic AI positioning.",
    ],
    patterns: ["AI workflow", "Embedded assistant", "Consumer product demo"],
  },
};
