// 1. SECRET ACCESS CODE FOR RATE CARD (Share this with clients who request it)
const RATE_ACCESS_CODE = "ETI2026";

// 2. SERVICE PRICING (NGN & USD) — Edit your numbers anytime
const RATE_CARD = [
  { name: "CV Tailoring & ATS Optimization", NGN: "₦25,000+", USD: "$25+" },
  { name: "Words / Chats to Formatted PDF", NGN: "₦15,000+", USD: "$15+" },
  { name: "Blog Posts & Editorial Articles", NGN: "₦20,000+", USD: "$20+" },
  { name: "Brand Stories & Web Copy", NGN: "₦75,000+", USD: "$75+" },
  { name: "Speeches & Film Scripts", NGN: "₦50,000+", USD: "$50+" },
  { name: "Book Ghostwriting (Per Project)", NGN: "₦350,000+", USD: "$350+" }
];

// 3. CV BEFORE vs AFTER SAMPLE
const CV_SAMPLES = {
  before: `
    <p style="color:#f87171;font-weight:600;margin-bottom:6px;">BEFORE: Messy Draft / Raw Text</p>
    <p>"ETIN AKAN OBOP... Aple Estate Uyo... worked at factory 2025-2026 did quality control and inventory... NYSC Enugu president CDS did cultural events... taught biology S1-S3... front end dev HTML CSS JS..."</p>
    <p style="margin-top:6px;"><em>❌ No ATS keywords, broken formatting, weak impact metrics.</em></p>
  `,
  after: `
    <p style="color:#d4af37;font-weight:700;margin-bottom:6px;">AFTER: Executive ATS-Ready PDF</p>
    <p><strong>PROFESSIONAL SUMMARY:</strong> Results-oriented specialist bridging technical execution, operations & creative media.</p>
    <p style="margin-top:4px;"><strong>• ENGINEERED</strong> workflows reducing packaging defects by 15% and stock discrepancies by 20%.<br>
    <strong>• SPEARHEADED</strong> 6 cultural campaigns reaching 2,000+ people & securing ₦400k+ in sponsorships.</p>
    <p style="margin-top:6px;"><em>✔ Clean hierarchy, action verbs, quantifiable results, PDF-ready.</em></p>
  `
};

// 4. THE LAST SON OF AIYETORO (CHAPTERS 1 & 2 CLIFFHANGER)
const STORY_CHAPTERS = [
  {
    title: "Chapter One: The River Remembers",
    paragraphs: [
      "Ademola was seven years old when he first understood that his father was a man the river knew by name.",
      "Babatunde was a wealthy trader in Aiyetoro, a West African river town. He owned three canoes and a warehouse, and his name was spoken with respect from the river mouth to the inland markets. But in the compound, he was often silent, staring at the river, rubbing a small clay pot that sat behind a curtain of beads.",
      "The pot was never spoken of openly. Ademola's sister, Bisi, told him it was \"the house of the one who protects us.\" Their mother, Abike, fed it every fifth day with palm oil, whispering words Ademola could not hear.",
      "When Ademola was nine, his father left on a trading journey upriver. Two weeks passed, then three. On the twenty-third day, a messenger came with news: the canoe had been found empty, drifting near a bend in the river. A dead snake lay coiled on the floor.",
      "They found Babatunde's body tangled in the roots of a silk-cotton tree. His face was peaceful, but there was a small puncture on his ankle—two holes close together, like the bite of a snake.",
      "The priest of the serpent shrine came and performed rites. He told the family that Babatunde's account had been settled on the road. But that night, Ademola overheard him speaking to Abike in low tones:",
      "\"The debt is not paid. He broke the covenant. The spirit does not forget.\""
    ]
  },
  {
    title: "Chapter Two: The Road That Swallowed Him",
    paragraphs: [
      "The morning Babatunde left, the sky was the color of old bone.",
      "Ademola watched his father prepare the Oluwa Dara, the largest canoe in the fleet. The cargo was rich: cloth, salt, metal pots, and hidden beneath the floorboards, a pouch of gold dust. Babatunde checked the ropes, tested the weight, and spoke to the head paddler in low tones.",
      "Before leaving, he placed his hand on Ademola's shoulder. \"Take care of your mother. And watch your sister. You are the man of the house now.\"",
      "Ademola nodded, though he was only a boy. He watched the canoe slide into the mist until only his father's white robe was visible, then nothing.",
      "The first week passed slowly. The second week was harder. Abike grew quiet, and the first of the creditors came—a thin man named Folarin who demanded payment for cloth sold on credit. Abike paid what she could, but it was not enough.",
      "On the twenty-third day, the messenger came running. The canoe had been found. Empty. No goods. No men.",
      "They found Babatunde's body two days later, tangled in the roots of an ancient silk-cotton tree at a bend the villagers called Ibi Omi—the River's Mouth. There was no wound, only the snake bite on his ankle. The paddlers were never found.",
      "The village whispered of curses and broken covenants. The priest came and performed rites, but his words to Abike were dark:",
      "\"The spirit took him on the road. The debt remains.\"",
      "That night, Ademola crept through the shadows and heard the priest say:",
      "\"The boy is young. He can be taught. The spirit will accept him as keeper, if he is willing.\"",
      "\"And if he is not?\"",
      "There was a long pause. \"Then the spirit will take him, as it took his father. The debt must be paid in blood, one way or another.\""
    ]
  }
];

// 5. BLOG POSTS
const BLOG_POSTS = [
  {
    tag: "CAREER CRAFT",
    title: "Why Your CV Gets Ignored (And How Metrics Fix It)",
    summary: "Recruiters scan in 6 seconds. Turning duties into measurable wins changes everything."
  },
  {
    tag: "DOCUMENT DESIGN",
    title: "From Voice Notes & Chats to Boardroom PDFs",
    summary: "Great ideas often start in WhatsApp threads. Structuring them into clean PDFs makes people take you seriously."
  },
  {
    tag: "STORYTELLING",
    title: "Building Bridges Across Code, Camera & Prose",
    summary: "Whether writing React components, filming a documentary, or drafting fiction—clarity is king."
  }
];