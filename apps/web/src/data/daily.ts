/**
 * Purpose: Bibliochamp daily content — one entry per day of a 31-day
 * cycle, with short public-domain verse excerpts (KJV), a topic,
 * reflection, prayer prompt, and reading. Selection is deterministic
 * by calendar date. Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { DailyContent } from "../domain/types";

// ===== Constants =====
export const DAILY_ENTRIES: DailyContent[] = [
  {
    "dateKey": "day-01",
    "verseReference": "Matthew 11:28",
    "verseText": "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
    "topic": "Rest for the Weary",
    "topicSummary": "Jesus invites burdened people to exchange self-reliant striving for his gentle yoke and soul-deep rest.",
    "reflectionQuestion": "What burden are you carrying today that Jesus is inviting you to hand over?",
    "prayerPrompt": "Lord Jesus, I bring you my weariness; teach me your gentleness and give my soul rest.",
    "readingReference": "Matthew 11:25-30"
  },
  {
    "dateKey": "day-02",
    "verseReference": "John 1:14",
    "verseText": "And the Word was made flesh, and dwelt among us, full of grace and truth.",
    "topic": "God With Us",
    "topicSummary": "The eternal Word became truly human, revealing God's glory in grace and truth among ordinary people.",
    "reflectionQuestion": "Where do you need to remember that God has come near, not stayed distant?",
    "prayerPrompt": "Father, thank you for sending your Son in flesh; help me receive his grace and truth today.",
    "readingReference": "John 1:1-18"
  },
  {
    "dateKey": "day-03",
    "verseReference": "Romans 5:8",
    "verseText": "While we were yet sinners, Christ died for us.",
    "topic": "Loved Before We Changed",
    "topicSummary": "God proved his love at the cross before we improved, so assurance rests on his character, not our performance.",
    "reflectionQuestion": "How does being loved before you changed free you from shame or striving today?",
    "prayerPrompt": "God, thank you for loving me at my worst; let that love reshape how I treat others.",
    "readingReference": "Romans 5:1-11"
  },
  {
    "dateKey": "day-04",
    "verseReference": "Philippians 4:6-7",
    "verseText": "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",
    "topic": "Prayer Over Anxiety",
    "topicSummary": "Thankful prayer hands worries to God, and his peace guards heart and mind in Christ Jesus.",
    "reflectionQuestion": "What anxious thought can you turn into a thankful prayer right now?",
    "prayerPrompt": "Lord, I give you this worry with thanks for your past faithfulness; guard my heart with your peace.",
    "readingReference": "Philippians 4:4-9"
  },
  {
    "dateKey": "day-05",
    "verseReference": "Galatians 5:22-23",
    "verseText": "The fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance.",
    "topic": "Fruit, Not Striving",
    "topicSummary": "The Spirit grows Christlike character organically as we keep in step with him, rather than by self-effort.",
    "reflectionQuestion": "Which fruit of the Spirit do you most need to ask God to grow in you today?",
    "prayerPrompt": "Holy Spirit, grow your fruit in me; make me loving, patient, and self-controlled.",
    "readingReference": "Galatians 5:16-25"
  },
  {
    "dateKey": "day-06",
    "verseReference": "James 1:5",
    "verseText": "If any of you lack wisdom, let him ask of God, that giveth to all men liberally.",
    "topic": "Ask for Wisdom",
    "topicSummary": "God gives wisdom generously without reproach to those who ask in faith during trials.",
    "reflectionQuestion": "What decision today needs God's wisdom rather than your own impulse?",
    "prayerPrompt": "Generous Father, give me wisdom for this decision; I trust you not to shame me for asking.",
    "readingReference": "James 1:2-8"
  },
  {
    "dateKey": "day-07",
    "verseReference": "1 Peter 5:7",
    "verseText": "Casting all your care upon him; for he careth for you.",
    "topic": "He Cares for You",
    "topicSummary": "Peter links humility under God's hand with throwing anxiety onto a personally caring Father.",
    "reflectionQuestion": "What care will you deliberately cast on God instead of rehearsing it again?",
    "prayerPrompt": "Caring Father, I cast this anxiety on you; help me trust your timing and your love.",
    "readingReference": "1 Peter 5:6-11"
  },
  {
    "dateKey": "day-08",
    "verseReference": "Hebrews 12:2",
    "verseText": "Looking unto Jesus the author and finisher of our faith.",
    "topic": "Eyes on Jesus",
    "topicSummary": "Endurance grows by fixing our gaze on Jesus, who endured the cross for joy and now reigns.",
    "reflectionQuestion": "What distraction is pulling your eyes from Jesus in this season?",
    "prayerPrompt": "Jesus, founder and perfecter of faith, keep my eyes on you until I finish this race.",
    "readingReference": "Hebrews 12:1-3"
  },
  {
    "dateKey": "day-09",
    "verseReference": "Luke 15:20",
    "verseText": "When he was yet a great way off, his father saw him, and had compassion, and ran.",
    "topic": "The Running Father",
    "topicSummary": "The father runs to welcome the returning prodigal, picturing God's joyful grace for repentant sinners.",
    "reflectionQuestion": "Do you picture God running toward you or waiting with folded arms? What would change if you believed the parable?",
    "prayerPrompt": "Father, thank you for running to meet me; help me welcome others the same way.",
    "readingReference": "Luke 15:11-32"
  },
  {
    "dateKey": "day-10",
    "verseReference": "John 8:12",
    "verseText": "I am the light of the world: he that followeth me shall not walk in darkness.",
    "topic": "Light in Darkness",
    "topicSummary": "Jesus guides followers out of darkness into the light of life, exposing and healing as he leads.",
    "reflectionQuestion": "Where do you need Christ's light to show the next step today?",
    "prayerPrompt": "Lord Jesus, light of the world, shine on my path and my hidden places today.",
    "readingReference": "John 8:12-20"
  },
  {
    "dateKey": "day-11",
    "verseReference": "Romans 8:28",
    "verseText": "All things work together for good to them that love God.",
    "topic": "God Works in All Things",
    "topicSummary": "God weaves even suffering into Christlikeness for his called people, though not every event is itself good.",
    "reflectionQuestion": "What painful circumstance do you need to entrust to God's good purpose today?",
    "prayerPrompt": "Sovereign God, work even this for good; conform me to Christ through it.",
    "readingReference": "Romans 8:18-30"
  },
  {
    "dateKey": "day-12",
    "verseReference": "Ephesians 2:8",
    "verseText": "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God.",
    "topic": "Grace Is a Gift",
    "topicSummary": "Salvation is received by faith as God's gift, eliminating boasting and producing gratitude and good works.",
    "reflectionQuestion": "Where are you still trying to earn what God gives freely?",
    "prayerPrompt": "Father, I receive your gift again today; let gratitude, not boasting, mark my life.",
    "readingReference": "Ephesians 2:1-10"
  },
  {
    "dateKey": "day-13",
    "verseReference": "Colossians 3:23",
    "verseText": "Whatsoever ye do, do it heartily, as to the Lord, and not unto men.",
    "topic": "Work as Worship",
    "topicSummary": "Ordinary and unseen work becomes worship when done heartily for the Lord Christ.",
    "reflectionQuestion": "Which task today can you reframe as service offered directly to Jesus?",
    "prayerPrompt": "Lord Christ, I offer today's work to you; make me diligent and honest in unseen places.",
    "readingReference": "Colossians 3:22-4:1"
  },
  {
    "dateKey": "day-14",
    "verseReference": "Mark 10:45",
    "verseText": "The Son of man came not to be ministered unto, but to minister, and to give his life a ransom for many.",
    "topic": "Servant King",
    "topicSummary": "Jesus defines greatness by serving and giving his life, overturning worldly ideas of power.",
    "reflectionQuestion": "Who can you serve today without expecting recognition?",
    "prayerPrompt": "Servant King, make me great by your measure; show me whom to serve today.",
    "readingReference": "Mark 10:35-45"
  },
  {
    "dateKey": "day-15",
    "verseReference": "Acts 1:8",
    "verseText": "Ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me.",
    "topic": "Power to Witness",
    "topicSummary": "The Spirit empowers ordinary believers to testify to Jesus from their neighbourhood to the ends of the earth.",
    "reflectionQuestion": "Where is your Jerusalem, the first place God calls you to witness with love?",
    "prayerPrompt": "Holy Spirit, fill me with power and boldness to speak of Jesus with gentleness.",
    "readingReference": "Acts 1:1-11"
  },
  {
    "dateKey": "day-16",
    "verseReference": "1 Corinthians 13:4",
    "verseText": "Charity suffereth long, and is kind.",
    "topic": "Patient, Kind Love",
    "topicSummary": "Love's first marks are patience and kindness, governing gifts, speech, and relationships.",
    "reflectionQuestion": "With whom do you need patience and kindness instead of irritation today?",
    "prayerPrompt": "Lord, teach me patient, kind love; slow my reactions and soften my words.",
    "readingReference": "1 Corinthians 13:1-13"
  },
  {
    "dateKey": "day-17",
    "verseReference": "2 Corinthians 12:9",
    "verseText": "My grace is sufficient for thee: for my strength is made perfect in weakness.",
    "topic": "Sufficient Grace",
    "topicSummary": "God sustains Paul through an unremoved thorn, displaying power in acknowledged weakness.",
    "reflectionQuestion": "What weakness might become a stage for Christ's power if you stopped hiding it?",
    "prayerPrompt": "Lord, your grace is enough; rest your power on me in my weakness today.",
    "readingReference": "2 Corinthians 12:7-10"
  },
  {
    "dateKey": "day-18",
    "verseReference": "Matthew 6:33",
    "verseText": "Seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
    "topic": "First Things First",
    "topicSummary": "Jesus reorders anxiety by putting God's kingdom first and trusting the Father for daily needs.",
    "reflectionQuestion": "What is competing for first place in your heart and schedule today?",
    "prayerPrompt": "Father, I seek your kingdom first; provide what I need and quiet my worry.",
    "readingReference": "Matthew 6:25-34"
  },
  {
    "dateKey": "day-19",
    "verseReference": "John 15:5",
    "verseText": "I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit.",
    "topic": "Abide in the Vine",
    "topicSummary": "Fruitfulness flows from remaining in Christ, not from frantic independent effort.",
    "reflectionQuestion": "What would abiding look like in your actual schedule today?",
    "prayerPrompt": "Jesus, true vine, keep me abiding in you; prune what hinders fruitfulness.",
    "readingReference": "John 15:1-11"
  },
  {
    "dateKey": "day-20",
    "verseReference": "Romans 12:2",
    "verseText": "Be ye transformed by the renewing of your mind.",
    "topic": "Renewed Mind",
    "topicSummary": "God transforms believers by renewing their thinking, resisting conformity to the present age.",
    "reflectionQuestion": "What input is shaping your mind most, and is it renewing or conforming you?",
    "prayerPrompt": "Lord, renew my mind by your word; help me discern your good and perfect will.",
    "readingReference": "Romans 12:1-2"
  },
  {
    "dateKey": "day-21",
    "verseReference": "1 John 1:9",
    "verseText": "If we confess our sins, he is faithful and just to forgive us our sins.",
    "topic": "Confess and Be Cleansed",
    "topicSummary": "Honest confession meets God's faithful, just forgiveness and cleansing through Jesus' blood.",
    "reflectionQuestion": "What do you need to confess plainly to God today instead of excusing it?",
    "prayerPrompt": "Faithful God, I confess my sin; cleanse me and restore my joy in fellowship.",
    "readingReference": "1 John 1:5-10"
  },
  {
    "dateKey": "day-22",
    "verseReference": "Revelation 21:4",
    "verseText": "God shall wipe away all tears from their eyes; and there shall be no more death.",
    "topic": "No More Tears",
    "topicSummary": "God will dwell with his people in renewed creation, ending death, mourning, and pain forever.",
    "reflectionQuestion": "How does this promised future comfort your present grief?",
    "prayerPrompt": "God of hope, wipe my tears in your time; help me live today in light of that day.",
    "readingReference": "Revelation 21:1-7"
  },
  {
    "dateKey": "day-23",
    "verseReference": "Luke 10:27",
    "verseText": "Thou shalt love the Lord thy God with all thy heart, and thy neighbour as thyself.",
    "topic": "Love God, Love Neighbour",
    "topicSummary": "The whole law hangs on loving God wholly and neighbours practically, as the Good Samaritan shows.",
    "reflectionQuestion": "Who is your neighbour in need today, and what mercy can you show?",
    "prayerPrompt": "Lord, I love you with all I am; open my eyes to the neighbour in front of me.",
    "readingReference": "Luke 10:25-37"
  },
  {
    "dateKey": "day-24",
    "verseReference": "Philippians 2:3-4",
    "verseText": "In lowliness of mind let each esteem other better than themselves.",
    "topic": "Humility Like Christ",
    "topicSummary": "Christ's self-emptying shapes a community that looks to others' interests, not only its own.",
    "reflectionQuestion": "Whose interests can you put before your own in one concrete way today?",
    "prayerPrompt": "Jesus, who humbled yourself for me, make me humble and attentive to others.",
    "readingReference": "Philippians 2:1-11"
  },
  {
    "dateKey": "day-25",
    "verseReference": "James 4:8",
    "verseText": "Draw nigh to God, and he will draw nigh to you.",
    "topic": "Draw Near",
    "topicSummary": "Submission to God and resistance to the devil begin with drawing near to a God who draws near to us.",
    "reflectionQuestion": "What small step of drawing near will you take today: prayer, Scripture, confession, or worship?",
    "prayerPrompt": "God, I draw near to you; purify my heart and make me single-minded.",
    "readingReference": "James 4:7-10"
  },
  {
    "dateKey": "day-26",
    "verseReference": "Hebrews 11:1",
    "verseText": "Faith is the substance of things hoped for, the evidence of things not seen.",
    "topic": "Faith That Sees",
    "topicSummary": "Faith treats God's promised future as solid reality and acts on it before sight confirms it.",
    "reflectionQuestion": "What promise of God do you need to act on before you can see the outcome?",
    "prayerPrompt": "Lord, strengthen my faith to trust your unseen promises and obey today.",
    "readingReference": "Hebrews 11:1-12"
  },
  {
    "dateKey": "day-27",
    "verseReference": "Matthew 5:16",
    "verseText": "Let your light so shine before men, that they may see your good works, and glorify your Father.",
    "topic": "Shine for His Glory",
    "topicSummary": "Good works done openly point observers past us to the Father's glory.",
    "reflectionQuestion": "What quiet good work today could point someone to God rather than to you?",
    "prayerPrompt": "Father, let my life shine so others glorify you, not me.",
    "readingReference": "Matthew 5:13-16"
  },
  {
    "dateKey": "day-28",
    "verseReference": "John 14:27",
    "verseText": "Peace I leave with you, my peace I give unto you: not as the world giveth.",
    "topic": "Christ's Peace",
    "topicSummary": "Jesus gives a peace unlike the world's fragile calm, steadying troubled and fearful hearts.",
    "reflectionQuestion": "Where do you need Christ's peace to replace a troubled, fearful heart today?",
    "prayerPrompt": "Prince of Peace, give me your peace; I will not let my heart be troubled or afraid.",
    "readingReference": "John 14:25-31"
  },
  {
    "dateKey": "day-29",
    "verseReference": "Galatians 2:20",
    "verseText": "I am crucified with Christ: nevertheless I live; yet not I, but Christ liveth in me.",
    "topic": "Christ Lives in Me",
    "topicSummary": "Union with Christ replaces self-justification with a new life lived by faith in God's Son.",
    "reflectionQuestion": "What part of your old self-reliance needs to stay crucified today?",
    "prayerPrompt": "Lord Jesus, live in me today; I live by faith in you who loved me and gave yourself for me.",
    "readingReference": "Galatians 2:15-21"
  },
  {
    "dateKey": "day-30",
    "verseReference": "1 Thessalonians 5:16-18",
    "verseText": "Rejoice evermore. Pray without ceasing. In every thing give thanks.",
    "topic": "Joy, Prayer, Thanks",
    "topicSummary": "Rejoicing, constant prayer, and gratitude in all circumstances form a resilient rule of life.",
    "reflectionQuestion": "Which of these three habits will you practise deliberately today?",
    "prayerPrompt": "God, teach me to rejoice, pray, and give thanks in every circumstance.",
    "readingReference": "1 Thessalonians 5:12-24"
  },
  {
    "dateKey": "day-31",
    "verseReference": "2 Timothy 3:16",
    "verseText": "All scripture is given by inspiration of God, and is profitable for doctrine.",
    "topic": "God-Breathed Scripture",
    "topicSummary": "Scripture, breathed out by God, teaches, corrects, and equips believers for every good work.",
    "reflectionQuestion": "What is God teaching, correcting, or training in you through his word this week?",
    "prayerPrompt": "Lord, speak through your God-breathed word; equip me for every good work.",
    "readingReference": "2 Timothy 3:14-17"
  },
];

// ===== Core Logic =====
/**
 * Deterministically pick the daily entry for a calendar date.
 * Uses the UTC day-of-year so the same date always yields the same
 * entry, cycling through DAILY_ENTRIES across the year.
 */
export function dailyForDate(date: Date | string): DailyContent {
  // Accept an ISO date string (YYYY-MM-DD) as well as a Date.
  const parsed = typeof date === "string" ? new Date(`${date}T00:00:00Z`) : date;
  // Normalise to UTC midnight so time-of-day never changes the pick.
  const startOfYearUtc = Date.UTC(parsed.getUTCFullYear(), 0, 0);
  const dateUtc = Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate());
  const millisecondsPerDay = 86_400_000;
  const dayOfYear = Math.floor((dateUtc - startOfYearUtc) / millisecondsPerDay);
  const index = (dayOfYear - 1) % DAILY_ENTRIES.length;
  return DAILY_ENTRIES[index];
}

// ===== Exports =====
export default DAILY_ENTRIES;
