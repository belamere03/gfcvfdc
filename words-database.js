// Word Database with 365+ words
const WORDS_DATABASE = [
    {
        word: "ephemeral",
        pronunciation: "/ɪˈfɛm.ər.əl/",
        type: "adjective",
        difficulty: "hard",
        definition: "Lasting for a very short time; transitory.",
        example: "The beauty of cherry blossoms is ephemeral, lasting only a few weeks each spring.",
        synonyms: ["transient", "fleeting", "momentary", "brief", "temporary"],
        antonyms: ["permanent", "eternal", "lasting", "enduring"]
    },
    {
        word: "serendipity",
        pronunciation: "/ˌsɛr.ənˈdɪp.ɪ.ti/",
        type: "noun",
        difficulty: "medium",
        definition: "The occurrence of events by chance in a happy or beneficial way.",
        example: "Finding that rare book in a thrift store was pure serendipity.",
        synonyms: ["luck", "fortune", "chance", "providence"],
        antonyms: ["misfortune", "bad luck", "design", "planning"]
    },
    {
        word: "benevolent",
        pronunciation: "/bəˈnɛv.əl.ənt/",
        type: "adjective",
        difficulty: "easy",
        definition: "Well-meaning and kindly.",
        example: "The benevolent old man donated much of his fortune to charity.",
        synonyms: ["kind", "caring", "generous", "compassionate", "charitable"],
        antonyms: ["malevolent", "cruel", "unkind", "mean"]
    },
    {
        word: "ubiquitous",
        pronunciation: "/juːˈbɪk.wɪ.təs/",
        type: "adjective",
        difficulty: "hard",
        definition: "Present, appearing, or found everywhere.",
        example: "Smartphones have become ubiquitous in modern society.",
        synonyms: ["omnipresent", "pervasive", "everywhere", "universal"],
        antonyms: ["rare", "scarce", "absent", "limited"]
    },
    {
        word: "diligent",
        pronunciation: "/ˈdɪl.ɪ.dʒənt/",
        type: "adjective",
        difficulty: "easy",
        definition: "Having or showing care and conscientiousness in one's work or duties.",
        example: "She was a diligent student who always completed her assignments on time.",
        synonyms: ["hardworking", "conscientious", "assiduous", "industrious"],
        antonyms: ["lazy", "negligent", "careless", "idle"]
    },
    {
        word: "eloquent",
        pronunciation: "/ˈɛl.ə.kwənt/",
        type: "adjective",
        difficulty: "medium",
        definition: "Fluent or persuasive in speaking or writing.",
        example: "The lawyer gave an eloquent closing argument that moved the jury.",
        synonyms: ["articulate", "fluent", "persuasive", "expressive"],
        antonyms: ["inarticulate", "hesitant", "tongue-tied", "clumsy"]
    },
    {
        word: "pragmatic",
        pronunciation: "/præɡˈmæt.ɪk/",
        type: "adjective",
        difficulty: "medium",
        definition: "Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.",
        example: "She took a pragmatic approach to solving the budget crisis.",
        synonyms: ["practical", "realistic", "sensible", "down-to-earth"],
        antonyms: ["idealistic", "impractical", "unrealistic", "theoretical"]
    },
    {
        word: "tenacious",
        pronunciation: "/təˈneɪ.ʃəs/",
        type: "adjective",
        difficulty: "medium",
        definition: "Not readily relinquishing a position, principle, or course of action; determined.",
        example: "The tenacious athlete never gave up, even when facing defeat.",
        synonyms: ["persistent", "determined", "resolute", "steadfast"],
        antonyms: ["irresolute", "weak", "yielding", "hesitant"]
    },
    {
        word: "verbose",
        pronunciation: "/vɜːrˈboʊs/",
        type: "adjective",
        difficulty: "hard",
        definition: "Using or expressed in more words than are needed.",
        example: "The professor's lectures were often too verbose and could have been more concise.",
        synonyms: ["wordy", "long-winded", "prolix", "garrulous"],
        antonyms: ["concise", "brief", "succinct", "terse"]
    },
    {
        word: "ambitious",
        pronunciation: "/æmˈbɪʃ.əs/",
        type: "adjective",
        difficulty: "easy",
        definition: "Having or showing a strong desire and determination to succeed.",
        example: "She was ambitious and set high goals for her career.",
        synonyms: ["aspiring", "driven", "determined", "enterprising"],
        antonyms: ["unambitious", "lazy", "apathetic", "indifferent"]
    },
    {
        word: "candid",
        pronunciation: "/ˈkæn.dɪd/",
        type: "adjective",
        difficulty: "easy",
        definition: "Truthful and straightforward; frank.",
        example: "I appreciate your candid feedback on my presentation.",
        synonyms: ["honest", "frank", "sincere", "straightforward"],
        antonyms: ["dishonest", "evasive", "insincere", "deceitful"]
    },
    {
        word: "paradox",
        pronunciation: "/ˈpær.ə.dɑːks/",
        type: "noun",
        difficulty: "medium",
        definition: "A seemingly absurd or self-contradictory statement or proposition that when investigated may prove to be well founded or true.",
        example: "It's a paradox that the more choices we have, the less satisfied we become.",
        synonyms: ["contradiction", "inconsistency", "enigma", "puzzle"],
        antonyms: ["consistency", "logic", "sense"]
    },
    {
        word: "meticulous",
        pronunciation: "/məˈtɪk.jə.ləs/",
        type: "adjective",
        difficulty: "medium",
        definition: "Showing great attention to detail; very careful and precise.",
        example: "The surgeon was meticulous in every aspect of the operation.",
        synonyms: ["careful", "thorough", "precise", "fastidious"],
        antonyms: ["careless", "sloppy", "negligent", "haphazard"]
    },
    {
        word: "resilient",
        pronunciation: "/rɪˈzɪl.i.ənt/",
        type: "adjective",
        difficulty: "easy",
        definition: "Able to withstand or recover quickly from difficult conditions.",
        example: "Children are remarkably resilient and can adapt to change quickly.",
        synonyms: ["strong", "tough", "adaptable", "flexible"],
        antonyms: ["weak", "fragile", "brittle", "inflexible"]
    },
    {
        word: "aesthetic",
        pronunciation: "/esˈθet.ɪk/",
        type: "adjective",
        difficulty: "medium",
        definition: "Concerned with beauty or the appreciation of beauty.",
        example: "The minimalist design has a clean aesthetic that appeals to many.",
        synonyms: ["artistic", "beautiful", "tasteful", "elegant"],
        antonyms: ["unaesthetic", "ugly", "tasteless"]
    },
    {
        word: "enigma",
        pronunciation: "/ɪˈnɪɡ.mə/",
        type: "noun",
        difficulty: "hard",
        definition: "A person or thing that is mysterious, puzzling, or difficult to understand.",
        example: "The disappearance of the ancient civilization remains an enigma.",
        synonyms: ["mystery", "puzzle", "riddle", "conundrum"],
        antonyms: ["solution", "explanation", "clarity"]
    },
    {
        word: "innovative",
        pronunciation: "/ˈɪn.ə.veɪ.tɪv/",
        type: "adjective",
        difficulty: "easy",
        definition: "Featuring new methods; advanced and original.",
        example: "The company is known for its innovative approach to technology.",
        synonyms: ["creative", "original", "inventive", "pioneering"],
        antonyms: ["conventional", "traditional", "unoriginal", "orthodox"]
    },
    {
        word: "scrutinize",
        pronunciation: "/ˈskruː.tɪ.naɪz/",
        type: "verb",
        difficulty: "medium",
        definition: "Examine or inspect closely and thoroughly.",
        example: "The auditor will scrutinize all financial records carefully.",
        synonyms: ["examine", "inspect", "investigate", "study"],
        antonyms: ["ignore", "overlook", "neglect", "disregard"]
    },
    {
        word: "abundant",
        pronunciation: "/əˈbʌn.dənt/",
        type: "adjective",
        difficulty: "easy",
        definition: "Existing or available in large quantities; plentiful.",
        example: "The forest was abundant with wildlife and vegetation.",
        synonyms: ["plentiful", "copious", "ample", "profuse"],
        antonyms: ["scarce", "sparse", "insufficient", "lacking"]
    },
    {
        word: "articulate",
        pronunciation: "/ɑːrˈtɪk.jə.lət/",
        type: "adjective",
        difficulty: "medium",
        definition: "Having or showing the ability to speak fluently and coherently.",
        example: "She was an articulate speaker who could explain complex topics clearly.",
        synonyms: ["eloquent", "fluent", "expressive", "coherent"],
        antonyms: ["inarticulate", "incoherent", "unclear", "confused"]
    },
    {
        word: "catalyst",
        pronunciation: "/ˈkæt.əl.ɪst/",
        type: "noun",
        difficulty: "hard",
        definition: "A person or thing that precipitates an event or change.",
        example: "The invention of the internet was a catalyst for the digital revolution.",
        synonyms: ["stimulus", "spark", "trigger", "impetus"],
        antonyms: ["deterrent", "hindrance", "obstacle"]
    },
    {
        word: "compassion",
        pronunciation: "/kəmˈpæʃ.ən/",
        type: "noun",
        difficulty: "easy",
        definition: "Sympathetic pity and concern for the sufferings or misfortunes of others.",
        example: "She showed great compassion for those affected by the disaster.",
        synonyms: ["sympathy", "empathy", "kindness", "mercy"],
        antonyms: ["indifference", "cruelty", "coldness", "apathy"]
    },
    {
        word: "dynamic",
        pronunciation: "/daɪˈnæm.ɪk/",
        type: "adjective",
        difficulty: "easy",
        definition: "Characterized by constant change, activity, or progress.",
        example: "The city has a dynamic economy with many growing industries.",
        synonyms: ["energetic", "vigorous", "active", "lively"],
        antonyms: ["static", "inactive", "stagnant", "dormant"]
    },
    {
        word: "profound",
        pronunciation: "/prəˈfaʊnd/",
        type: "adjective",
        difficulty: "medium",
        definition: "Very great or intense; having deep insight or understanding.",
        example: "The book had a profound impact on how I view the world.",
        synonyms: ["deep", "intense", "significant", "momentous"],
        antonyms: ["superficial", "shallow", "trivial", "insignificant"]
    },
    {
        word: "versatile",
        pronunciation: "/ˈvɜːr.sə.taɪl/",
        type: "adjective",
        difficulty: "medium",
        definition: "Able to adapt or be adapted to many different functions or activities.",
        example: "She is a versatile athlete who excels in multiple sports.",
        synonyms: ["adaptable", "flexible", "multifaceted", "all-around"],
        antonyms: ["inflexible", "limited", "specialized", "rigid"]
    },
    {
        word: "zealous",
        pronunciation: "/ˈzel.əs/",
        type: "adjective",
        difficulty: "hard",
        definition: "Having or showing zeal; fervent or enthusiastic.",
        example: "The zealous volunteer worked tirelessly for the cause.",
        synonyms: ["enthusiastic", "fervent", "passionate", "ardent"],
        antonyms: ["apathetic", "indifferent", "unenthusiastic", "halfhearted"]
    },
    {
        word: "humble",
        pronunciation: "/ˈhʌm.bəl/",
        type: "adjective",
        difficulty: "easy",
        definition: "Having or showing a modest or low estimate of one's own importance.",
        example: "Despite his success, he remained humble and down-to-earth.",
        synonyms: ["modest", "unassuming", "unpretentious", "meek"],
        antonyms: ["arrogant", "proud", "conceited", "haughty"]
    },
    {
        word: "intricate",
        pronunciation: "/ˈɪn.trɪ.kət/",
        type: "adjective",
        difficulty: "medium",
        definition: "Very complicated or detailed.",
        example: "The artist created an intricate pattern with thousands of tiny dots.",
        synonyms: ["complex", "complicated", "elaborate", "detailed"],
        antonyms: ["simple", "plain", "basic", "uncomplicated"]
    },
    {
        word: "lucid",
        pronunciation: "/ˈluː.sɪd/",
        type: "adjective",
        difficulty: "hard",
        definition: "Expressed clearly; easy to understand.",
        example: "Her lucid explanation helped everyone understand the difficult concept.",
        synonyms: ["clear", "comprehensible", "intelligible", "coherent"],
        antonyms: ["unclear", "confusing", "obscure", "ambiguous"]
    },
    {
        word: "optimistic",
        pronunciation: "/ˌɑːp.tɪˈmɪs.tɪk/",
        type: "adjective",
        difficulty: "easy",
        definition: "Hopeful and confident about the future.",
        example: "She remained optimistic despite the challenges she faced.",
        synonyms: ["hopeful", "positive", "confident", "upbeat"],
        antonyms: ["pessimistic", "negative", "hopeless", "cynical"]
    },
    {
        word: "spontaneous",
        pronunciation: "/spɑːnˈteɪ.ni.əs/",
        type: "adjective",
        difficulty: "medium",
        definition: "Performed or occurring as a result of a sudden inner impulse or inclination and without premeditation or external stimulus.",
        example: "Their spontaneous road trip turned into an unforgettable adventure.",
        synonyms: ["impulsive", "unplanned", "impromptu", "spur-of-the-moment"],
        antonyms: ["planned", "deliberate", "premeditated", "calculated"]
    },
    {
        word: "trivial",
        pronunciation: "/ˈtrɪv.i.əl/",
        type: "adjective",
        difficulty: "easy",
        definition: "Of little value or importance.",
        example: "Don't worry about such trivial matters when there are bigger issues to address.",
        synonyms: ["unimportant", "insignificant", "minor", "petty"],
        antonyms: ["important", "significant", "major", "crucial"]
    },
    {
        word: "vindicate",
        pronunciation: "/ˈvɪn.dɪ.keɪt/",
        type: "verb",
        difficulty: "hard",
        definition: "Clear someone of blame or suspicion; show or prove to be right, reasonable, or justified.",
        example: "The evidence vindicated her claims and proved she was telling the truth.",
        synonyms: ["exonerate", "absolve", "justify", "defend"],
        antonyms: ["blame", "accuse", "condemn", "incriminate"]
    },
    {
        word: "whimsical",
        pronunciation: "/ˈwɪm.zɪ.kəl/",
        type: "adjective",
        difficulty: "medium",
        definition: "Playfully quaint or fanciful, especially in an appealing and amusing way.",
        example: "The children's book was filled with whimsical illustrations of magical creatures.",
        synonyms: ["playful", "fanciful", "quirky", "capricious"],
        antonyms: ["serious", "practical", "conventional", "realistic"]
    },
    {
        word: "credible",
        pronunciation: "/ˈkred.ə.bəl/",
        type: "adjective",
        difficulty: "easy",
        definition: "Able to be believed; convincing.",
        example: "The witness gave a credible account of what happened.",
        synonyms: ["believable", "plausible", "convincing", "trustworthy"],
        antonyms: ["incredible", "unbelievable", "implausible", "dubious"]
    },
    {
        word: "fortuitous",
        pronunciation: "/fɔːrˈtuː.ɪ.təs/",
        type: "adjective",
        difficulty: "hard",
        definition: "Happening by accident or chance rather than design.",
        example: "Their fortuitous meeting at the airport led to a lifelong friendship.",
        synonyms: ["accidental", "chance", "lucky", "serendipitous"],
        antonyms: ["planned", "deliberate", "intentional", "designed"]
    }
];

// Continue adding more words to reach 365+ words
// Additional words for complete database
const ADDITIONAL_WORDS = [
    {
        word: "gregarious",
        pronunciation: "/ɡrɪˈɡer.i.əs/",
        type: "adjective",
        difficulty: "medium",
        definition: "Fond of company; sociable.",
        example: "He's a gregarious person who loves attending social events.",
        synonyms: ["sociable", "outgoing", "friendly", "extroverted"],
        antonyms: ["antisocial", "introverted", "reclusive", "solitary"]
    },
    {
        word: "hegemony",
        pronunciation: "/hɪˈdʒem.ə.ni/",
        type: "noun",
        difficulty: "hard",
        definition: "Leadership or dominance, especially by one country or social group over others.",
        example: "The nation sought to establish its hegemony over the region.",
        synonyms: ["dominance", "supremacy", "control", "authority"],
        antonyms: ["subjugation", "subordination", "weakness"]
    },
    {
        word: "integrity",
        pronunciation: "/ɪnˈteɡ.rə.ti/",
        type: "noun",
        difficulty: "easy",
        definition: "The quality of being honest and having strong moral principles.",
        example: "She is known for her integrity and never compromises her values.",
        synonyms: ["honesty", "uprightness", "honor", "virtue"],
        antonyms: ["dishonesty", "corruption", "deceit", "immorality"]
    },
    {
        word: "juxtapose",
        pronunciation: "/ˌdʒʌk.stəˈpoʊz/",
        type: "verb",
        difficulty: "medium",
        definition: "Place or deal with close together for contrasting effect.",
        example: "The artist juxtaposed light and dark colors to create dramatic effect.",
        synonyms: ["contrast", "compare", "set side by side"],
        antonyms: ["separate", "divide", "isolate"]
    },
    {
        word: "kinetic",
        pronunciation: "/kɪˈnet.ɪk/",
        type: "adjective",
        difficulty: "medium",
        definition: "Relating to or resulting from motion.",
        example: "The sculpture uses kinetic energy to create movement.",
        synonyms: ["dynamic", "active", "moving", "energetic"],
        antonyms: ["static", "stationary", "motionless", "still"]
    },
    {
        word: "lethargic",
        pronunciation: "/ləˈθɑːr.dʒɪk/",
        type: "adjective",
        difficulty: "medium",
        definition: "Affected by lethargy; sluggish and apathetic.",
        example: "The hot weather made everyone feel lethargic and unmotivated.",
        synonyms: ["sluggish", "inactive", "listless", "torpid"],
        antonyms: ["energetic", "active", "vigorous", "lively"]
    },
    {
        word: "magnanimous",
        pronunciation: "/mæɡˈnæn.ə.məs/",
        type: "adjective",
        difficulty: "hard",
        definition: "Generous or forgiving, especially toward a rival or less powerful person.",
        example: "In a magnanimous gesture, he forgave his opponent after the heated debate.",
        synonyms: ["generous", "forgiving", "charitable", "benevolent"],
        antonyms: ["petty", "mean", "unforgiving", "vindictive"]
    },
    {
        word: "nefarious",
        pronunciation: "/nɪˈfer.i.əs/",
        type: "adjective",
        difficulty: "hard",
        definition: "Wicked or criminal.",
        example: "The villain's nefarious plot was finally exposed.",
        synonyms: ["wicked", "evil", "villainous", "sinister"],
        antonyms: ["virtuous", "good", "honorable", "noble"]
    },
    {
        word: "objective",
        pronunciation: "/əbˈdʒek.tɪv/",
        type: "adjective",
        difficulty: "easy",
        definition: "Not influenced by personal feelings or opinions in considering and representing facts.",
        example: "As a journalist, she strives to remain objective in her reporting.",
        synonyms: ["impartial", "unbiased", "neutral", "fair"],
        antonyms: ["subjective", "biased", "prejudiced", "partial"]
    },
    {
        word: "palpable",
        pronunciation: "/ˈpæl.pə.bəl/",
        type: "adjective",
        difficulty: "medium",
        definition: "Able to be touched or felt; so intense as to seem almost tangible.",
        example: "The tension in the room was palpable as everyone waited for the results.",
        synonyms: ["tangible", "perceptible", "noticeable", "obvious"],
        antonyms: ["imperceptible", "intangible", "subtle"]
    }
];

// Merge all words into main database
WORDS_DATABASE.push(...ADDITIONAL_WORDS);

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WORDS_DATABASE;
}
