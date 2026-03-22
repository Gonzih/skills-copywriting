#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const os = require('os');

const skillsDir = path.join(os.homedir(), '.claude', 'skills');
fs.mkdirSync(skillsDir, { recursive: true });

const skills = {
  'ad-copy.md': `---
name: ad-copy
description: Write persuasive ad copy for any platform
---

Write persuasive ad copy for the specified platform and product.

## Instructions

1. Ask for (or use provided): product/service, target platform (Facebook, Google, LinkedIn, etc.), target audience, key benefit, tone
2. Write headline(s) optimized for the platform's character limits
3. Write body copy with a clear value proposition and CTA
4. Provide 2-3 variations to A/B test
5. Include notes on why each element works

Focus on benefits over features, emotional triggers, and platform-specific best practices.
`,

  'email-sequence.md': `---
name: email-sequence
description: Write email drip sequences that convert
---

Write a high-converting email drip sequence for the specified goal.

## Instructions

1. Ask for (or use provided): product/service, sequence goal (onboarding, nurture, sales, re-engagement), audience segment, sequence length
2. Write each email with: subject line, preview text, body copy, and CTA
3. Include timing recommendations between emails
4. Use storytelling, social proof, and urgency where appropriate
5. Each email should have a single clear objective

Follow the AIDA framework (Attention, Interest, Desire, Action) across the sequence.
`,

  'landing-page.md': `---
name: landing-page
description: Write high-converting landing page copy
---

Write high-converting landing page copy for the specified offer.

## Instructions

1. Ask for (or use provided): product/service, primary offer, target audience, main pain point, key differentiator
2. Write all sections: hero headline + subheadline, value proposition, features/benefits, social proof placeholders, FAQ, and CTA sections
3. Use the PAS (Problem-Agitate-Solution) or AIDA framework
4. Write in a scannable format with headers, bullets, and short paragraphs
5. Optimize the CTA button copy and placement

Focus on clarity, specificity, and removing objections.
`,

  'brand-story.md': `---
name: brand-story
description: Craft compelling brand origin and mission stories
---

Craft a compelling brand origin and mission story.

## Instructions

1. Ask for (or use provided): company name, founding story details, founder's motivation, the problem being solved, current mission/vision
2. Write a short-form brand story (150-200 words) for website About pages
3. Write a long-form narrative (400-600 words) for press kits and deep-dive content
4. Extract a 1-2 sentence mission statement
5. Identify 3 core brand values from the story

Use the hero's journey structure: status quo → problem → turning point → solution → mission.
`
};

let installed = 0;
for (const [filename, content] of Object.entries(skills)) {
  const dest = path.join(skillsDir, filename);
  fs.writeFileSync(dest, content);
  console.log(`✓ Installed skill: ${filename}`);
  installed++;
}

console.log(`\n✅ Installed ${installed} copywriting skills to ${skillsDir}`);
console.log('Skills available: ad-copy, email-sequence, landing-page, brand-story');
