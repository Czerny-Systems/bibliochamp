/**
 * Purpose: Bibliochamp starter fallback content — a small, fully-explained
 * question set and daily entries used only while the full question bank or
 * daily file is still being authored, so the arena is always playable.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { DailyContent, Explanation, Question } from "../domain/types"; // Domain contract.
import { hashSeed } from "../engine/matchEngine"; // Deterministic daily pick.

// ===== Constants =====
function explain(who: string, what: string, when: string, where: string, why: string,
  how: string, spiritualTruth: string, pointsToJesus: string, cultureToday: string): Explanation {
  return { who, what, when, where, why, how, spiritualTruth, pointsToJesus, cultureToday };
}
/** Starter questions, replaced automatically once the full bank lands. */
export const FALLBACK_QUESTIONS: Question[] = [
  { id: "fallback-noah-ark", book: "Genesis", testament: "old", reference: "Genesis 6:14", category: "Patriarchs", difficulty: "foundation",
    prompt: "What did God instruct Noah to build to survive the flood?",
    choices: ["A tower", "An ark", "A city wall", "A tabernacle"], correctIndex: 1,
    verse: "Make thee an ark of gopher wood. (Genesis 6:14)",
    explanation: explain("Noah, a righteous man in a corrupt generation.", "God commanded a great vessel to preserve Noah's family and the animals.", "Before the flood, in the days of Noah.", "In the ancient world, far from any sea.", "Judgment was coming, and God provided a way of salvation.", "By faith Noah built exactly as God specified.", "God judges evil yet mercifully provides rescue.", "The ark pictures salvation through Christ, the one door to safety.", "Obedience that looks foolish to the crowd is still wisdom.") },
  { id: "fallback-moses-sea", book: "Exodus", testament: "old", reference: "Exodus 14:21", category: "Exodus", difficulty: "foundation",
    prompt: "Through which sea did Moses lead Israel on dry ground?",
    choices: ["Dead Sea", "Sea of Galilee", "Red Sea", "Mediterranean Sea"], correctIndex: 2,
    verse: "The LORD caused the sea to go back by a strong east wind all that night. (Exodus 14:21)",
    explanation: explain("Moses and the nation of Israel, pursued by Pharaoh.", "The waters parted and Israel crossed on dry ground.", "At the Exodus from Egypt.", "At the Red Sea, between Egypt and the wilderness.", "God was delivering His people and judging Egypt's army.", "Moses stretched out his hand and God drove the sea back.", "God makes a way where there is no way.", "The crossing foreshadows baptism and deliverance in Christ.", "Dead ends are where God's power is most clearly seen.") },
  { id: "fallback-david-goliath", book: "1 Samuel", testament: "old", reference: "1 Samuel 17:49", category: "Kings", difficulty: "foundation",
    prompt: "With what did David strike down Goliath?",
    choices: ["A sword", "A spear", "A sling and a stone", "A bow and arrow"], correctIndex: 2,
    verse: "David put his hand in his bag, and took thence a stone, and slang it. (1 Samuel 17:49)",
    explanation: explain("David, the young shepherd, against Goliath of Gath.", "One stone from a sling felled the giant champion.", "During Saul's reign, before David was king.", "In the valley of Elah.", "Goliath defied the armies of the living God.", "David came in the name of the LORD, not in Saul's armour.", "The battle is the LORD's.", "David the shepherd-king points to Jesus, Son of David.", "God uses the overlooked and the small instruments we already carry.") },
  { id: "fallback-psalm-23", book: "Psalms", testament: "old", reference: "Psalm 23:1", category: "Worship", difficulty: "foundation",
    prompt: "Complete the line: \"The LORD is my ____; I shall not want.\"",
    choices: ["Rock", "Shepherd", "Shield", "Song"], correctIndex: 1,
    verse: "The LORD is my shepherd; I shall not want. (Psalm 23:1)",
    explanation: explain("David, writing from a shepherd's heart.", "God personally tends, leads, and provides for His people.", "In David's lifetime, around 1000 BC.", "From green pastures to the valley of the shadow of death.", "To teach trust in God's care in every season.", "Through the picture of a shepherd who knows his sheep.", "Contentment rests in who God is, not in circumstances.", "Jesus declared, \"I am the good shepherd.\"", "Anxiety culture needs a Shepherd, not more striving.") },
  { id: "fallback-jonah", book: "Jonah", testament: "old", reference: "Jonah 1:17", category: "Prophets", difficulty: "disciple",
    prompt: "How long was Jonah in the belly of the great fish?",
    choices: ["One day", "Three days and three nights", "Seven days", "Forty days"], correctIndex: 1,
    verse: "Jonah was in the belly of the fish three days and three nights. (Jonah 1:17)",
    explanation: explain("Jonah, the prophet who fled from God's call to Nineveh.", "A great fish swallowed him and later cast him onto dry land.", "In the eighth century BC.", "On the Mediterranean, fleeing toward Tarshish.", "God pursued His runaway prophet and still sent mercy to Nineveh.", "God prepared the fish; Jonah prayed from inside it.", "You cannot outrun God's call or His compassion.", "Jesus called His burial and resurrection the sign of Jonah.", "God's mercy reaches enemies we would rather write off.") },
  { id: "fallback-jesus-birthplace", book: "Micah", testament: "old", reference: "Micah 5:2", category: "Prophecy", difficulty: "disciple",
    prompt: "Which town did Micah name as the birthplace of the coming ruler?",
    choices: ["Nazareth", "Jerusalem", "Bethlehem", "Hebron"], correctIndex: 2,
    verse: "But thou, Bethlehem Ephratah... out of thee shall he come forth unto me that is to be ruler in Israel. (Micah 5:2)",
    explanation: explain("Micah prophesied; centuries later Jesus was born in Bethlehem.", "A small town would produce Israel's eternal ruler.", "Prophesied around 700 BC, fulfilled at Jesus' birth.", "Bethlehem, David's town, south of Jerusalem.", "God keeps precise promises across centuries.", "A census moved Mary and Joseph to exactly the named town.", "God's word is specific and trustworthy.", "The prophecy is fulfilled in Jesus, born in Bethlehem.", "God still works through small places and ordinary paperwork.") },
  { id: "fallback-sermon-mount", book: "Matthew", testament: "new", reference: "Matthew 5:3", category: "Teachings of Jesus", difficulty: "disciple",
    prompt: "In the Beatitudes, who does Jesus say the kingdom of heaven belongs to?",
    choices: ["The mighty", "The poor in spirit", "The wealthy", "The proud"], correctIndex: 1,
    verse: "Blessed are the poor in spirit: for theirs is the kingdom of heaven. (Matthew 5:3)",
    explanation: explain("Jesus teaching His disciples and the crowds.", "The Sermon on the Mount opens with upside-down blessings.", "Early in Jesus' Galilean ministry.", "On a mountainside in Galilee.", "To describe the character of kingdom citizens.", "By blessing humility, mourning, meekness, and mercy.", "The kingdom belongs to those who know their need.", "Jesus Himself embodies every Beatitude.", "Status culture is reversed in the kingdom of God.") },
  { id: "fallback-pentecost", book: "Acts", testament: "new", reference: "Acts 2:4", category: "Early Church", difficulty: "disciple",
    prompt: "At Pentecost, what appeared and sat upon each of the disciples?",
    choices: ["Doves", "Cloven tongues like as of fire", "Stars", "Olive branches"], correctIndex: 1,
    verse: "There appeared unto them cloven tongues like as of fire, and it sat upon each of them. (Acts 2:4)",
    explanation: explain("The 120 disciples gathered in Jerusalem.", "The Holy Spirit fell and they spoke in other tongues.", "Fifty days after Passover, weeks after the resurrection.", "In an upper room in Jerusalem, before a festival crowd.", "Jesus had promised power to be His witnesses.", "A rushing wind, fire-like tongues, and languages understood by all.", "God empowers ordinary people for witness.", "The Spirit glorifies Jesus and sends the church to the nations.", "The church still runs on the Spirit's power, not marketing.") },
  { id: "fallback-love-chapter", book: "1 Corinthians", testament: "new", reference: "1 Corinthians 13:13", category: "Letters", difficulty: "scholar",
    prompt: "According to Paul, which of these is the greatest?",
    choices: ["Faith", "Hope", "Charity (love)", "Prophecy"], correctIndex: 2,
    verse: "And now abideth faith, hope, charity, these three; but the greatest of these is charity. (1 Corinthians 13:13)",
    explanation: explain("Paul writing to a gifted but divided Corinthian church.", "Love outranks every spiritual gift.", "Around AD 55, during Paul's Ephesian ministry.", "From Ephesus to Corinth.", "Gifts without love profit nothing.", "Paul defines love patiently, then ranks it above faith and hope.", "Love never fails.", "Jesus is the perfect picture of this love.", "Platforms reward gifts; heaven rewards love.") },
  { id: "fallback-revelation-lamb", book: "Revelation", testament: "new", reference: "Revelation 5:6", category: "Revelation", difficulty: "scholar",
    prompt: "In Revelation 5, who is worthy to open the sealed book?",
    choices: ["An elder", "A mighty angel", "The Lamb that had been slain", "John himself"], correctIndex: 2,
    verse: "I beheld... a Lamb as it had been slain. (Revelation 5:6)",
    explanation: explain("John, exiled on Patmos, sees heaven's throne room.", "Only the slain Lamb can open the scroll of God's purposes.", "Near the end of the first century AD.", "In the heavenly throne room.", "History's meaning rests on redemption, not raw power.", "The Lamb takes the book and heaven erupts in worship.", "Victory comes through sacrifice.", "The Lamb is Jesus, crucified and risen.", "Our hope is a Person, not a trend line.") },
];
/** Starter daily entries, replaced automatically once daily content lands. */
export const FALLBACK_DAILY: DailyContent[] = [
  { dateKey: "fallback-1", verseReference: "Psalm 118:24", verseText: "This is the day which the LORD hath made; we will rejoice and be glad in it.", topic: "Rejoicing Today", topicSummary: "Joy is a decision anchored in who made the day, not in what the day contains.", reflectionQuestion: "What is one gift in today you have not yet thanked God for?", prayerPrompt: "Thank God for this specific day and ask for eyes to see His hand in it.", readingReference: "Psalm 118" },
  { dateKey: "fallback-2", verseReference: "Joshua 1:9", verseText: "Be strong and of a good courage... for the LORD thy God is with thee whithersoever thou goest.", topic: "Courage", topicSummary: "Courage in Scripture is never self-confidence; it is confidence in God's presence.", reflectionQuestion: "Where do you need courage this week, and what promise stands under it?", prayerPrompt: "Ask God for courage rooted in His presence, not in outcomes.", readingReference: "Joshua 1" },
  { dateKey: "fallback-3", verseReference: "Proverbs 3:5", verseText: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.", topic: "Trust", topicSummary: "Trust means transferring the weight of the outcome onto God's wisdom.", reflectionQuestion: "What are you leaning on that is not God?", prayerPrompt: "Surrender one specific decision to God's direction.", readingReference: "Proverbs 3" },
  { dateKey: "fallback-4", verseReference: "Isaiah 40:31", verseText: "They that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles.", topic: "Renewed Strength", topicSummary: "Waiting on God is active hope, and He exchanges our weakness for His strength.", reflectionQuestion: "Where are you running on empty instead of waiting?", prayerPrompt: "Ask God to renew your strength for the long obedience.", readingReference: "Isaiah 40" },
  { dateKey: "fallback-5", verseReference: "Matthew 11:28", verseText: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.", topic: "Rest", topicSummary: "Jesus invites the weary, not the impressive, and gives rest as a gift.", reflectionQuestion: "What burden are you carrying that Jesus never asked you to carry?", prayerPrompt: "Bring your heaviest load to Jesus and receive His rest.", readingReference: "Matthew 11" },
  { dateKey: "fallback-6", verseReference: "Romans 8:28", verseText: "All things work together for good to them that love God.", topic: "God Works It Together", topicSummary: "God weaves even painful threads into a good He is authoring.", reflectionQuestion: "Which thread looks only painful right now?", prayerPrompt: "Thank God that He is working even where you cannot see it.", readingReference: "Romans 8" },
  { dateKey: "fallback-7", verseReference: "Lamentations 3:22-23", verseText: "It is of the LORD'S mercies that we are not consumed... great is thy faithfulness.", topic: "Great Is Thy Faithfulness", topicSummary: "Mercy is new every morning, even in the middle of lament.", reflectionQuestion: "What mercy met you this morning before you did anything to earn it?", prayerPrompt: "Praise God for faithfulness that does not depend on your mood.", readingReference: "Lamentations 3" },
];
/** Deterministic fallback daily entry for a date key. */
export function fallbackDailyForDate(dateKey: string): DailyContent {
  const entry = FALLBACK_DAILY[hashSeed(`bibliochamp-daily-content:${dateKey}`) % FALLBACK_DAILY.length];
  return { ...entry, dateKey };
}

// ===== Exports =====
// FALLBACK_QUESTIONS, FALLBACK_DAILY, fallbackDailyForDate exported inline.
