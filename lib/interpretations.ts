
// Interpretation Engine for V16 Content
// Generates "Rich Content" (Quotes, 3-line summaries, Advice) strictly in English.

export interface InterpretationContent {
    theme: string;
    summary: string;
    quote: string;
    advice?: {
        bestMoves: string[];
        watchOuts: string[];
        leverage: string[];
    };
    monthly?: {
        overall: string;
        work: string;
        love: string;
    }
}

const QUOTES = [
    "Destiny is not a matter of chance; it is a matter of choice.",
    "The stars impel, they do not compel.",
    "Knowing others is intelligence; knowing yourself is true wisdom.",
    "Your path is illuminated by the stars, but walked by your feet.",
    "In the midst of chaos, there is also opportunity."
];

const THEMES = [
    "Growth & Expansion", "Stability & Foundation", "Change & turbulence", "Relationships & Harmony",
    "Inner Reflection", "Career Breakthrough", "Wealth Accumulation", "Health & Vitality"
];

// Helper: Select N items pseudo-randomly from array
function selectRandom<T>(arr: T[], count: number, seed: string | number): T[] {
    const s = String(seed);
    let num = s.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const result: T[] = [];
    const pool = [...arr];

    for (let i = 0; i < count; i++) {
        if (pool.length === 0) break;
        const idx = num % pool.length;
        result.push(pool[idx]);
        pool.splice(idx, 1);
        num = (num * 9301 + 49297) % 233280; // Pseudo RNG step
    }
    return result;
}

function getRandom<T>(arr: T[], seed: string | number): T {
    return selectRandom(arr, 1, seed)[0];
}

// V16: STAR SPECIFIC EXPLANATIONS (3 Variations per Star)
const STAR_EXPLANATIONS: Record<string, string[]> = {
    "Emperor": [
        "You possess an innate authority and a drive to lead. Like a monarch surveying their kingdom, you are naturally inclined to take charge and organize chaos into order. Others look to you for direction.",
        "Your presence commands respect, and you have a strong desire to protect and guide those around you. You take your responsibilities seriously, often shouldering burdens that others cannot carry.",
        "Independence is your hallmark. You are not one to follow the crowd; instead, you forge your own path with dignity and determination, prioritizing stability and long-term vision over short-term gains."
    ],
    "General": [
        "You are a strategist at heart, viewing life as a chessboard where every move matters. Your analytical mind allows you to break down complex problems and execute solutions with military precision.",
        "Discipline defines your character. You have the ability to suppress fleeting emotions in favor of achieving your goals, making you a formidable force in competitive or high-stakes environments.",
        "Resilience is your core strength. No matter the setback, you have the inner grit to rebuild and push forward. You respect competence and demand the same high standards from yourself."
    ],
    "Sun": [
        "You radiate energy and optimism, naturally drawing people into your orbit. Like the sun, you are generous and public-spirited, often finding fulfillment in helping others shine.",
        "Your nature is open and outspoken. You value transparency and dislike hidden agendas, preferring to deal with issues directly and in the light of day. Your warmth is your greatest asset.",
        "You are driven by a sense of duty to the greater good. Whether in family or career, you often take on the role of the provider, working tirelessly to ensure the well-being of your community."
    ],
    "Moon": [
        "Your intuition is your compass. You sense the undercurrents of situations that others miss, allowing you to navigate complex emotional landscapes with subtle grace.",
        "You have a nurturing spirit, often acting as the silent pillar of support for those around you. Your wealth comes not just from material gain, but from the deep connections you build.",
        "Inner reflection is your source of power. While you may appear gentle, you possess a quiet, accumulating strength like the tides, capable of shaping your destiny through patience and timing."
    ],
    "Scholar": [
        "Your mind is a razor-sharp tool. You value knowledge above all else and are constantly seeking to understand the 'why' behind the world. Curiosity drives your every action.",
        "You are a natural planner and advisor. People seek your counsel because you can see the logical progression of events. You prefer strategy and negotiation over brute force.",
        "Eloquence is your weapon. You have a gift for articulation, capable of persuading others through logic and well-structured arguments. You thrive in intellectual environments."
    ],
    "Sage": [
        "You carry an old soul's wisdom. There is a spiritual or philosophical depth to your character that allows you to remain detached and peaceful amidst the chaos of mundane life.",
        "You are often lucky in turning misfortune into wisdom. Your ability to accept life's impermanence gives you a unique resilience, allowing you to adapt to changes with a calm heart.",
        "Solitude does not frighten you; it recharges you. You are likely drawn to mysteries, metaphysics, or deep psychological study, seeking truth beyond the surface."
    ],
    "Minister": [
        "Loyalty is your defining trait. Once you commit to a person or a cause, you are steadfast and unwavering. You are the ultimate team player who ensures the group succeeds.",
        "You excel in support roles where reliability is key. You may not always seek the spotlight, but your contribution is the foundation upon which success is built.",
        "You have a nurturing, protective instinct. You prioritize harmony and cooperation, often acting as the glue that holds relationships and organizations together."
    ],
    "Warrior": [
        "You are a pioneer, always ready to charge into the unknown. Your energy is explosive and dynamic, driving you to break new ground and challenge the status quo.",
        "Risk-taking is in your blood. You are not afraid of conflict if it leads to progress. You thrive in fast-paced environments where decisive action is rewarded.",
        "You are fiercely independent and perhaps a bit rebellious. You despise stagnation and are constantly seeking the next challenge to test your mettle."
    ],
    "Lover": [
        "Charisma flows from you naturally. You are a social magnet, skilled at navigating interpersonal relationships and making others feel seen and appreciated.",
        "You are driven by desire and passion. Whether in romance, art, or career, you need to feel an emotional connection to what you do to be truly satisfied.",
        "Diplomacy is your forte. You know how to smooth over conflicts and charm your way through difficulties. You appreciate beauty, luxury, and the finer things in life."
    ],
    "Giant": [
        "Your reliability is unshakable. Like a mountain, you offer a sense of grounding and security to those around you. You are often the person others depend on in a crisis.",
        "You may have a skeptical or guarded nature, but this protects you. You carefully vet people and ideas before letting them in, ensuring that your inner circle is safe.",
        "Your words carry weight. You don't speak frivolously, so when you do, people listen. You have a talent for uncovering hidden truths and specialized knowledge."
    ],
    "Treasury": [
        "You have a natural affinity for resource management. Prudence and conservation are your strengths; you know how to build wealth steadily over time.",
        "You value order and tangible results. Abstract theories interest you less than practical applications. You are the architect of your own stability.",
        "You are gentle but principled. You dislike conflict and prefer to resolve issues through careful planning and sensible compromise rather than confrontation."
    ],
    "Mercy": [
        "Kindness is your default state. You genuinely care about the well-being of others and often find yourself resolving conflicts or healing wounds.",
        "You are blessed with a cooperative spirit. You believe in the power of unity and are often the peacemaker in your family or social circle.",
        "You have a tendency to worry, but this stems from your deep empathy. Your challenge is distinguishing between your own burdens and those of others."
    ],
    "Rules": [
        "Justice and fairness are your guiding stars. You have a strong internal code of ethics and expect the same integrity from others. You excel in structured environments.",
        "You are meticulous and detail-oriented. Nothing escapes your notice. This makes you an excellent administrator, auditor, or quality controller.",
        "You may appear rigid to some, but your structure provides safety. You are the one who ensures that standards are maintained and that everything runs as it should."
    ],
    "Talker": [
        "Your words are your greatest asset. You are persuasive, clever, and quick-witted. You can talk your way out of trouble and into opportunity.",
        "You have a flexible mind, capable of adapting to new information instantly. You thrive in dynamic environments where communication is central to success.",
        "You are a competitive debater at heart. You enjoy the interplay of ideas and are often the one to voice what everyone else is thinking but afraid to say."
    ],
    // Fallback for minor/empty
    "Empty": [
        "This domain is open and receptive. Without a primary star, you are highly adaptable here, often influenced by the environment or the people you encounter.",
        "Your approach in this area is flexible. You have the freedom to define your own path without the heavy influence of a specific archetypal energy.",
        "This area of your life is a blank canvas. It suggests that your destiny here is not fixed, but rather shaped entirely by your conscious choices and external circumstances."
    ]
};

// V16: ADVICE LIBRARY (30+ Items per category)
const ADVICE_LIBRARY = {
    bestMoves: [
        "Focus on long-term skill acquisition to build equity.",
        "Expand your professional network aggressively.",
        "Maintain a balanced lifestyle to sustain high performance.",
        "Seek out a mentor who challenges your assumptions.",
        "Diversify your income streams immediately.",
        "Prioritize clear communication over being right.",
        "Take calculated risks while you have momentum.",
        "Invest in technology that automates your routine.",
        "Cultivate a public personal brand.",
        "Focus on deep work blocks in the morning.",
        "Learn a new language or cultural skill.",
        "Volunteer for leadership roles in your community.",
        "Audit your time usage for maximum efficiency.",
        "Start a side project that fuels your passion.",
        "Reconnect with old allies for new opportunities.",
        "Document your achievements for future leverage.",
        "Practice public speaking to boost influence.",
        "Adopt a 'listen first, speak last' policy.",
        "Refresh your professional wardrobe or image.",
        "Set strict boundaries on your availability.",
        "Learn financial literacy basics deeply.",
        "Delegate low-impact tasks to free up mindshare.",
        "Collaborate with competitors when mutually beneficial.",
        "Focus on finishing projects, not just starting them.",
        "Take a sabbatical or retreat to reset vision.",
        "Read biographies of leaders in your field.",
        "Update your digital presence and portfolio.",
        "Negotiate for equity, not just salary.",
        "Practice gratitude to shift your mindset.",
        "Experiment with a new daily routine."
    ],
    watchOuts: [
        "Avoid impulsive financial decisions based on hype.",
        "Be careful of burnout in high-stress periods.",
        "Don't neglect family connections for career.",
        "Watch for hidden clauses in agreements.",
        "Avoid gossip; it will tarnish your reputation.",
        "Don't overpromise and underdeliver.",
        "Beware of sweet-talking individuals with no track record.",
        "Don't ignore minor health symptoms.",
        "Avoid emotional trading or gambling.",
        "Check your ego; it may be blocking wisdom.",
        "Don't burn bridges you may need to cross later.",
        "Avoid procrastination on administrative tasks.",
        "Don't let perfectionism paralyze your progress.",
        "Watch out for energy vampires in your circle.",
        "Don't take criticism personally; use it.",
        "Avoid getting entangled in office politics.",
        "Don't ignore the fine print.",
        "Avoid becoming too rigid in your thinking.",
        "Don't let past failures dictate future moves.",
        "Watch your spending on status symbols.",
        "Avoid isolating yourself during tough times.",
        "Don't trust verbal agreements; get it in writing.",
        "Avoid being the smartest person in the room.",
        "Don't neglect your sleep hygiene.",
        "Watch out for complacency when things go well.",
        "Don't let short-term pleasure destroy long-term goals.",
        "Avoid reacting in anger; take a pause.",
        "Don't overlook the potential of junior team members.",
        "Avoid stubbornness when data suggests change.",
        "Don't scatter your energy on too many fronts."
    ],
    leverage: [
        "Use your natural charisma to open doors.",
        "Leverage existing mentors for rapid growth.",
        "Capitalize on market trends before they mainstream.",
        "Use your specialized knowledge as a bargaining chip.",
        "Leverage your cross-disciplinary skills.",
        "Use your stable reputation to attract investors.",
        "Capitalize on your ability to work under pressure.",
        "Use your network to crowdsource solutions.",
        "Leverage your writing ability to influence.",
        "Use your unique background to stand out.",
        "Capitalize on periods of chaos to advance.",
        "Use technology to scale your personal impact.",
        "Leverage your team's loyalty to execute big visions.",
        "Use your emotional intelligence to negotiate.",
        "Capitalize on your financial reserves for bargains.",
        "Use your public speaking skills to lead.",
        "Leverage your past successes as social proof.",
        "Use your adaptability to survive changes.",
        "Capitalize on your niche expertise.",
        "Use your observational skills to spot gaps.",
        "Leverage automation to outpace competitors.",
        "Use your storytelling ability to sell ideas.",
        "Capitalize on your competitor's slowness.",
        "Use your physical vitality to outwork others.",
        "Leverage your artistic taste for premium positioning.",
        "Use your data analysis skills to find truth.",
        "Capitalize on your global perspective.",
        "Use your listening skills to gain trust.",
        "Leverage your problem-solving speed.",
        "Use your unconventional approach to innovate."
    ]
};

// V12 STRICT FORMAT DATA: 3 Adjectives per Main Star
const MAIN_STAR_ADJECTIVES: Record<string, [string, string, string]> = {
    "Emperor": ["authoritative", "commanding", "decisive"],
    "General": ["strategic", "disciplined", "resilient"],
    "Sun": ["radiant", "generous", "outspoken"],
    "Moon": ["intuitive", "nurturing", "reflective"],
    "Scholar": ["intelligent", "analytical", "eloquent"],
    "Sage": ["wise", "spiritual", "peaceful"],
    "Minister": ["loyal", "supportive", "trustworthy"],
    "Warrior": ["energetic", "brave", "pioneering"],
    "Lover": ["charismatic", "passionate", "sociable"],
    "Giant": ["influential", "grounded", "protective"],
    "Treasury": ["wealthy", "prudent", "conservative"],
    "Mercy": ["kind", "helpful", "empathetic"],
    "Rules": ["orderly", "just", "principled"],
    "Talker": ["persuasive", "articulate", "clever"]
};

// V12 STRICT FORMAT DATA: 1 Adjective per Secondary Star
const SECONDARY_STAR_ADJECTIVE: Record<string, string> = {
    "Pegasus": "mobile",
    "Birthday": "celebratory",
    "Intelligence": "clever",
    "Status": "respected",
    "Officer": "structured",
    "Artist": "creative",
    "LeftHelp": "supported",
    "RightHelp": "aided",
    "Fortune": "lucky",
    "Authority": "powerful",
    "Worries": "cautious",
    "Gloom": "deep",
    "Delay": "patient",
    "Robber": "bold"
};

const ADVICE_POOLS = {
    career: [
        "Launch new initiatives; momentum is on your side.",
        "Consolidate your resources and plan for Q4.",
        "Deep work is favored; avoid unnecessary meetings.",
        "Network aggressively; hidden opportunities await.",
        "Stay conservative; high risk deals may backfire.",
        "Showcase your leadership skills in team settings.",
        "Review contracts carefully before signing.",
        "Focus on skill acquisition and training.",
        "Expect a sudden shift in project scope.",
        "Diplomacy wins over force this month.",
        "Delegate tasks to free up your strategic mind.",
        "Seek mentorship from a senior industry figure."
    ],
    love: [
        "Open your heart to unexpected connections.",
        "Patience is key; misunderstanding is likely.",
        "Plan a getaway to rekindle intimacy.",
        "Focus on self-love and personal boundaries.",
        "A chance encounter could spark something new.",
        "Family obligations may take precedence.",
        "Clear communication resolves lingering doubts.",
        "Passions run high; avoid petty arguments.",
        "A quiet month for reflection on needs.",
        "Celebrate small wins with loved ones.",
        "Be vulnerable; share your true feelings.",
        "Forgive past grievances to move forward."
    ],
    general: [
        "The energy supports bold moves and risk-taking.",
        "A time for introspection and strategic planning.",
        "Turbulence is expected; keep a steady hand.",
        "Harmony prevails; enjoy the smooth sailing.",
        "Unpredictable shifts require adaptability.",
        "Foundations are being tested; stand firm.",
        "Creativity flows easily; capture your ideas.",
        "Rest and recovery should be your priority.",
        "Financial discipline yields long-term rewards.",
        "Your intuition is heightened; trust your gut.",
        "Socialize more; your community is your strength.",
        "Finish what you started before new beginnings."
    ]
};

// EXPORTS

// V16 Update: Use Star-Specific Explanation with Variation support
export function getMingExplanation(star: string): string {
    const safeStar = star || "Empty";
    const starKeys = Object.keys(STAR_EXPLANATIONS);
    // Find matching key (e.g. "Emperor" fits "emperor" or "purple emperor")
    const match = starKeys.find(k => safeStar.toLowerCase().includes(k.toLowerCase())) || "Empty";
    const variations = STAR_EXPLANATIONS[match] || STAR_EXPLANATIONS["Empty"];

    // Select variation based on star string length or other determiner
    // We want it consistent for the same user input (so hashing star is ok if star implies user)
    // But we want variety. Let's start with selectRandom using star as seed.
    return selectRandom(variations, 1, safeStar)[0];
}

export function getShenExplanation(star: string): string {
    const safeStar = star || "Empty";
    const starKeys = Object.keys(STAR_EXPLANATIONS);
    const match = starKeys.find(k => safeStar.toLowerCase().includes(k.toLowerCase())) || "Empty";
    const variations = STAR_EXPLANATIONS[match] || STAR_EXPLANATIONS["Empty"];
    // Offset seed for Shen so it differs if Ming=Shen and we used same variation logic?
    // Actually, seed 'star' is the same. Let's add 'Shen' string to seed.
    return selectRandom(variations, 1, safeStar + "Shen")[0];
}

export function getStarTraitSentence(star: string): string {
    const traits = MAIN_STAR_ADJECTIVES[star] || ["distinct", "steady", "purposeful"];
    return `${star} brings ${traits[0]}, ${traits[1]}, and ${traits[2]} to this domain.`;
}

export function getSecondaryKeywords(star: string): string[] {
    const adj = SECONDARY_STAR_ADJECTIVE[star] || "subtle";
    return [adj];
}

export function getPalaceInspectorContent(palaceName: string, stars: string[]): string {
    const starName = stars[0] || 'Minor Stars';
    const traits = MAIN_STAR_ADJECTIVES[starName] || ["distinct", "steady", "purposeful"];
    return `Your ${palaceName} is characterized by ${traits[0]}, ${traits[1]}, and ${traits[2]}, driven by the energy of ${starName}.`;
}

export function getDestinyInterpretation(palaceName: string, stars: string[]): InterpretationContent {
    const starName = stars[0] || "Empty";
    return {
        theme: `Destiny of ${palaceName}`,
        summary: `Your ${palaceName} indicates a strong potential for ${getRandom(THEMES, starName)}. The presence of ${starName} suggests a dynamic energy that shapes this aspect of your life. Embrace the unique qualities of this configuration to maximize your potential.`,
        quote: getRandom(QUOTES, palaceName + starName)
    };
}

export function getDaXianInterpretation(ageStart: number, palaceName: string, stars: string[]): InterpretationContent {
    const seed = ageStart + palaceName + (stars[0] || "");

    // V16: Select unique advice from massive pools
    const moves = selectRandom(ADVICE_LIBRARY.bestMoves, 3, seed + "moves");
    const watch = selectRandom(ADVICE_LIBRARY.watchOuts, 3, seed + "watch");
    const leverage = selectRandom(ADVICE_LIBRARY.leverage, 3, seed + "lev");

    return {
        theme: getRandom(THEMES, seed),
        summary: `During the decade of ${ageStart}-${ageStart + 9}, your focus shifts towards ${palaceName}. The energy of ${stars[0] || 'void'} dominates, suggesting a period of ${getRandom(THEMES, seed + 1).toLowerCase()}. This is a pivotal time to build foundations.`,
        quote: getRandom(QUOTES, seed),
        advice: {
            bestMoves: moves,
            watchOuts: watch,
            leverage: leverage
        }
    };
}

export function getLiuNianInterpretation(year: number, palaceName: string, stars: string[]): InterpretationContent {
    return {
        theme: `Year of ${palaceName} Focus`,
        summary: `In ${year}, the stars align to highlight your ${palaceName}. It is a year characterized by ${getRandom(THEMES, year).toLowerCase()}. Expect opportunities in areas related to ${stars[0] || 'hidden potentials'}.`,
        quote: getRandom(QUOTES, year)
    };
}

export function getMonthlyInterpretation(month: number, stars: string[]): InterpretationContent {
    const starStr = stars[0] || "Void";
    const seed1 = month + starStr.length;
    const seed2 = month * 2 + starStr.charCodeAt(0);
    const seed3 = month * 3;
    const states = ["Active", "Calm", "Volatile", "Steady", "Dynamic"];
    const state = states[starStr.charCodeAt(0) % states.length];
    const generalAdv = getRandom(ADVICE_POOLS.general, seed1);
    const workAdv = getRandom(ADVICE_POOLS.career, seed2);
    const loveAdv = getRandom(ADVICE_POOLS.love, seed3);

    return {
        theme: `${getRandom(THEMES, seed1)}`,
        summary: "N/A",
        quote: "N/A",
        monthly: {
            overall: `Overall: ${state}. ${generalAdv}`,
            work: `Career: ${workAdv} ${stars[0] ? `(${stars[0]} influence)` : ''}`,
            love: `Relationships: ${loveAdv}`
        }
    };
}
