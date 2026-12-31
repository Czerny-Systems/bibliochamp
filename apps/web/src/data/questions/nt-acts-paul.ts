/**
 * Purpose: Bibliochamp New Testament question bank — Acts and Romans to Philemon.
 * Real, accurate questions with full nine-field explanations and short
 * public-domain verse excerpts (KJV). Built by Czerny Systems
 * (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { Question } from "../../domain/types";

// ===== Constants =====
export const NT_ACTS_PAUL_QUESTIONS: Question[] = [
  // ----- Acts -----
  {
    "id": "nt-acts-01",
    "book": "Acts",
    "testament": "new",
    "reference": "Acts 1:8",
    "category": "Promise of the Spirit",
    "difficulty": "foundation",
    "prompt": "Jesus promised the apostles power when the Holy Spirit came, so they would be his witnesses where?",
    "choices": [
      "Only in the temple courts",
      "Only among their families",
      "In Jerusalem, Judea, Samaria, and to the ends of the earth",
      "In Rome alone"
    ],
    "correctIndex": 2,
    "verse": "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me.",
    "explanation": {
      "who": "The risen Jesus and his apostles, shortly before his ascension.",
      "what": "Jesus redirects their question about restoring Israel's kingdom toward Spirit-empowered witness to all nations.",
      "when": "During the forty days after the resurrection, just before the ascension.",
      "where": "On the Mount of Olives near Jerusalem.",
      "why": "To give the church its mission map, which the book of Acts then follows step by step.",
      "how": "The Spirit's power, not political force, would carry the gospel outward in widening circles.",
      "spiritualTruth": "Mission flows from the Spirit's presence, not human strategy alone.",
      "pointsToJesus": "Witnesses testify to Jesus, crucified and risen, as Lord of all.",
      "cultureToday": "Local-to-global witness still describes healthy churches: neighbourhood first, world always."
    }
  },
  {
    "id": "nt-acts-02",
    "book": "Acts",
    "testament": "new",
    "reference": "Acts 2:1-41",
    "category": "Pentecost",
    "difficulty": "disciple",
    "prompt": "On the day of Pentecost, what happened when the Holy Spirit fell on the disciples?",
    "choices": [
      "They spoke in other languages as the Spirit gave utterance",
      "They fell asleep in the temple",
      "They immediately left Jerusalem",
      "They built an altar"
    ],
    "correctIndex": 0,
    "verse": "And they were all filled with the Holy Ghost, and began to speak with other tongues, as the Spirit gave them utterance.",
    "explanation": {
      "who": "The apostles and about 120 believers, plus devout Jews from many nations in Jerusalem for the feast.",
      "what": "Wind, fire-like tongues, and speech in many languages draw a crowd; Peter preaches Christ and about three thousand are baptised.",
      "when": "At Pentecost, fifty days after Passover, weeks after the resurrection.",
      "where": "In a house in Jerusalem, then publicly before the gathered crowds.",
      "why": "To fulfil Joel's prophecy and launch the church's witness across language barriers.",
      "how": "The Spirit reverses Babel's confusion by making the mighty works of God understood by each hearer.",
      "spiritualTruth": "God's Spirit empowers ordinary believers for bold, intelligible witness.",
      "pointsToJesus": "Peter's sermon centres on Jesus' death, resurrection, and exaltation as Lord and Christ.",
      "cultureToday": "Multilingual, multicultural church is not a modern invention; it is Pentecost's pattern."
    }
  },
  {
    "id": "nt-acts-03",
    "book": "Acts",
    "testament": "new",
    "reference": "Acts 9:1-19",
    "category": "Conversion of Saul",
    "difficulty": "disciple",
    "prompt": "On the road to Damascus, what did the risen Jesus ask Saul, who was persecuting Christians?",
    "choices": [
      "Saul, why do you travel alone?",
      "Saul, where are your letters?",
      "Saul, whom do you seek in the temple?",
      "Saul, Saul, why do you persecute me?"
    ],
    "correctIndex": 3,
    "verse": "Saul, Saul, why persecutest thou me?",
    "explanation": {
      "who": "Saul of Tarsus, armed with letters to arrest believers, and the risen Lord Jesus.",
      "what": "A light from heaven blinds Saul; Jesus identifies himself with his persecuted people and sends Saul into the city to await Ananias.",
      "when": "A few years after the resurrection, during intense persecution of the early church.",
      "where": "On the road approaching Damascus in Syria.",
      "why": "To convert the church's fiercest enemy into its apostle to the Gentiles.",
      "how": "Jesus confronts Saul personally, then uses a fearful disciple, Ananias, to welcome and baptise him.",
      "spiritualTruth": "Jesus counts harm to his people as harm to himself, and grace can reach any opponent.",
      "pointsToJesus": "The persecutor meets the living Jesus and becomes Paul, witness to the nations.",
      "cultureToday": "No one is beyond grace, including people hostile to faith today."
    }
  },
  {
    "id": "nt-acts-04",
    "book": "Acts",
    "testament": "new",
    "reference": "Acts 10:34-48",
    "category": "Gentiles Receive the Gospel",
    "difficulty": "scholar",
    "prompt": "In Cornelius's house, what convinced Peter that God shows no partiality and Gentiles should be baptised?",
    "choices": [
      "Cornelius offered a large donation",
      "The Holy Spirit fell on the Gentile hearers just as on Jewish believers",
      "An angel appeared to Peter again",
      "The Jerusalem council sent permission"
    ],
    "correctIndex": 1,
    "verse": "Of a truth I perceive that God is no respecter of persons.",
    "explanation": {
      "who": "Peter, a Jewish apostle, and Cornelius, a Roman centurion and God-fearer, with his household.",
      "what": "After a vision of clean and unclean animals, Peter preaches Jesus to Gentiles and the Spirit falls on them mid-sermon.",
      "when": "About a decade after Pentecost, as the gospel crosses ethnic boundaries.",
      "where": "In Cornelius's home in Caesarea, the Roman administrative capital.",
      "why": "To break the barrier between Jew and Gentile in God's one people.",
      "how": "God prepared both men through visions, then confirmed acceptance by giving the Spirit without distinction.",
      "spiritualTruth": "God's welcome is not based on ethnicity or background but on faith in Christ.",
      "pointsToJesus": "Jesus is Lord of all, Peter declares, and judge of living and dead.",
      "cultureToday": "Churches still need Peter's lesson when new peoples arrive at the door."
    }
  },
  {
    "id": "nt-acts-05",
    "book": "Acts",
    "testament": "new",
    "reference": "Acts 17:22-31",
    "category": "Paul in Athens",
    "difficulty": "champion",
    "prompt": "Speaking to Athenian philosophers, Paul said God made every nation and appointed a day of judgment by a man he raised from the dead. At which landmark did he speak?",
    "choices": [
      "The Colosseum",
      "The Areopagus",
      "The temple in Jerusalem",
      "Mars Hill prison"
    ],
    "correctIndex": 1,
    "verse": "For in him we live, and move, and have our being.",
    "explanation": {
      "who": "Paul, Epicurean and Stoic philosophers, and Athenians who loved new ideas.",
      "what": "Paul begins with their altar to an unknown god, proclaims the Creator who needs nothing, and calls all to repentance.",
      "when": "During Paul's second missionary journey, around AD 50.",
      "where": "In Athens, Greece, before the Areopagus council.",
      "why": "To engage a pagan intellectual culture with creation, providence, and resurrection.",
      "how": "Paul quotes their own poets, affirms true insights, and confronts idolatry with the risen judge.",
      "spiritualTruth": "The gospel speaks to every culture's questions while refusing to be absorbed by them.",
      "pointsToJesus": "Jesus is the appointed judge, proven by his resurrection from the dead.",
      "cultureToday": "Faithful public witness today still learns the culture's language without surrendering the message."
    }
  },
  // ----- Romans -----
  {
    "id": "nt-romans-01",
    "book": "Romans",
    "testament": "new",
    "reference": "Romans 1:16",
    "category": "The Gospel",
    "difficulty": "foundation",
    "prompt": "Paul says he is not ashamed of the gospel, because it is what?",
    "choices": [
      "A philosophy for the educated only",
      "A political program for Rome",
      "Good advice for moral people",
      "The power of God for salvation to everyone who believes"
    ],
    "correctIndex": 3,
    "verse": "For I am not ashamed of the gospel of Christ: for it is the power of God unto salvation to every one that believeth.",
    "explanation": {
      "who": "Paul writing to believers in Rome, Jew and Gentile together.",
      "what": "Paul states his theme: God's righteousness is revealed in the gospel, received by faith from first to last.",
      "when": "Written around AD 57 from Corinth, before Paul's planned visit to Rome.",
      "where": "Addressed to the church in Rome, capital of the empire.",
      "why": "To set out the gospel's power and universality before explaining sin and grace in depth.",
      "how": "The message of Christ crucified and risen actually saves, Jew first and also Greek.",
      "spiritualTruth": "The gospel is power, not merely information; it transforms those who believe.",
      "pointsToJesus": "Salvation is found in Christ alone, announced to all peoples without shame.",
      "cultureToday": "Confidence without arrogance remains the posture for sharing faith in a sceptical capital."
    }
  },
  {
    "id": "nt-romans-02",
    "book": "Romans",
    "testament": "new",
    "reference": "Romans 3:23-24",
    "category": "Sin and Grace",
    "difficulty": "disciple",
    "prompt": "Romans 3 says all have sinned and fall short of God's glory, and are justified how?",
    "choices": [
      "Freely by his grace through the redemption in Christ Jesus",
      "By keeping the law perfectly",
      "By religious rituals alone",
      "By their own good intentions"
    ],
    "correctIndex": 0,
    "verse": "For all have sinned, and come short of the glory of God.",
    "explanation": {
      "who": "Paul addressing Jews and Gentiles alike, silencing every claim to self-righteousness.",
      "what": "After proving universal sin, Paul announces justification as a free gift through Christ's redemption.",
      "when": "In the argument of Romans chapters 1-3, written around AD 57.",
      "where": "To the Roman church, a mixed congregation tempted by ethnic pride.",
      "why": "To level all humanity in sin so grace alone receives the glory.",
      "how": "God justifies through faith in Jesus' blood, demonstrating his righteousness and mercy together.",
      "spiritualTruth": "No one is too good to need grace or too bad to receive it.",
      "pointsToJesus": "Jesus' redemption is the ground of our righteous standing before God.",
      "cultureToday": "A level playing field of sin and grace undercuts both pride and despair today."
    }
  },
  {
    "id": "nt-romans-03",
    "book": "Romans",
    "testament": "new",
    "reference": "Romans 5:8",
    "category": "God's Love",
    "difficulty": "disciple",
    "prompt": "How does Romans 5:8 say God shows his love for us?",
    "choices": [
      "After we became righteous, Christ died for us",
      "By removing every hardship",
      "While we were still sinners, Christ died for us",
      "By sending wealth to believers"
    ],
    "correctIndex": 2,
    "verse": "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
    "explanation": {
      "who": "Paul explaining justification's results: peace, hope, and God's love poured out by the Spirit.",
      "what": "God's love is proven not by our improvement but by Christ's death for the ungodly at the right time.",
      "when": "In Romans' unfolding argument, after justification by faith in chapter 4.",
      "where": "Written to Rome from Corinth during Paul's third missionary journey.",
      "why": "To assure believers that the God who loved enemies will surely keep reconciled friends.",
      "how": "The cross happened before we changed, so assurance rests on God's character, not our performance.",
      "spiritualTruth": "Love that waits for worthiness is not God's love; his love creates worthiness.",
      "pointsToJesus": "Jesus died for sinners, the supreme demonstration of divine love.",
      "cultureToday": "People who feel unlovable need a love proven before they performed."
    }
  },
  {
    "id": "nt-romans-04",
    "book": "Romans",
    "testament": "new",
    "reference": "Romans 8:28",
    "category": "Hope in Suffering",
    "difficulty": "scholar",
    "prompt": "Romans 8:28 promises that God works all things together for good for whom?",
    "choices": [
      "Those who never suffer",
      "Those with the strongest faith only",
      "Those who love God and are called according to his purpose",
      "Those who understand every event"
    ],
    "correctIndex": 2,
    "verse": "And we know that all things work together for good to them that love God.",
    "explanation": {
      "who": "Paul comforting suffering believers who groan with creation awaiting redemption.",
      "what": "Amid weakness and unanswered groaning, the Spirit intercedes and God purposes good and final glory for his people.",
      "when": "In Romans chapter 8, the climax of life in the Spirit.",
      "where": "To a Roman church facing pressure in the empire's capital.",
      "why": "To anchor hope not in circumstances but in God's unbreakable purpose and love.",
      "how": "God weaves even suffering into conformity to Christ, though not every event is itself good.",
      "spiritualTruth": "Providence means pain is never meaningless for those in Christ.",
      "pointsToJesus": "The good God works is Christlikeness, secured by Jesus' death and resurrection.",
      "cultureToday": "This verse must be spoken with tears, not as a slogan that denies grief."
    }
  },
  {
    "id": "nt-romans-05",
    "book": "Romans",
    "testament": "new",
    "reference": "Romans 12:1-2",
    "category": "Transformed Living",
    "difficulty": "champion",
    "prompt": "Paul urges believers to present their bodies as a living sacrifice and to be transformed by what?",
    "choices": [
      "The renewal of their minds",
      "Conforming to this world",
      "Escaping the body entirely",
      "Following public opinion"
    ],
    "correctIndex": 0,
    "verse": "And be not conformed to this world: but be ye transformed by the renewing of your mind.",
    "explanation": {
      "who": "Paul turning from doctrine to daily practice for the Roman believers.",
      "what": "Worship becomes whole-life offering; renewed minds discern God's good, acceptable, and perfect will.",
      "when": "At the pivot of Romans, chapter 12, after eleven chapters of gospel exposition.",
      "where": "Addressed to a church living amid Rome's powerful cultural pressures.",
      "why": "To show grace produces transformed people, not merely forgiven ones.",
      "how": "Mercy received becomes bodies offered, minds renewed, and community gifts exercised in love.",
      "spiritualTruth": "Transformation starts with thinking shaped by God's truth rather than the age's patterns.",
      "pointsToJesus": "Because of Christ's mercies, our whole lives become worship to God.",
      "cultureToday": "Media and markets disciple minds daily; renewal is a deliberate counter-practice."
    }
  },
  // ----- 1 Corinthians -----
  {
    "id": "nt-1-corinthians-01",
    "book": "1 Corinthians",
    "testament": "new",
    "reference": "1 Corinthians 1:18",
    "category": "The Cross",
    "difficulty": "foundation",
    "prompt": "Paul says the message of the cross is foolishness to those perishing, but to those being saved it is what?",
    "choices": [
      "A useful myth",
      "A sign of weakness only",
      "Greek wisdom",
      "The power of God"
    ],
    "correctIndex": 3,
    "verse": "For the preaching of the cross is to them that perish foolishness; but unto us which are saved it is the power of God.",
    "explanation": {
      "who": "Paul writing to a divided Corinthian church impressed by status and rhetoric.",
      "what": "Paul refuses to let factions or eloquence eclipse Christ crucified, God's wisdom and power.",
      "when": "Written around AD 55 from Ephesus during Paul's third journey.",
      "where": "To Corinth, a wealthy, immoral port city in Greece.",
      "why": "To recentre a proud church on the scandalous cross rather than human prestige.",
      "how": "God saves through a crucified Messiah, overturning expectations of power and wisdom.",
      "spiritualTruth": "God's strength often looks like weakness to a culture obsessed with image.",
      "pointsToJesus": "The cross is the centre of Christian faith, not an embarrassing prelude.",
      "cultureToday": "Churches tempted by branding still need the offence and power of the cross."
    }
  },
  {
    "id": "nt-1-corinthians-02",
    "book": "1 Corinthians",
    "testament": "new",
    "reference": "1 Corinthians 10:13",
    "category": "Temptation",
    "difficulty": "disciple",
    "prompt": "What promise does Paul give about temptation in 1 Corinthians 10:13?",
    "choices": [
      "Temptation will never come to believers",
      "God will not let you be tempted beyond your ability and will provide a way of escape",
      "You must escape by willpower alone",
      "Temptation proves God has left you"
    ],
    "correctIndex": 1,
    "verse": "God is faithful, who will not suffer you to be tempted above that ye are able.",
    "explanation": {
      "who": "Paul warning Corinthians who flirted with idolatry at pagan feasts.",
      "what": "Israel's wilderness failures warn the church; God's faithfulness provides endurance and escape.",
      "when": "In a section on idolatry and Christian freedom, chapters 8-10.",
      "where": "To believers in Corinth surrounded by temple banquets and immorality.",
      "why": "To kill both presumption and despair in the face of temptation.",
      "how": "God limits temptation and opens a way out, which believers must actually take by fleeing idolatry.",
      "spiritualTruth": "No temptation is unique or irresistible with God's faithful help.",
      "pointsToJesus": "Jesus, tempted in every way yet without sin, sympathises and helps his people.",
      "cultureToday": "Practical escape routes, accountability, and fleeing remain wiser than testing our limits."
    }
  },
  {
    "id": "nt-1-corinthians-03",
    "book": "1 Corinthians",
    "testament": "new",
    "reference": "1 Corinthians 13:4-7",
    "category": "Love",
    "difficulty": "disciple",
    "prompt": "Which description of love appears in 1 Corinthians 13?",
    "choices": [
      "Love insists on its own way",
      "Love is patient and kind; it does not envy or boast",
      "Love rejoices in wrongdoing",
      "Love keeps a record of wrongs forever"
    ],
    "correctIndex": 1,
    "verse": "Charity suffereth long, and is kind; charity envieth not.",
    "explanation": {
      "who": "Paul correcting a church proud of spiritual gifts but divided and loveless.",
      "what": "Between chapters on gifts, Paul shows love as the more excellent way without which gifts are nothing.",
      "when": "Written to Corinth around AD 55, amid disputes over worship and gifts.",
      "where": "In a congregation where tongues and knowledge had become status symbols.",
      "why": "To define the character that must govern every gift and every relationship.",
      "how": "Love acts patiently and kindly, refuses envy, pride, and rudeness, and endures all things.",
      "spiritualTruth": "Gifts impress people; love builds them. God measures ministry by love.",
      "pointsToJesus": "Jesus perfectly embodies this love, and his Spirit produces it in us.",
      "cultureToday": "Weddings quote this chapter, but its first target was a fractious church meeting."
    }
  },
  {
    "id": "nt-1-corinthians-04",
    "book": "1 Corinthians",
    "testament": "new",
    "reference": "1 Corinthians 15:3-4",
    "category": "Resurrection",
    "difficulty": "scholar",
    "prompt": "Paul summarises the gospel he delivered: Christ died for our sins, was buried, and was raised when?",
    "choices": [
      "After forty days in the tomb",
      "Only in the disciples' hearts",
      "At the ascension",
      "On the third day, according to the Scriptures"
    ],
    "correctIndex": 3,
    "verse": "And that he was buried, and that he rose again the third day according to the scriptures.",
    "explanation": {
      "who": "Paul reminding Corinthians, some of whom denied resurrection of the dead.",
      "what": "Paul passes on the received tradition, lists eyewitnesses including over five hundred, and argues resurrection is essential.",
      "when": "In the climactic chapter 15 of the letter, around AD 55.",
      "where": "To Corinth, where Greek ideas about the body made resurrection seem absurd.",
      "why": "To show that without Christ's resurrection, faith is futile and believers remain in sins.",
      "how": "Scripture, eyewitnesses, and Paul's own encounter ground the claim in history.",
      "spiritualTruth": "Christian hope is bodily and historical, not wishful thinking about the soul.",
      "pointsToJesus": "Jesus' resurrection is firstfruits guaranteeing believers' future resurrection.",
      "cultureToday": "A culture that treats the body as disposable hears that God redeems bodies too."
    }
  },
  {
    "id": "nt-1-corinthians-05",
    "book": "1 Corinthians",
    "testament": "new",
    "reference": "1 Corinthians 11:23-26",
    "category": "Lord's Supper",
    "difficulty": "champion",
    "prompt": "At the Lord's Supper, what do believers proclaim each time they eat the bread and drink the cup?",
    "choices": [
      "The Lord's death until he comes",
      "Their own worthiness",
      "The end of all suffering now",
      "Unity with every religion"
    ],
    "correctIndex": 0,
    "verse": "For as often as ye eat this bread, and drink this cup, ye do shew the Lord's death till he come.",
    "explanation": {
      "who": "Paul correcting abuses where the rich humiliated the poor at the shared meal.",
      "what": "Paul rehearses Jesus' words on the night he was betrayed and warns against eating in an unworthy, divisive manner.",
      "when": "In chapter 11, addressing worship disorders in Corinth.",
      "where": "At the church's table in a city of sharp social divisions.",
      "why": "To restore the Supper as remembrance, proclamation, self-examination, and unity.",
      "how": "Bread and cup preach Christ's death and anticipate his return, so the table cannot be a place of contempt.",
      "spiritualTruth": "Remembering Jesus rightly reshapes how we treat one another.",
      "pointsToJesus": "Jesus gave his body and blood in the new covenant; the meal centres on him.",
      "cultureToday": "Shared tables across class and race remain a powerful gospel sign."
    }
  },
  // ----- 2 Corinthians -----
  {
    "id": "nt-2-corinthians-01",
    "book": "2 Corinthians",
    "testament": "new",
    "reference": "2 Corinthians 1:3-4",
    "category": "Comfort in Affliction",
    "difficulty": "foundation",
    "prompt": "Paul blesses God as Father of mercies and God of all comfort, who comforts us so that we can do what?",
    "choices": [
      "Avoid affliction altogether",
      "Prove our strength to critics",
      "Comfort others in their affliction with the comfort we received",
      "Forget our suffering"
    ],
    "correctIndex": 2,
    "verse": "Who comforteth us in all our tribulation, that we may be able to comfort them which are in any trouble.",
    "explanation": {
      "who": "Paul, who had suffered severely in Asia, writing to a church that had caused him grief.",
      "what": "Paul reframes suffering as a channel: comfort received from God becomes comfort passed to others.",
      "when": "Written around AD 56 from Macedonia, after a painful visit and a severe letter.",
      "where": "To Corinth, where Paul's apostleship was being questioned.",
      "why": "To defend a ministry marked by weakness and to teach the purpose of consolation.",
      "how": "God comforts through Christ's sufferings abounding, equipping sufferers as comforters.",
      "spiritualTruth": "Our wounds, healed by God, become instruments of ministry to others.",
      "pointsToJesus": "Jesus' sufferings overflow into comfort for his people.",
      "cultureToday": "Peer support and honest testimony in church echo this pattern today."
    }
  },
  {
    "id": "nt-2-corinthians-02",
    "book": "2 Corinthians",
    "testament": "new",
    "reference": "2 Corinthians 5:17",
    "category": "New Creation",
    "difficulty": "disciple",
    "prompt": "What does Paul say happens to anyone who is in Christ?",
    "choices": [
      "He becomes sinless instantly in behaviour",
      "He no longer needs the church",
      "He is a new creation; the old has passed away and the new has come",
      "He escapes all consequences"
    ],
    "correctIndex": 2,
    "verse": "Therefore if any man be in Christ, he is a new creature: old things are passed away.",
    "explanation": {
      "who": "Paul explaining reconciliation and the ministry of ambassadors for Christ.",
      "what": "God reconciled the world to himself in Christ and entrusts believers with the message of reconciliation.",
      "when": "In chapter 5, amid Paul's defence of his ministry of the new covenant.",
      "where": "To Corinthians tempted to judge by outward appearance and success.",
      "why": "To declare identity change: union with Christ means a genuinely new existence.",
      "how": "God made Christ, who knew no sin, to be sin for us so we become God's righteousness in him.",
      "spiritualTruth": "Conversion is not self-improvement; it is new creation.",
      "pointsToJesus": "Jesus' death and resurrection create the new humanity he heads.",
      "cultureToday": "People trapped by old labels need to hear identity can be made new."
    }
  },
  {
    "id": "nt-2-corinthians-03",
    "book": "2 Corinthians",
    "testament": "new",
    "reference": "2 Corinthians 12:7-9",
    "category": "Thorn in the Flesh",
    "difficulty": "disciple",
    "prompt": "When Paul pleaded three times for his thorn in the flesh to be removed, what answer did the Lord give?",
    "choices": [
      "My grace is sufficient for you, for my power is made perfect in weakness",
      "Your faith is too small",
      "Wait until you reach Rome",
      "The thorn proves you are rejected"
    ],
    "correctIndex": 0,
    "verse": "My grace is sufficient for thee: for my strength is made perfect in weakness.",
    "explanation": {
      "who": "Paul, given surpassing revelations, kept humble by a painful affliction he calls a messenger of Satan.",
      "what": "Paul boasts in weaknesses so Christ's power rests on him, turning unanswered prayer into deeper dependence.",
      "when": "Near the letter's end, defending his apostleship against impressive rivals.",
      "where": "To a church dazzled by boasting and spectacular credentials.",
      "why": "To redefine strength: God's power displays itself through acknowledged weakness.",
      "how": "Grace sustains rather than removes, and Paul learns contentment with insults, hardships, and persecutions.",
      "spiritualTruth": "Unremoved suffering does not mean absent grace; it can become grace's stage.",
      "pointsToJesus": "Christ's power, not Paul's polish, is the treasure in jars of clay.",
      "cultureToday": "Chronic illness and limitation today meet the same sufficient grace."
    }
  },
  {
    "id": "nt-2-corinthians-04",
    "book": "2 Corinthians",
    "testament": "new",
    "reference": "2 Corinthians 4:7",
    "category": "Jars of Clay",
    "difficulty": "scholar",
    "prompt": "Paul says we have this treasure in jars of clay to show that the surpassing power belongs to whom?",
    "choices": [
      "The apostles' eloquence",
      "The Corinthian church",
      "Human resilience",
      "God, not to us"
    ],
    "correctIndex": 3,
    "verse": "But we have this treasure in earthen vessels, that the excellency of the power may be of God, and not of us.",
    "explanation": {
      "who": "Paul describing apostolic ministry under pressure, perplexity, persecution, and being struck down.",
      "what": "Fragile messengers carry the glorious gospel so no one mistakes the vessel for the treasure.",
      "when": "In chapter 4, contrasting outward decay with inward renewal.",
      "where": "To believers who might equate suffering with failure.",
      "why": "To explain why God uses weak people and why affliction does not cancel ministry.",
      "how": "The life of Jesus is manifested in mortal bodies precisely through hardship borne for others.",
      "spiritualTruth": "God deliberately uses fragile people so his power gets the credit.",
      "pointsToJesus": "The treasure is the knowledge of God's glory in the face of Jesus Christ.",
      "cultureToday": "Burnout culture hears that limits are not disqualifications for service."
    }
  },
  {
    "id": "nt-2-corinthians-05",
    "book": "2 Corinthians",
    "testament": "new",
    "reference": "2 Corinthians 8:9",
    "category": "Generosity",
    "difficulty": "champion",
    "prompt": "Paul motivates giving by pointing to Jesus, who though he was rich became poor for our sake, so that by his poverty we might become what?",
    "choices": [
      "Famous",
      "Rich",
      "Exempt from giving",
      "Independent of others"
    ],
    "correctIndex": 1,
    "verse": "For ye know the grace of our Lord Jesus Christ, that, though he was rich, yet for your sakes he became poor.",
    "explanation": {
      "who": "Paul organising a collection for impoverished believers in Jerusalem.",
      "what": "Macedonian churches gave generously in poverty; Paul urges Corinth to complete its promised gift cheerfully.",
      "when": "In chapters 8-9, a major fundraising appeal within the letter.",
      "where": "Across Gentile churches in Macedonia and Achaia for Judean believers.",
      "why": "To ground generosity in the gospel rather than guilt or compulsion.",
      "how": "Christ's self-emptying creates grateful givers; God loves a cheerful giver and supplies seed for sowing.",
      "spiritualTruth": "Generosity is grace responding to grace, measured by willingness, not amount alone.",
      "pointsToJesus": "Jesus' incarnation and cross are the ultimate act of giving.",
      "cultureToday": "Relief giving across churches and nations still enacts this gospel logic."
    }
  },
  // ----- Galatians -----
  {
    "id": "nt-galatians-01",
    "book": "Galatians",
    "testament": "new",
    "reference": "Galatians 2:20",
    "category": "Crucified with Christ",
    "difficulty": "foundation",
    "prompt": "Paul says he has been crucified with Christ and it is no longer he who lives, but who lives in him?",
    "choices": [
      "The law",
      "Christ",
      "His former self",
      "The Galatian churches"
    ],
    "correctIndex": 1,
    "verse": "I am crucified with Christ: nevertheless I live; yet not I, but Christ liveth in me.",
    "explanation": {
      "who": "Paul recounting his confrontation with Peter at Antioch over table fellowship with Gentiles.",
      "what": "Paul declares justification by faith in Christ, not works of law, and a new life lived by faith in God's Son.",
      "when": "Written around AD 48-55 to churches Paul founded in Galatia.",
      "where": "To Galatian believers pressured by teachers demanding circumcision and law-keeping.",
      "why": "To defend the gospel of grace against adding requirements to Christ.",
      "how": "Union with Christ in his death and life replaces self-justification with faith.",
      "spiritualTruth": "Christian identity is received in Christ, not achieved by performance.",
      "pointsToJesus": "Jesus loved Paul and gave himself for him; that love now indwells him.",
      "cultureToday": "Performance-driven culture makes this verse a daily act of surrender."
    }
  },
  {
    "id": "nt-galatians-02",
    "book": "Galatians",
    "testament": "new",
    "reference": "Galatians 3:28",
    "category": "One in Christ",
    "difficulty": "disciple",
    "prompt": "Galatians 3:28 says in Christ Jesus there is neither Jew nor Greek, slave nor free, nor what other pair?",
    "choices": [
      "Rich nor poor only",
      "Old nor young only",
      "Priest nor Levite",
      "Male nor female"
    ],
    "correctIndex": 3,
    "verse": "There is neither Jew nor Greek, there is neither bond nor free, there is neither male nor female: for ye are all one in Christ Jesus.",
    "explanation": {
      "who": "Paul arguing that Abraham's promise comes by faith to all who belong to Christ.",
      "what": "Baptised believers have put on Christ and are Abraham's offspring, heirs according to promise.",
      "when": "In chapter 3, the theological heart of the letter.",
      "where": "To mixed Galatian congregations divided by ethnic and status claims.",
      "why": "To demolish every hierarchy of worth before God based on birth or status.",
      "how": "Faith in Christ, not law or lineage, determines belonging in God's family.",
      "spiritualTruth": "Equal worth and access to God belong to every believer in Christ.",
      "pointsToJesus": "Jesus unites people whom the world ranks and separates.",
      "cultureToday": "Churches still work out this equality in leadership, welcome, and honour."
    }
  },
  {
    "id": "nt-galatians-03",
    "book": "Galatians",
    "testament": "new",
    "reference": "Galatians 5:22-23",
    "category": "Fruit of the Spirit",
    "difficulty": "disciple",
    "prompt": "Which list does Paul call the fruit of the Spirit?",
    "choices": [
      "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control",
      "Wealth, health, fame, and influence",
      "Tongues, prophecy, and miracles only",
      "Law, sacrifice, and circumcision"
    ],
    "correctIndex": 0,
    "verse": "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith.",
    "explanation": {
      "who": "Paul urging Galatians to walk by the Spirit rather than gratify the flesh.",
      "what": "Against works of the flesh, Paul sets the Spirit's single fruit with many flavours, against which there is no law.",
      "when": "In chapter 5, the ethical application of gospel freedom.",
      "where": "To churches torn by biting and devouring one another.",
      "why": "To show freedom in Christ produces Christlike character, not licence.",
      "how": "The Spirit grows fruit organically as believers keep in step with him.",
      "spiritualTruth": "Character is the Spirit's harvest, not a self-help project.",
      "pointsToJesus": "The fruit describes Jesus' own character reproduced in his people.",
      "cultureToday": "Workplaces and homes are where patience and self-control preach loudest."
    }
  },
  {
    "id": "nt-galatians-04",
    "book": "Galatians",
    "testament": "new",
    "reference": "Galatians 1:6-9",
    "category": "No Other Gospel",
    "difficulty": "scholar",
    "prompt": "Paul is astonished the Galatians are turning to a different gospel, and says even an angel preaching another gospel should be what?",
    "choices": [
      "Welcomed for variety",
      "Tolerated politely",
      "Accursed",
      "Followed if impressive"
    ],
    "correctIndex": 2,
    "verse": "But though we, or an angel from heaven, preach any other gospel unto you than that which we have preached unto you, let him be accursed.",
    "explanation": {
      "who": "Paul, skipping his usual thanksgiving because the crisis is urgent.",
      "what": "False teachers were troubling the churches by adding law requirements to Christ; Paul pronounces anathema on any rival gospel.",
      "when": "At the letter's opening, around AD 48-55.",
      "where": "To recently planted churches in the Galatian region of Asia Minor.",
      "why": "To protect new believers from a message that nullifies grace.",
      "how": "Paul stakes everything on the gospel received by revelation from Jesus Christ.",
      "spiritualTruth": "Adding to Christ subtracts from Christ; grace plus requirements is no longer grace.",
      "pointsToJesus": "Jesus alone, crucified and risen, is the whole gospel.",
      "cultureToday": "Impressive messengers and viral teaching still must be tested against Scripture."
    }
  },
  {
    "id": "nt-galatians-05",
    "book": "Galatians",
    "testament": "new",
    "reference": "Galatians 6:9",
    "category": "Perseverance",
    "difficulty": "champion",
    "prompt": "Paul encourages believers not to grow weary of doing good, because in due season they will reap if they do not do what?",
    "choices": [
      "Boast",
      "Compare themselves",
      "Give up",
      "Sow sparingly"
    ],
    "correctIndex": 2,
    "verse": "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    "explanation": {
      "who": "Paul closing with practical instructions on bearing burdens and sowing to the Spirit.",
      "what": "Sowing to the flesh reaps corruption; sowing to the Spirit reaps eternal life, so perseverance matters.",
      "when": "At the letter's conclusion in chapter 6, closing practical exhortations.",
      "where": "To Galatian believers weary under pressure and internal conflict.",
      "why": "To sustain long obedience when results are slow and opposition is real.",
      "how": "God's harvest timing is sure even when growth is invisible, so believers keep doing good to all.",
      "spiritualTruth": "Faithfulness over time matters more than intensity in a moment.",
      "pointsToJesus": "Jesus endured the cross for the joy set before him, our pattern of perseverance.",
      "cultureToday": "Caregivers, parents, and servants today need harvest hope to keep going."
    }
  },
  // ----- Ephesians -----
  {
    "id": "nt-ephesians-01",
    "book": "Ephesians",
    "testament": "new",
    "reference": "Ephesians 2:8-9",
    "category": "Saved by Grace",
    "difficulty": "foundation",
    "prompt": "Ephesians 2 says we are saved by grace through faith, and this is not our own doing but what?",
    "choices": [
      "The gift of God, not a result of works",
      "A reward for good deeds",
      "Earned by religious effort",
      "Given only to the deserving"
    ],
    "correctIndex": 0,
    "verse": "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God.",
    "explanation": {
      "who": "Paul writing to largely Gentile believers about their former death in sin and new life in Christ.",
      "what": "God, rich in mercy, made us alive with Christ, raised and seated us with him, purely by grace.",
      "when": "Written around AD 60-62, likely from Paul's imprisonment in Rome.",
      "where": "To Ephesus and surrounding churches in Asia Minor.",
      "why": "To eliminate boasting and establish grace as the sole ground of salvation.",
      "how": "Faith receives what grace gives; good works follow as God's prepared path, not payment.",
      "spiritualTruth": "Salvation is gift from first to last, producing humility and gratitude.",
      "pointsToJesus": "Jesus' death and resurrection are the means of this gift of life.",
      "cultureToday": "Achievement culture finds receiving a gift harder than earning a wage."
    }
  },
  {
    "id": "nt-ephesians-02",
    "book": "Ephesians",
    "testament": "new",
    "reference": "Ephesians 6:10-17",
    "category": "Armour of God",
    "difficulty": "disciple",
    "prompt": "In the armour of God, what is the sword of the Spirit?",
    "choices": [
      "Prayer",
      "Faith",
      "Righteousness",
      "The word of God"
    ],
    "correctIndex": 3,
    "verse": "And take the helmet of salvation, and the sword of the Spirit, which is the word of God.",
    "explanation": {
      "who": "Paul closing his letter with a call to stand firm against spiritual evil.",
      "what": "Believers put on truth, righteousness, gospel readiness, faith, salvation, and the word, praying at all times.",
      "when": "At the end of Ephesians, written from prison around AD 60-62.",
      "where": "To a church in Ephesus, a city famed for magic and Artemis worship.",
      "why": "To equip believers for real spiritual conflict without fear or naivety.",
      "how": "God provides every piece; standing firm is the goal, sustained by prayer in the Spirit.",
      "spiritualTruth": "Spiritual victory is defensive trust in God's provision, not self-generated power.",
      "pointsToJesus": "Each piece reflects Christ himself, our truth, righteousness, peace, and salvation.",
      "cultureToday": "Anxious minds today still need truth buckled on before the day begins."
    }
  },
  {
    "id": "nt-ephesians-03",
    "book": "Ephesians",
    "testament": "new",
    "reference": "Ephesians 4:11-13",
    "category": "Gifts and Maturity",
    "difficulty": "disciple",
    "prompt": "Christ gave apostles, prophets, evangelists, shepherds, and teachers to equip the saints for what?",
    "choices": [
      "Watching professionals minister",
      "The work of ministry and building up the body of Christ",
      "Competing for status",
      "Replacing the Holy Spirit"
    ],
    "correctIndex": 1,
    "verse": "For the perfecting of the saints, for the work of the ministry, for the edifying of the body of Christ.",
    "explanation": {
      "who": "Paul urging unity and maturity in a church of Jew and Gentile reconciled in one body.",
      "what": "Gifted leaders equip every member so the whole body grows into Christ's fullness, speaking truth in love.",
      "when": "In chapter 4, the practical second half of Ephesians.",
      "where": "To Ephesian believers learning to live as one new humanity.",
      "why": "To replace spectator religion with every-member ministry and doctrinal stability.",
      "how": "Grace was given to each believer, and each part working properly builds the body.",
      "spiritualTruth": "Maturity is corporate: we grow up together into Christ.",
      "pointsToJesus": "The ascended Jesus distributes gifts to his church from his victory.",
      "cultureToday": "Healthy churches still measure leaders by how many ministers they equip."
    }
  },
  {
    "id": "nt-ephesians-04",
    "book": "Ephesians",
    "testament": "new",
    "reference": "Ephesians 5:25",
    "category": "Marriage",
    "difficulty": "scholar",
    "prompt": "Husbands are commanded to love their wives as Christ loved the church and did what?",
    "choices": [
      "Ruled her by force",
      "Gave himself up for her",
      "Demanded her service",
      "Kept her at a distance"
    ],
    "correctIndex": 1,
    "verse": "Husbands, love your wives, even as Christ also loved the church, and gave himself for it.",
    "explanation": {
      "who": "Paul applying gospel life to households: wives, husbands, children, parents, servants, masters.",
      "what": "Marriage becomes a picture of Christ and the church, marked by sacrificial love and respectful submission.",
      "when": "In chapter 5, after calls to walk in love, light, and wisdom.",
      "where": "To households in Ephesus shaped by Greco-Roman patriarchy.",
      "why": "To transform marriage by the cross rather than cultural power.",
      "how": "Christ sanctifies his bride by the word; husbands nurture and cherish as their own bodies.",
      "spiritualTruth": "Authority in Christian marriage is defined by self-giving, never domination.",
      "pointsToJesus": "Jesus' love for the church is the pattern and power for marital love.",
      "cultureToday": "Couples today still find the cross a better marriage manual than control or romance alone."
    }
  },
  {
    "id": "nt-ephesians-05",
    "book": "Ephesians",
    "testament": "new",
    "reference": "Ephesians 1:3-14",
    "category": "Spiritual Blessings",
    "difficulty": "champion",
    "prompt": "Paul blesses God who has blessed us in Christ with every spiritual blessing where?",
    "choices": [
      "In earthly wealth only",
      "In the temple treasury",
      "In Roman citizenship",
      "In the heavenly places"
    ],
    "correctIndex": 3,
    "verse": "Blessed be the God and Father of our Lord Jesus Christ, who hath blessed us with all spiritual blessings in heavenly places in Christ.",
    "explanation": {
      "who": "Paul opening with a soaring blessing about election, adoption, redemption, and inheritance.",
      "what": "Father, Son, and Spirit together secure salvation: chosen, redeemed through blood, sealed with the Spirit as guarantee.",
      "when": "At the letter's start, around AD 60-62 from imprisonment.",
      "where": "To saints in Ephesus, faithful in Christ Jesus.",
      "why": "To ground identity and assurance in God's eternal purpose before any commands.",
      "how": "Praise flows from what God has done in Christ, not from circumstances.",
      "spiritualTruth": "Believers are richer than they feel; blessing precedes behaviour.",
      "pointsToJesus": "Every blessing is located in Christ, the beloved Son.",
      "cultureToday": "Gratitude practices today begin by rehearsing blessings already given."
    }
  },
  // ----- Philippians -----
  {
    "id": "nt-philippians-01",
    "book": "Philippians",
    "testament": "new",
    "reference": "Philippians 4:13",
    "category": "Strength in Christ",
    "difficulty": "foundation",
    "prompt": "Paul's famous words 'I can do all things' are completed by which phrase?",
    "choices": [
      "Through him who strengthens me",
      "Through my own determination",
      "Through positive thinking",
      "Through the church's money"
    ],
    "correctIndex": 0,
    "verse": "I can do all things through Christ which strengtheneth me.",
    "explanation": {
      "who": "Paul thanking Philippians for their gift while imprisoned, having learned contentment in plenty and hunger.",
      "what": "Paul can face abundance and need alike because Christ supplies strength for every circumstance.",
      "when": "Near the letter's close, written from prison around AD 61.",
      "where": "To the church in Philippi, Paul's first European congregation.",
      "why": "To teach contentment that does not depend on circumstances or donations.",
      "how": "Christ's strength enables endurance and faithfulness, not guaranteed success in any ambition.",
      "spiritualTruth": "Contentment is learned in Christ, not purchased by better conditions.",
      "pointsToJesus": "Jesus sustains his servants in prison as surely as in freedom.",
      "cultureToday": "This verse belongs on hospital walls more than trophy cases."
    }
  },
  {
    "id": "nt-philippians-02",
    "book": "Philippians",
    "testament": "new",
    "reference": "Philippians 2:5-8",
    "category": "Humility of Christ",
    "difficulty": "disciple",
    "prompt": "Christ Jesus, though in the form of God, emptied himself by taking the form of what?",
    "choices": [
      "A king in glory",
      "An angel",
      "A servant, being born in human likeness",
      "A philosopher"
    ],
    "correctIndex": 2,
    "verse": "But made himself of no reputation, and took upon him the form of a servant.",
    "explanation": {
      "who": "Paul urging Philippians to unity and humility, setting Christ as the pattern.",
      "what": "Jesus did not grasp equality with God but humbled himself to death on a cross, so God exalted him above every name.",
      "when": "In chapter 2, the letter's theological centrepiece, possibly quoting an early hymn.",
      "where": "To a church facing selfish ambition and conceit.",
      "why": "To ground humility not in low self-esteem but in Christ's self-giving descent.",
      "how": "The path to exaltation runs through obedience and service, not grasping status.",
      "spiritualTruth": "True greatness stoops to serve and trusts God with honour.",
      "pointsToJesus": "Jesus is fully God who became fully human to die for sinners.",
      "cultureToday": "Leadership today is still redefined by towel and cross, not platform."
    }
  },
  {
    "id": "nt-philippians-03",
    "book": "Philippians",
    "testament": "new",
    "reference": "Philippians 4:6-7",
    "category": "Prayer and Peace",
    "difficulty": "disciple",
    "prompt": "Paul says not to be anxious about anything, but in everything by prayer with thanksgiving let requests be made known to God, and what will guard hearts and minds?",
    "choices": [
      "A guarantee of quick answers",
      "Freedom from all trouble",
      "The peace of God, which surpasses all understanding",
      "The approval of others"
    ],
    "correctIndex": 2,
    "verse": "And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
    "explanation": {
      "who": "Paul writing from prison to anxious friends facing opposition.",
      "what": "Prayer replaces anxiety's rumination; God's peace stands guard like a soldier over heart and mind.",
      "when": "In chapter 4, amid final exhortations to rejoice and think on what is excellent.",
      "where": "To Philippians under pressure from opponents of the gospel.",
      "why": "To give a practical path from anxiety to peace through thankful prayer.",
      "how": "Requests are handed to God, and peace, not necessarily changed circumstances, is promised.",
      "spiritualTruth": "Peace is a guard posted by God, not a mood we manufacture.",
      "pointsToJesus": "Peace comes in Christ Jesus, the Prince of Peace who prayed in Gethsemane.",
      "cultureToday": "Mental health struggles today meet prayer as practice, alongside wise care."
    }
  },
  {
    "id": "nt-philippians-04",
    "book": "Philippians",
    "testament": "new",
    "reference": "Philippians 1:21",
    "category": "Life and Death",
    "difficulty": "scholar",
    "prompt": "Paul writes, 'For to me to live is Christ, and to die is what?'",
    "choices": [
      "Gain",
      "Loss",
      "Defeat",
      "Nothing"
    ],
    "correctIndex": 0,
    "verse": "For to me to live is Christ, and to die is gain.",
    "explanation": {
      "who": "Paul in prison, unsure whether he will be released or executed, weighing both outcomes.",
      "what": "Life means fruitful labour for others; death means departing to be with Christ, which is far better.",
      "when": "In chapter 1, reporting on his imprisonment and rivals preaching Christ.",
      "where": "To Philippians who feared for Paul and faced suffering themselves.",
      "why": "To model a Christ-centred view of life and death that removes fear's leverage.",
      "how": "Paul's purpose is Christ in life, so death cannot threaten his ultimate good.",
      "spiritualTruth": "When Christ is life itself, death becomes gain rather than terror.",
      "pointsToJesus": "Jesus is both the meaning of Paul's life and the hope beyond his death.",
      "cultureToday": "Facing mortality today, believers still borrow Paul's settled confidence."
    }
  },
  {
    "id": "nt-philippians-05",
    "book": "Philippians",
    "testament": "new",
    "reference": "Philippians 3:7-8",
    "category": "Counting Loss",
    "difficulty": "champion",
    "prompt": "Paul counted his impressive religious credentials as loss, even rubbish, compared to what?",
    "choices": [
      "His Roman citizenship",
      "His future reputation",
      "The approval of the Pharisees",
      "The surpassing worth of knowing Christ Jesus his Lord"
    ],
    "correctIndex": 3,
    "verse": "Yea doubtless, and I count all things but loss for the excellency of the knowledge of Christ Jesus my Lord.",
    "explanation": {
      "who": "Paul warning against teachers demanding circumcision, listing his own unmatched pedigree.",
      "what": "Ancestry, zeal, and law-righteousness are surrendered for righteousness through faith in Christ.",
      "when": "In chapter 3, Paul's autobiographical defence of grace.",
      "where": "To a church tempted to add Jewish credentials to faith in Jesus.",
      "why": "To show that even good religious achievements cannot compete with knowing Christ.",
      "how": "Paul's accounting reverses: former assets become liabilities beside Christ's worth.",
      "spiritualTruth": "Knowing Jesus personally outweighs every credential we could present.",
      "pointsToJesus": "Christ Jesus is the treasure for which Paul gladly loses everything.",
      "cultureToday": "CVs and titles still tempt us to trust résumé over relationship with Christ."
    }
  },
  // ----- Colossians -----
  {
    "id": "nt-colossians-01",
    "book": "Colossians",
    "testament": "new",
    "reference": "Colossians 1:15-17",
    "category": "Supremacy of Christ",
    "difficulty": "foundation",
    "prompt": "Paul calls Jesus the image of the invisible God and firstborn over all creation, and says all things were created how?",
    "choices": [
      "Apart from him",
      "Through him and for him",
      "By angels alone",
      "By chance"
    ],
    "correctIndex": 1,
    "verse": "For by him were all things created, that are in heaven, and that are in earth.",
    "explanation": {
      "who": "Paul writing to Colossians tempted by teachings that diminished Christ.",
      "what": "In Christ all fullness dwells; he is head of the church, firstborn from the dead, reconciling all things by his cross.",
      "when": "Written around AD 60-62 from Paul's imprisonment, carried by Tychicus and Onesimus.",
      "where": "To the church in Colossae, a small city in the Lycus valley of Asia Minor.",
      "why": "To exalt Christ's supremacy over every power, philosophy, and spiritual being.",
      "how": "Creation, church, and reconciliation all centre on Jesus, so no supplement is needed.",
      "spiritualTruth": "Jesus is not a part of our lives; all things exist for him.",
      "pointsToJesus": "This hymn declares Christ Creator, Sustainer, and Reconciler of the universe.",
      "cultureToday": "A fragmented culture still needs a centre big enough to hold all things together."
    }
  },
  {
    "id": "nt-colossians-02",
    "book": "Colossians",
    "testament": "new",
    "reference": "Colossians 3:23",
    "category": "Work as Worship",
    "difficulty": "disciple",
    "prompt": "Whatever you do, Paul says, work heartily as for whom?",
    "choices": [
      "Your employer's praise",
      "The Lord, not for men",
      "Your own reputation",
      "The watching crowd"
    ],
    "correctIndex": 1,
    "verse": "And whatsoever ye do, do it heartily, as to the Lord, and not unto men.",
    "explanation": {
      "who": "Paul addressing households, including bondservants whose work was unseen and unthanked.",
      "what": "Earthly masters are relativised because believers serve the Lord Christ and receive inheritance from him.",
      "when": "In chapter 3, applying the new life in Christ to daily relationships.",
      "where": "To Colossian households in a slave-holding society.",
      "why": "To dignify ordinary and unnoticed work as worship offered to Christ.",
      "how": "Knowing the true Master watches transforms diligence and honesty at work.",
      "spiritualTruth": "No honest task is beneath a believer when it is done for the Lord.",
      "pointsToJesus": "Jesus is the Master whom every worker ultimately serves.",
      "cultureToday": "Monday work and unseen caregiving become worship with this lens."
    }
  },
  {
    "id": "nt-colossians-03",
    "book": "Colossians",
    "testament": "new",
    "reference": "Colossians 2:6-7",
    "category": "Rooted in Christ",
    "difficulty": "disciple",
    "prompt": "Having received Christ Jesus the Lord, Paul urges believers to walk in him, rooted and built up in him and established in what?",
    "choices": [
      "New spiritual techniques",
      "Human philosophy",
      "Ascetic rules",
      "The faith, abounding in thanksgiving"
    ],
    "correctIndex": 3,
    "verse": "Rooted and built up in him, and stablished in the faith, as ye have been taught.",
    "explanation": {
      "who": "Paul warning against hollow philosophy and human tradition that captivate believers.",
      "what": "Growth means deeper roots in the Christ already received, not chasing novel secrets.",
      "when": "In chapter 2, confronting the Colossian error of added regulations and angel worship.",
      "where": "To a young church Paul had never visited, founded through Epaphras.",
      "why": "To anchor maturity in Christ's fullness rather than spiritual add-ons.",
      "how": "Thanksgiving overflows where roots go deep into Christ's sufficiency.",
      "spiritualTruth": "Stability comes from depth in Christ, not novelty in teaching.",
      "pointsToJesus": "In Jesus the whole fullness of deity dwells bodily, so believers lack nothing.",
      "cultureToday": "Spiritual fads still promise shortcuts; rootedness remains the slow cure."
    }
  },
  {
    "id": "nt-colossians-04",
    "book": "Colossians",
    "testament": "new",
    "reference": "Colossians 3:12-14",
    "category": "Clothed with Compassion",
    "difficulty": "scholar",
    "prompt": "Paul tells God's chosen ones to put on compassionate hearts, kindness, humility, meekness, and patience, and above all what?",
    "choices": [
      "Love, which binds everything together in perfect harmony",
      "Knowledge",
      "Strict discipline",
      "Public honour"
    ],
    "correctIndex": 0,
    "verse": "And above all these things put on charity, which is the bond of perfectness.",
    "explanation": {
      "who": "Paul describing the new self renewed after the Creator's image.",
      "what": "Believers bear with and forgive one another as the Lord forgave them, letting Christ's peace rule in one body.",
      "when": "In chapter 3, after putting off the old life's sins.",
      "where": "To a diverse Colossian congregation learning unity.",
      "why": "To give the wardrobe of the new humanity, with love as the outer garment.",
      "how": "Forgiveness received becomes forgiveness practised, held together by love.",
      "spiritualTruth": "Identity as chosen, holy, and beloved precedes and powers this clothing.",
      "pointsToJesus": "Jesus' forgiveness is both pattern and source of ours.",
      "cultureToday": "Dressing for the day can include choosing patience before provocation arrives."
    }
  },
  {
    "id": "nt-colossians-05",
    "book": "Colossians",
    "testament": "new",
    "reference": "Colossians 1:27",
    "category": "Christ in You",
    "difficulty": "champion",
    "prompt": "Paul reveals the mystery made known among the Gentiles: Christ in you, the hope of what?",
    "choices": [
      "Wealth",
      "Escape from suffering",
      "Glory",
      "Political power"
    ],
    "correctIndex": 2,
    "verse": "Christ in you, the hope of glory.",
    "explanation": {
      "who": "Paul describing his stewardship to make God's word fully known, suffering for the church.",
      "what": "The hidden mystery is now revealed: Gentiles share Christ's indwelling presence and future glory.",
      "when": "In chapter 1, after the great Christ hymn, around AD 60-62.",
      "where": "To Gentile believers in Colossae who might feel second-class.",
      "why": "To assure outsiders they possess the full mystery, not a lesser version.",
      "how": "Christ himself indwells believers by the Spirit, guaranteeing coming glory.",
      "spiritualTruth": "Hope is a person present within us, not optimism about circumstances.",
      "pointsToJesus": "Jesus lives in his people, uniting Jew and Gentile in one hope.",
      "cultureToday": "People who feel spiritually second-rate need this mystery announced again."
    }
  },
  // ----- 1 Thessalonians -----
  {
    "id": "nt-1-thessalonians-01",
    "book": "1 Thessalonians",
    "testament": "new",
    "reference": "1 Thessalonians 5:16-18",
    "category": "Rejoice, Pray, Give Thanks",
    "difficulty": "foundation",
    "prompt": "Paul commands rejoice always, pray without ceasing, and give thanks in all circumstances, because this is what?",
    "choices": [
      "A technique to force God's hand",
      "Only for mature apostles",
      "The will of God in Christ Jesus for you",
      "Possible only in good times"
    ],
    "correctIndex": 2,
    "verse": "Rejoice evermore. Pray without ceasing. In every thing give thanks.",
    "explanation": {
      "who": "Paul closing his first letter to a young, persecuted church.",
      "what": "Short, punchy commands shape a community marked by joy, prayerfulness, and gratitude amid affliction.",
      "when": "Written around AD 50-51 from Corinth, among Paul's earliest letters.",
      "where": "To believers in Thessalonica, a Macedonian port city.",
      "why": "To form resilient habits while awaiting Christ's return.",
      "how": "Joy, prayer, and thanks are sustained by God's will and Christ's presence, not by ease.",
      "spiritualTruth": "Gratitude in all circumstances differs from gratitude for all circumstances.",
      "pointsToJesus": "God's will is found in Christ Jesus, who rejoiced, prayed, and gave thanks.",
      "cultureToday": "These three habits still function as a daily rule of life."
    }
  },
  {
    "id": "nt-1-thessalonians-02",
    "book": "1 Thessalonians",
    "testament": "new",
    "reference": "1 Thessalonians 4:13-18",
    "category": "Hope for the Dead",
    "difficulty": "disciple",
    "prompt": "Paul comforts believers grieving Christians who have died by teaching that when the Lord descends, who will rise first?",
    "choices": [
      "The dead in Christ",
      "Those who never suffered",
      "The apostles only",
      "No one rises"
    ],
    "correctIndex": 0,
    "verse": "For the Lord himself shall descend from heaven with a shout, with the voice of the archangel.",
    "explanation": {
      "who": "Paul answering anxiety that deceased believers might miss Christ's coming.",
      "what": "The dead in Christ rise first, then living believers are caught up together with them to meet the Lord forever.",
      "when": "In chapter 4, addressing grief and holiness in a young church.",
      "where": "To Thessalonians who had turned from idols and faced persecution.",
      "why": "To replace hopeless grief with resurrection hope and mutual encouragement.",
      "how": "Jesus' own death and resurrection guarantee God will bring with him those who have fallen asleep.",
      "spiritualTruth": "Christian grief is real but not hopeless; reunion is promised.",
      "pointsToJesus": "Jesus will return personally, and his resurrection secures ours.",
      "cultureToday": "Funerals today still need these words spoken plainly and tenderly."
    }
  },
  {
    "id": "nt-1-thessalonians-03",
    "book": "1 Thessalonians",
    "testament": "new",
    "reference": "1 Thessalonians 1:9-10",
    "category": "Turning from Idols",
    "difficulty": "disciple",
    "prompt": "Paul reports how Thessalonians turned to God from idols to serve the living God and wait for what?",
    "choices": [
      "A better emperor",
      "Prosperity in trade",
      "The rebuilding of the temple",
      "His Son from heaven, Jesus who delivers us from the wrath to come"
    ],
    "correctIndex": 3,
    "verse": "Ye turned to God from idols to serve the living and true God.",
    "explanation": {
      "who": "Paul thanking God for a church whose faith, love, and hope became an example across Macedonia and Achaia.",
      "what": "Conversion meant abandoning idols, serving God, and awaiting his Son raised from the dead.",
      "when": "At the letter's opening, around AD 50-51, shortly after the church's founding.",
      "where": "In Thessalonica, where Paul had preached briefly before fleeing opposition.",
      "why": "To celebrate a conversion so visible that Paul need not say anything.",
      "how": "The word came in power and the Holy Spirit, producing joy in affliction and imitation of the Lord.",
      "spiritualTruth": "True conversion turns from something, to Someone, with a future in view.",
      "pointsToJesus": "Jesus, raised from the dead, is the coming deliverer from wrath.",
      "cultureToday": "Modern idols of money and status still require the same decisive turn."
    }
  },
  {
    "id": "nt-1-thessalonians-04",
    "book": "1 Thessalonians",
    "testament": "new",
    "reference": "1 Thessalonians 5:1-11",
    "category": "Day of the Lord",
    "difficulty": "scholar",
    "prompt": "Paul says the day of the Lord will come like what, yet believers are children of light who should stay awake and sober?",
    "choices": [
      "A scheduled festival",
      "A thief in the night",
      "A gradual improvement",
      "A private dream"
    ],
    "correctIndex": 1,
    "verse": "For yourselves know perfectly that the day of the Lord so cometh as a thief in the night.",
    "explanation": {
      "who": "Paul addressing questions about times and seasons of Christ's return.",
      "what": "Sudden destruction falls on the complacent, but believers, armed with faith, love, and hope of salvation, encourage one another.",
      "when": "In chapter 5, following teaching on the resurrection of the dead.",
      "where": "To a church tempted either by date-setting or by spiritual sleep.",
      "why": "To replace speculation with readiness and mutual upbuilding.",
      "how": "God has not destined believers for wrath but for salvation through Jesus Christ.",
      "spiritualTruth": "Readiness is a lifestyle of light, not a calculation of dates.",
      "pointsToJesus": "Jesus died for us so that whether awake or asleep we live with him.",
      "cultureToday": "Headline anxiety today is answered by sober hope, not prophecy charts."
    }
  },
  {
    "id": "nt-1-thessalonians-05",
    "book": "1 Thessalonians",
    "testament": "new",
    "reference": "1 Thessalonians 2:7-8",
    "category": "Gentle Ministry",
    "difficulty": "champion",
    "prompt": "Paul says he and his companions were gentle among the Thessalonians like whom, sharing not only the gospel but their own selves?",
    "choices": [
      "A stern schoolmaster",
      "A nursing mother caring for her children",
      "Distant officials",
      "Paid performers"
    ],
    "correctIndex": 1,
    "verse": "But we were gentle among you, even as a nurse cherisheth her children.",
    "explanation": {
      "who": "Paul defending his ministry against charges of flattery, greed, and impure motives.",
      "what": "Apostolic ministry combined a mother's gentleness with a father's exhortation, working night and day not to burden them.",
      "when": "In chapter 2, recalling the founding visit around AD 50.",
      "where": "In Thessalonica, where Paul had suffered and been shamefully treated at Philippi before.",
      "why": "To model ministry that gives itself away rather than exploiting people.",
      "how": "Love made the missionaries share their very lives, not merely deliver a message.",
      "spiritualTruth": "The gospel travels best through affectionate, sacrificial presence.",
      "pointsToJesus": "Paul imitates Jesus, who came not to be served but to serve.",
      "cultureToday": "Mentors and pastors today still win trust by gentleness, not pressure."
    }
  },
  // ----- 2 Thessalonians -----
  {
    "id": "nt-2-thessalonians-01",
    "book": "2 Thessalonians",
    "testament": "new",
    "reference": "2 Thessalonians 3:10",
    "category": "Work and Idleness",
    "difficulty": "foundation",
    "prompt": "Paul gives a rule for those unwilling to work in the Thessalonian church: if anyone is not willing to work, what follows?",
    "choices": [
      "Let him lead the church",
      "Let others serve him permanently",
      "Let him be honoured",
      "Let him not eat"
    ],
    "correctIndex": 3,
    "verse": "If any would not work, neither should he eat.",
    "explanation": {
      "who": "Paul correcting idleness among believers who had stopped working while awaiting Christ's return.",
      "what": "Paul's own example of working night and day rebukes busybodies who burdened the community.",
      "when": "Written soon after 1 Thessalonians, around AD 51-52.",
      "where": "To the same Thessalonian church, troubled by disorderly members.",
      "why": "To protect the church's generosity from exploitation and restore dignified work.",
      "how": "Church discipline here is withdrawal from idleness so the person may be ashamed and change, while still treated as a brother.",
      "spiritualTruth": "Hope for Christ's return fuels present responsibility, never excuses laziness.",
      "pointsToJesus": "Paul followed Jesus, who worked with his hands and taught faithful stewardship.",
      "cultureToday": "Welfare and church benevolence today still balance compassion with accountability."
    }
  },
  {
    "id": "nt-2-thessalonians-02",
    "book": "2 Thessalonians",
    "testament": "new",
    "reference": "2 Thessalonians 1:3-4",
    "category": "Growing Faith",
    "difficulty": "disciple",
    "prompt": "Paul thanks God because the Thessalonians' faith is growing abundantly and their love for one another is what?",
    "choices": [
      "Increasing",
      "Fading under pressure",
      "Limited to leaders",
      "Replaced by fear"
    ],
    "correctIndex": 0,
    "verse": "Your faith groweth exceedingly, and the charity of every one of you all toward each other aboundeth.",
    "explanation": {
      "who": "Paul boasting about their steadfastness under persecutions and afflictions.",
      "what": "Suffering, instead of shrinking the church, deepened faith and mutual love worthy of God's kingdom.",
      "when": "At the letter's opening, around AD 51-52.",
      "where": "To a persecuted congregation in Thessalonica, a Macedonian port city.",
      "why": "To encourage sufferers that God counts them worthy and will repay affliction with relief.",
      "how": "God's righteous judgment will grant rest when Jesus is revealed from heaven with his angels.",
      "spiritualTruth": "Growth under pressure is possible when faith and love increase together.",
      "pointsToJesus": "Jesus' return brings relief to the afflicted and glory among his saints.",
      "cultureToday": "Churches under pressure worldwide still display this surprising growth."
    }
  },
  {
    "id": "nt-2-thessalonians-03",
    "book": "2 Thessalonians",
    "testament": "new",
    "reference": "2 Thessalonians 2:1-3",
    "category": "Not Shaken",
    "difficulty": "disciple",
    "prompt": "Paul urges believers not to be quickly shaken or alarmed by claims that the day of the Lord has already come, because first what must happen?",
    "choices": [
      "The temple is rebuilt by Rome",
      "All nations become Christian",
      "The rebellion comes and the man of lawlessness is revealed",
      "Paul returns to Thessalonica"
    ],
    "correctIndex": 2,
    "verse": "Let no man deceive you by any means: for that day shall not come, except there come a falling away first.",
    "explanation": {
      "who": "Paul correcting a forged-letter panic that Christ's day had arrived and they had missed it.",
      "what": "Apostasy and the lawless one's revelation precede the day; Jesus will destroy him by the breath of his mouth.",
      "when": "In chapter 2, the letter's main corrective section.",
      "where": "To Thessalonians alarmed by false teaching and supposed prophecy.",
      "why": "To stabilise believers with truth rather than sensational claims.",
      "how": "God's plan unfolds in order, and the mystery of lawlessness is already at work yet restrained.",
      "spiritualTruth": "Standing firm in taught truth protects against spiritual panic.",
      "pointsToJesus": "Jesus' appearing destroys evil effortlessly; his victory is certain.",
      "cultureToday": "Viral end-times claims today still need this calming, scriptural test."
    }
  },
  {
    "id": "nt-2-thessalonians-04",
    "book": "2 Thessalonians",
    "testament": "new",
    "reference": "2 Thessalonians 3:3",
    "category": "The Lord Is Faithful",
    "difficulty": "scholar",
    "prompt": "Paul declares the Lord is faithful and will establish and guard believers against whom?",
    "choices": [
      "All hardship",
      "Every critic",
      "The evil one",
      "Their own choices"
    ],
    "correctIndex": 2,
    "verse": "But the Lord is faithful, who shall stablish you, and keep you from evil.",
    "explanation": {
      "who": "Paul asking prayer for the gospel's advance and protection from wicked men.",
      "what": "Confidence rests not in the church's strength but in the Lord's faithfulness to guard his people.",
      "when": "In chapter 3, before final instructions on idleness and peace.",
      "where": "To a church facing opposition and internal disorder.",
      "why": "To anchor assurance in God's character amid danger and disappointment.",
      "how": "The faithful Lord establishes hearts in every good work and word, directing them to God's love and Christ's steadfastness.",
      "spiritualTruth": "Security comes from who guards us, not from how strong we feel.",
      "pointsToJesus": "Jesus prayed that his people be kept from the evil one.",
      "cultureToday": "Anxious believers today still rest in a faithful guardian."
    }
  },
  {
    "id": "nt-2-thessalonians-05",
    "book": "2 Thessalonians",
    "testament": "new",
    "reference": "2 Thessalonians 2:13-15",
    "category": "Stand Firm",
    "difficulty": "champion",
    "prompt": "Paul tells beloved believers, chosen and sanctified by the Spirit, to stand firm and hold to what?",
    "choices": [
      "The traditions taught by word or letter",
      "Every new revelation",
      "Their former idol worship",
      "Rumours about the end"
    ],
    "correctIndex": 0,
    "verse": "Therefore, brethren, stand fast, and hold the traditions which ye have been taught.",
    "explanation": {
      "who": "Paul contrasting those deceived by lawlessness with believers who believed the truth.",
      "what": "Salvation comes through sanctification by the Spirit and belief in the truth, so they must hold fast to apostolic teaching.",
      "when": "At the end of chapter 2, after the lawless one discussion.",
      "where": "To Thessalonians pressured by deception and persecution.",
      "why": "To root stability in received gospel truth rather than shifting claims.",
      "how": "God chose them as firstfruits, called them through the gospel, and will give eternal comfort and good hope by grace.",
      "spiritualTruth": "Holding fast is active faithfulness, not passive nostalgia.",
      "pointsToJesus": "Believers obtain the glory of our Lord Jesus Christ through the gospel.",
      "cultureToday": "In an age of endless content, tested tradition anchors the soul."
    }
  },
  // ----- 1 Timothy -----
  {
    "id": "nt-1-timothy-01",
    "book": "1 Timothy",
    "testament": "new",
    "reference": "1 Timothy 2:5",
    "category": "One Mediator",
    "difficulty": "foundation",
    "prompt": "Paul writes there is one God and one mediator between God and men, who is he?",
    "choices": [
      "The high priest",
      "An angel",
      "The church",
      "The man Christ Jesus"
    ],
    "correctIndex": 3,
    "verse": "For there is one God, and one mediator between God and men, the man Christ Jesus.",
    "explanation": {
      "who": "Paul instructing Timothy on prayer for all people, including kings and authorities.",
      "what": "God desires all to be saved and come to knowledge of the truth; Christ gave himself as ransom for all.",
      "when": "Written around AD 62-64 to Timothy overseeing the Ephesian church.",
      "where": "In Ephesus, a city of Artemis worship and false teaching.",
      "why": "To ground universal prayer and mission in God's universal saving desire.",
      "how": "One mediator means access to God is open through Christ alone, for every kind of person.",
      "spiritualTruth": "No human intermediary can replace Jesus between God and humanity.",
      "pointsToJesus": "Jesus is fully man and the sole mediator, ransom for all.",
      "cultureToday": "Praying for leaders we dislike remains a commanded, countercultural practice."
    }
  },
  {
    "id": "nt-1-timothy-02",
    "book": "1 Timothy",
    "testament": "new",
    "reference": "1 Timothy 6:10",
    "category": "Love of Money",
    "difficulty": "disciple",
    "prompt": "Paul warns that the love of money is a root of what?",
    "choices": [
      "All blessing",
      "All kinds of evils",
      "True contentment",
      "Godliness"
    ],
    "correctIndex": 1,
    "verse": "For the love of money is the root of all evil.",
    "explanation": {
      "who": "Paul warning Timothy about false teachers who imagine godliness is a means of gain.",
      "what": "Craving riches plunges people into ruin; contentment with food and clothing is great gain.",
      "when": "Near the letter's end, chapter 6, around AD 62-64.",
      "where": "To a church in wealthy Ephesus tempted by prosperity teaching.",
      "why": "To expose greed as spiritual danger while affirming money itself is not evil.",
      "how": "Fleeing greed and pursuing righteousness, godliness, faith, love, steadfastness, and gentleness is the antidote.",
      "spiritualTruth": "What we love, not merely what we own, determines our spiritual health.",
      "pointsToJesus": "Jesus warned that no one can serve God and mammon.",
      "cultureToday": "Consumer culture still baptises greed as ambition; Paul names it plainly."
    }
  },
  {
    "id": "nt-1-timothy-03",
    "book": "1 Timothy",
    "testament": "new",
    "reference": "1 Timothy 4:12",
    "category": "Example to Believers",
    "difficulty": "disciple",
    "prompt": "Paul tells young Timothy to let no one despise his youth, but to set believers an example in speech, conduct, love, faith, and what?",
    "choices": [
      "Wealth",
      "Purity",
      "Eloquence",
      "Seniority"
    ],
    "correctIndex": 1,
    "verse": "Let no man despise thy youth; but be thou an example of the believers.",
    "explanation": {
      "who": "Paul mentoring Timothy, his true child in the faith, left in Ephesus to charge false teachers.",
      "what": "Timothy must devote himself to public reading, exhortation, and teaching, not neglecting his gift.",
      "when": "In chapter 4, amid instructions on godliness training.",
      "where": "In Ephesus, where Timothy faced older opponents and cultural pressure.",
      "why": "To encourage young leaders that character, not age, establishes credibility.",
      "how": "Example in word and life, plus diligent teaching, would save both Timothy and his hearers.",
      "spiritualTruth": "Youth is no barrier when life and doctrine are watched closely.",
      "pointsToJesus": "Timothy points people to Jesus by embodying his character.",
      "cultureToday": "Young leaders today still earn trust through visible integrity."
    }
  },
  {
    "id": "nt-1-timothy-04",
    "book": "1 Timothy",
    "testament": "new",
    "reference": "1 Timothy 3:1-7",
    "category": "Overseers",
    "difficulty": "scholar",
    "prompt": "Paul says an overseer must be above reproach and, notably, not a lover of what, and able to manage his own household well?",
    "choices": [
      "Teaching",
      "Hospitality",
      "Scripture",
      "Money"
    ],
    "correctIndex": 3,
    "verse": "A bishop then must be blameless, the husband of one wife, vigilant, sober, of good behaviour.",
    "explanation": {
      "who": "Paul giving qualifications for overseers and deacons in the Ephesian church.",
      "what": "Character qualifications dominate: self-controlled, respectable, hospitable, able to teach, not quarrelsome or greedy.",
      "when": "In chapter 3, on church order, around AD 62-64.",
      "where": "To a church needing trustworthy leaders after false teachers arose.",
      "why": "To protect the church, God's household, by appointing proven, mature leaders.",
      "how": "Leadership is tested first at home and in reputation with outsiders before public ministry.",
      "spiritualTruth": "The church needs shepherds of character more than celebrities of talent.",
      "pointsToJesus": "Overseers imitate Jesus, the chief Shepherd who laid down his life.",
      "cultureToday": "Leadership selection today still fails when charisma outruns character."
    }
  },
  {
    "id": "nt-1-timothy-05",
    "book": "1 Timothy",
    "testament": "new",
    "reference": "1 Timothy 1:15",
    "category": "Chief of Sinners",
    "difficulty": "champion",
    "prompt": "Paul calls it a trustworthy saying that Christ Jesus came into the world to save sinners, of whom Paul is what?",
    "choices": [
      "The foremost, or chief",
      "The least guilty",
      "An exception",
      "Already perfected"
    ],
    "correctIndex": 0,
    "verse": "Christ Jesus came into the world to save sinners; of whom I am chief.",
    "explanation": {
      "who": "Paul recounting his former life as blasphemer, persecutor, and insolent opponent.",
      "what": "Mercy to Paul displays Christ's perfect patience as an example to future believers.",
      "when": "In chapter 1, after warning against false teaching and law misuse.",
      "where": "Written to Timothy in Ephesus, recalling Paul's conversion.",
      "why": "To prove no sinner is beyond Christ's saving patience.",
      "how": "Grace overflowed with faith and love in Christ Jesus, turning a persecutor into an apostle.",
      "spiritualTruth": "The worst sinner saved becomes evidence for every other sinner.",
      "pointsToJesus": "Jesus came specifically to save sinners, not the self-righteous.",
      "cultureToday": "Testimonies of dramatic grace still give hope to people who think they are too far gone."
    }
  },
  // ----- 2 Timothy -----
  {
    "id": "nt-2-timothy-01",
    "book": "2 Timothy",
    "testament": "new",
    "reference": "2 Timothy 3:16-17",
    "category": "God-Breathed Scripture",
    "difficulty": "foundation",
    "prompt": "Paul says all Scripture is breathed out by God and profitable for teaching, reproof, correction, and training in what?",
    "choices": [
      "Public speaking",
      "Wealth",
      "Righteousness",
      "Political power"
    ],
    "correctIndex": 2,
    "verse": "All scripture is given by inspiration of God, and is profitable for doctrine.",
    "explanation": {
      "who": "Paul, near death in prison, urging Timothy to continue in what he learned from childhood.",
      "what": "Sacred writings make one wise for salvation through faith in Christ and equip the man of God for every good work.",
      "when": "Written around AD 66-67, Paul's final letter before execution.",
      "where": "From a Roman prison to Timothy, likely in Ephesus.",
      "why": "To anchor Timothy against deceivers by the authority and sufficiency of Scripture.",
      "how": "God-breathed Scripture teaches, convicts, corrects, and trains, complete for ministry.",
      "spiritualTruth": "The Bible is God's own word, not merely human religious literature.",
      "pointsToJesus": "Scripture makes us wise for salvation through faith in Christ Jesus.",
      "cultureToday": "In an age of endless opinions, a God-breathed book remains the church's anchor."
    }
  },
  {
    "id": "nt-2-timothy-02",
    "book": "2 Timothy",
    "testament": "new",
    "reference": "2 Timothy 1:7",
    "category": "Not a Spirit of Fear",
    "difficulty": "disciple",
    "prompt": "Paul reminds Timothy God gave us a spirit not of fear but of power, love, and what?",
    "choices": [
      "Wealth",
      "Fame",
      "Self-control, or a sound mind",
      "Ease"
    ],
    "correctIndex": 2,
    "verse": "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
    "explanation": {
      "who": "Paul encouraging a timid Timothy to fan into flame the gift of God given through laying on of hands.",
      "what": "Timothy must not be ashamed of the testimony or of Paul the prisoner, but share in suffering for the gospel.",
      "when": "At the letter's opening, Paul's farewell from prison around AD 66-67.",
      "where": "To Timothy facing opposition and Paul's approaching death.",
      "why": "To replace cowardice with Spirit-given courage, love, and discipline.",
      "how": "The Spirit empowers witness, loves people, and steadies the mind under pressure.",
      "spiritualTruth": "Fear may visit believers, but it is not the Spirit God gave.",
      "pointsToJesus": "Jesus promised the Spirit would empower his witnesses to the ends of the earth.",
      "cultureToday": "Anxious leaders today still need power, love, and a sound mind together."
    }
  },
  {
    "id": "nt-2-timothy-03",
    "book": "2 Timothy",
    "testament": "new",
    "reference": "2 Timothy 4:7-8",
    "category": "Finished the Race",
    "difficulty": "disciple",
    "prompt": "Near death, Paul says he has fought the good fight, finished the race, kept the faith, and awaits what?",
    "choices": [
      "The crown of righteousness from the Lord, the righteous judge",
      "A Roman pardon",
      "Retirement in Tarsus",
      "The church's applause"
    ],
    "correctIndex": 0,
    "verse": "I have fought a good fight, I have finished my course, I have kept the faith.",
    "explanation": {
      "who": "Paul, deserted by many, asking Timothy to come quickly and bring Mark and his cloak and parchments.",
      "what": "Paul's confidence rests on the Lord who stood by him and will bring him safely into his heavenly kingdom.",
      "when": "At the letter's close, days or months before Paul's execution under Nero.",
      "where": "In a cold Roman prison cell, chained as a criminal.",
      "why": "To model faithful finishing and motivate Timothy to preach the word in season and out.",
      "how": "The crown awaits all who have loved Christ's appearing, not Paul alone.",
      "spiritualTruth": "A life poured out for Christ ends in reward, not regret.",
      "pointsToJesus": "Jesus, the righteous judge, awards the crown to his faithful servants.",
      "cultureToday": "Finishing well matters more than starting loudly in every vocation."
    }
  },
  {
    "id": "nt-2-timothy-04",
    "book": "2 Timothy",
    "testament": "new",
    "reference": "2 Timothy 2:15",
    "category": "Approved Worker",
    "difficulty": "scholar",
    "prompt": "Paul urges Timothy to present himself to God as a worker who has no need to be ashamed, rightly handling what?",
    "choices": [
      "Church finances",
      "Public relations",
      "Roman law",
      "The word of truth"
    ],
    "correctIndex": 3,
    "verse": "Study to shew thyself approved unto God, a workman that needeth not to be ashamed.",
    "explanation": {
      "who": "Paul contrasting faithful teaching with quarrels about words and gangrene-like false teaching.",
      "what": "Diligent study and straight cutting of truth protect the church from error that upsets people's faith.",
      "when": "In chapter 2, amid soldier, athlete, and farmer metaphors for endurance.",
      "where": "To Timothy in Ephesus, surrounded by disputatious teachers.",
      "why": "To make careful Bible handling a mark of approved ministry.",
      "how": "Truth handled rightly builds; word-quarrels ruin hearers and spread like gangrene.",
      "spiritualTruth": "God approves workers who labour in his word with integrity.",
      "pointsToJesus": "The word of truth centres on Jesus, crucified and risen, remembered always.",
      "cultureToday": "Careful reading still beats confident misquotation in a social-media age."
    }
  },
  {
    "id": "nt-2-timothy-05",
    "book": "2 Timothy",
    "testament": "new",
    "reference": "2 Timothy 1:5",
    "category": "Sincere Faith",
    "difficulty": "champion",
    "prompt": "Paul recalls Timothy's sincere faith, which dwelt first in which two women?",
    "choices": [
      "Mary and Martha",
      "His grandmother Lois and his mother Eunice",
      "Priscilla and Aquila",
      "Phoebe and Lydia"
    ],
    "correctIndex": 1,
    "verse": "When I call to remembrance the unfeigned faith that is in thee, which dwelt first in thy grandmother Lois.",
    "explanation": {
      "who": "Paul thanking God for Timothy, remembering his tears and longing to see him.",
      "what": "Faith was transmitted through grandmother and mother before Timothy's public ministry began.",
      "when": "At the letter's opening, Paul's final correspondence around AD 66-67.",
      "where": "Timothy's roots were in Lystra, in a mixed Jewish-Greek family.",
      "why": "To honour the quiet, generational transmission of faith behind public ministry.",
      "how": "Childhood knowledge of sacred writings, nurtured at home, prepared Timothy for salvation and service.",
      "spiritualTruth": "Grandparents and parents shape faith more than platforms do.",
      "pointsToJesus": "Lois and Eunice pointed Timothy to Christ long before Paul commissioned him.",
      "cultureToday": "Investing faith in children today still echoes for generations."
    }
  },
  // ----- Titus -----
  {
    "id": "nt-titus-01",
    "book": "Titus",
    "testament": "new",
    "reference": "Titus 2:11-12",
    "category": "Grace Trains Us",
    "difficulty": "foundation",
    "prompt": "Paul says the grace of God has appeared, bringing salvation for all people, training us to renounce ungodliness and live how?",
    "choices": [
      "However we please",
      "Self-controlled, upright, and godly lives in the present age",
      "In fear of judgment only",
      "Apart from society"
    ],
    "correctIndex": 1,
    "verse": "For the grace of God that bringeth salvation hath appeared to all men.",
    "explanation": {
      "who": "Paul instructing Titus on teaching sound doctrine to older and younger men and women in Crete.",
      "what": "Grace is a teacher: it trains believers while waiting for the blessed hope, Christ's appearing.",
      "when": "Written around AD 62-64 to Titus organising churches on Crete.",
      "where": "On the island of Crete, known for lying and laziness in Paul's blunt quote.",
      "why": "To show grace produces godliness, refuting both legalism and licence.",
      "how": "Christ gave himself to redeem and purify a people zealous for good works.",
      "spiritualTruth": "Grace that does not train us has not been understood.",
      "pointsToJesus": "Jesus is our great God and Saviour whose appearing we await.",
      "cultureToday": "Grace-shaped ethics still answer a culture split between shame and licence."
    }
  },
  {
    "id": "nt-titus-02",
    "book": "Titus",
    "testament": "new",
    "reference": "Titus 3:5",
    "category": "Washing of Regeneration",
    "difficulty": "disciple",
    "prompt": "Paul says God saved us not because of works done in righteousness, but according to his mercy, by what?",
    "choices": [
      "Our charitable deeds",
      "Religious ancestry",
      "Moral improvement",
      "The washing of regeneration and renewal of the Holy Spirit"
    ],
    "correctIndex": 3,
    "verse": "Not by works of righteousness which we have done, but according to his mercy he saved us.",
    "explanation": {
      "who": "Paul reminding Cretan believers of their former foolish, disobedient, enslaved life.",
      "what": "God's kindness and love appeared; justified by grace, believers become heirs of eternal life.",
      "when": "In chapter 3, closing instructions on submission and good works.",
      "where": "To churches on Crete surrounded by a rough reputation.",
      "why": "To root salvation wholly in mercy so good works flow from gratitude.",
      "how": "Regeneration and renewal by the Spirit, poured out through Jesus Christ, remake the person.",
      "spiritualTruth": "New birth is God's merciful work, not our righteous achievement.",
      "pointsToJesus": "Jesus Christ is the Saviour through whom the Spirit is poured out richly.",
      "cultureToday": "People tired of self-improvement need regeneration, not renovation."
    }
  },
  {
    "id": "nt-titus-03",
    "book": "Titus",
    "testament": "new",
    "reference": "Titus 1:5-9",
    "category": "Elders in Crete",
    "difficulty": "disciple",
    "prompt": "Paul left Titus in Crete to put what remained in order and appoint what in every town?",
    "choices": [
      "Elders",
      "Tax collectors",
      "Temple priests",
      "Roman officials"
    ],
    "correctIndex": 0,
    "verse": "For this cause left I thee in Crete, that thou shouldest set in order the things that are wanting.",
    "explanation": {
      "who": "Paul commissioning Titus, his true child in a common faith, to organise young churches.",
      "what": "Elders must be blameless, hospitable, self-controlled, holding firm to the trustworthy word to refute error.",
      "when": "At the letter's opening, around AD 62-64.",
      "where": "Across towns on the island of Crete in the Mediterranean.",
      "why": "To establish orderly, doctrinally sound leadership in new congregations.",
      "how": "Character plus sound teaching qualifies elders to exhort and rebuke those who contradict.",
      "spiritualTruth": "Church planting includes appointing shepherds, not only gathering crowds.",
      "pointsToJesus": "Elders guard the gospel of Jesus against empty talkers and deceivers.",
      "cultureToday": "New churches today still need order and qualified leaders to thrive."
    }
  },
  {
    "id": "nt-titus-04",
    "book": "Titus",
    "testament": "new",
    "reference": "Titus 2:7-8",
    "category": "Model of Good Works",
    "difficulty": "scholar",
    "prompt": "Paul tells Titus to show himself in all respects a model of good works, with integrity and sound speech that cannot be what?",
    "choices": [
      "Understood",
      "Questioned",
      "Condemned, so opponents have nothing evil to say",
      "Repeated"
    ],
    "correctIndex": 2,
    "verse": "In all things shewing thyself a pattern of good works.",
    "explanation": {
      "who": "Paul instructing Titus amid teaching for every age group and for bondservants.",
      "what": "A leader's life and speech adorn the doctrine of God our Saviour and silence slander.",
      "when": "In chapter 2, practical instruction for Cretan households.",
      "where": "On Crete, where false teachers upset whole families for shameful gain.",
      "why": "To make the leader's example the first curriculum of the church.",
      "how": "Integrity in teaching and conduct leaves opponents ashamed with nothing evil to report.",
      "spiritualTruth": "People believe the gospel they can see modelled.",
      "pointsToJesus": "Titus reflects Jesus, whose life and words were perfectly one.",
      "cultureToday": "Credibility today is still earned by congruence between message and life."
    }
  },
  {
    "id": "nt-titus-05",
    "book": "Titus",
    "testament": "new",
    "reference": "Titus 3:1-2",
    "category": "Ready for Good Work",
    "difficulty": "champion",
    "prompt": "Believers are to be submissive to rulers, obedient, ready for every good work, and to speak evil of whom?",
    "choices": [
      "Only their enemies",
      "False teachers only",
      "No one, showing perfect courtesy toward all people",
      "Roman officials"
    ],
    "correctIndex": 2,
    "verse": "To speak evil of no man, to be no brawlers, but gentle, shewing all meekness unto all men.",
    "explanation": {
      "who": "Paul reminding Cretans of civic duties and gentle conduct toward everyone.",
      "what": "Remembering their own former malice and God's mercy produces courtesy instead of quarrelling.",
      "when": "In chapter 3, final exhortations before personal greetings.",
      "where": "On Crete, under Roman rule, among neighbours watching Christian conduct.",
      "why": "To make believers exemplary citizens and neighbours, not brawlers.",
      "how": "Mercy received softens speech; readiness for good work replaces readiness for argument.",
      "spiritualTruth": "Gentleness toward all people is a mark of regenerated hearts.",
      "pointsToJesus": "Jesus showed perfect courtesy even to opponents, our pattern.",
      "cultureToday": "Online discourse today desperately needs this no-evil-speaking rule."
    }
  },
  // ----- Philemon -----
  {
    "id": "nt-philemon-01",
    "book": "Philemon",
    "testament": "new",
    "reference": "Philemon 1:10-16",
    "category": "Onesimus",
    "difficulty": "foundation",
    "prompt": "Paul appeals to Philemon to receive back Onesimus, formerly a bondservant, now as what?",
    "choices": [
      "A beloved brother in the Lord",
      "A punished runaway",
      "A hired servant only",
      "A stranger"
    ],
    "correctIndex": 0,
    "verse": "Not now as a servant, but above a servant, a brother beloved.",
    "explanation": {
      "who": "Paul, a prisoner, writing to Philemon, Apphia, Archippus, and the church in their house.",
      "what": "Onesimus, converted through Paul in prison, returns with this letter; Paul offers to repay any debt himself.",
      "when": "Written around AD 60-62 from Paul's imprisonment, likely in Rome.",
      "where": "To Philemon's household church, probably in Colossae.",
      "why": "To reconcile master and runaway slave as brothers in Christ without coercion.",
      "how": "Paul appeals on the basis of love rather than command, charging Onesimus's debt to his own account.",
      "spiritualTruth": "The gospel redefines every relationship, including master and slave, into brotherhood.",
      "pointsToJesus": "Paul's intercession pictures Christ, who pays our debt and reconciles us to the Father.",
      "cultureToday": "Forgiveness and restored dignity still test whether faith changes social relations."
    }
  },
  {
    "id": "nt-philemon-02",
    "book": "Philemon",
    "testament": "new",
    "reference": "Philemon 1:7",
    "category": "Refreshing the Saints",
    "difficulty": "disciple",
    "prompt": "Paul thanks God for Philemon's love because the hearts of the saints have been what through him?",
    "choices": [
      "Burdened",
      "Divided",
      "Ignored",
      "Refreshed"
    ],
    "correctIndex": 3,
    "verse": "For we have great joy and consolation in thy love, because the bowels of the saints are refreshed by thee, brother.",
    "explanation": {
      "who": "Paul opening a delicate appeal with genuine thanksgiving for Philemon's faith and love.",
      "what": "Philemon's hospitality and generosity refreshed believers, giving Paul confidence to ask a hard favour.",
      "when": "At the letter's opening, around AD 60-62.",
      "where": "In Philemon's home, host to a house church.",
      "why": "To affirm proven love before requesting its costly extension to Onesimus.",
      "how": "Gratitude and confidence in a brother's character prepare the way for reconciliation.",
      "spiritualTruth": "Refreshing others is a ministry every believer can practise.",
      "pointsToJesus": "Philemon's love reflects Jesus, who refreshes weary souls.",
      "cultureToday": "Hospitality today still refreshes saints and builds trust for hard conversations."
    }
  },
  {
    "id": "nt-philemon-03",
    "book": "Philemon",
    "testament": "new",
    "reference": "Philemon 1:18-19",
    "category": "Charge It to Me",
    "difficulty": "disciple",
    "prompt": "If Onesimus has wronged Philemon or owes him anything, Paul says to do what?",
    "choices": [
      "Collect it from Onesimus's family",
      "Charge that to Paul's account; he will repay it",
      "Forget the letter",
      "Send Onesimus to prison"
    ],
    "correctIndex": 1,
    "verse": "If he hath wronged thee, or oweth thee ought, put that on mine account.",
    "explanation": {
      "who": "Paul writing in his own hand as guarantee, reminding Philemon he owes Paul even his own self.",
      "what": "Paul absorbs the financial cost of reconciliation so forgiveness faces no material obstacle.",
      "when": "In the heart of the appeal, from Paul's imprisonment.",
      "where": "Between Rome and Colossae, carried by Onesimus himself.",
      "why": "To remove every excuse and model costly peacemaking.",
      "how": "Love pays debts it did not incur to restore relationships it did not break.",
      "spiritualTruth": "Reconciliation often requires someone to absorb a real cost.",
      "pointsToJesus": "Paul mirrors Christ, who bore our debt to reconcile us to God.",
      "cultureToday": "Mediators today still sometimes pay, literally or figuratively, to make peace."
    }
  },
  {
    "id": "nt-philemon-04",
    "book": "Philemon",
    "testament": "new",
    "reference": "Philemon 1:8-9",
    "category": "Appeal, Not Command",
    "difficulty": "scholar",
    "prompt": "Though Paul could command Philemon in Christ, he prefers to appeal on the basis of what?",
    "choices": [
      "His apostolic salary",
      "Love, as an old man and prisoner for Christ Jesus",
      "Roman law",
      "Threat of discipline"
    ],
    "correctIndex": 1,
    "verse": "Yet for love's sake I rather beseech thee, being such an one as Paul the aged.",
    "explanation": {
      "who": "Paul choosing persuasion over authority in a matter of forgiveness and manumission-like restoration.",
      "what": "Paul wants Philemon's goodness to be voluntary, not compelled, so he appeals as aged prisoner.",
      "when": "In the appeal's introduction, around AD 60-62.",
      "where": "From prison to a house-church host in Colossae.",
      "why": "To honour free, loving obedience over forced compliance in the church.",
      "how": "Authority restrained by love produces genuine reconciliation rather than resentment.",
      "spiritualTruth": "God himself appeals to hearts rather than merely coercing behaviour.",
      "pointsToJesus": "Paul follows Jesus, who invites rather than crushes those he calls.",
      "cultureToday": "Leaders today still gain more by appeal than by pulling rank."
    }
  },
  {
    "id": "nt-philemon-05",
    "book": "Philemon",
    "testament": "new",
    "reference": "Philemon 1:22",
    "category": "Prepare a Guest Room",
    "difficulty": "champion",
    "prompt": "Paul asks Philemon to prepare what, hoping through their prayers to be granted to them?",
    "choices": [
      "A prison cell",
      "A banquet for officials",
      "A ship to Rome",
      "A guest room"
    ],
    "correctIndex": 3,
    "verse": "But withal prepare me also a lodging: for I trust that through your prayers I shall be given unto you.",
    "explanation": {
      "who": "Paul closing with greetings from fellow prisoners and workers, including Epaphras and Mark.",
      "what": "Confident of release through prayer, Paul plans a visit that will also verify Onesimus's reception.",
      "when": "At the letter's close, around AD 60-62.",
      "where": "From imprisonment toward Philemon's home in Colossae.",
      "why": "To encourage prayer, expect release, and gently ensure accountability for reconciliation.",
      "how": "Hope of a face-to-face visit reinforces the appeal without threats.",
      "spiritualTruth": "Prayer for prisoners and expectation of reunion sustain hope.",
      "pointsToJesus": "Paul's hope rests on Christ, whose grace closes the letter.",
      "cultureToday": "Visiting and accountability still help reconciliation last."
    }
  },
];

// ===== Exports =====
/** Alias matching the question-bank index import name. */
export const actsPaulQuestions = NT_ACTS_PAUL_QUESTIONS;
export default NT_ACTS_PAUL_QUESTIONS;
