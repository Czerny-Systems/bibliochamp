/**
 * Purpose: Bibliochamp Old Testament question bank — Pentateuch (Genesis-Deuteronomy).
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { Question } from "../../domain/types";
// ===== Core Logic =====
export const pentateuchQuestions: Question[] = [
  {
    "id": "gen-image-of-god",
    "book": "Genesis",
    "testament": "old",
    "reference": "Genesis 1:26-27",
    "category": "Creation",
    "difficulty": "foundation",
    "prompt": "In whose image does Genesis say humankind was created?",
    "choices": [
      "The angels",
      "God",
      "The earth",
      "The animals"
    ],
    "correctIndex": 1,
    "verse": "God created man in his own image, in the image of God created he him. (Genesis 1:27)",
    "explanation": {
      "who": "God the Creator, speaking in the plural, made Adam and Eve.",
      "what": "Humanity was made to bear God's image and rule creation under Him.",
      "when": "On the sixth day of creation, before the Sabbath rest.",
      "where": "In the newly formed world, soon centred on Eden.",
      "why": "It gives every person dignity and a royal vocation.",
      "how": "By God's word and blessing, male and female together.",
      "spiritualTruth": "Human worth is received from God, not earned by usefulness.",
      "pointsToJesus": "Jesus is the perfect image of God, restoring marred image-bearers.",
      "cultureToday": "Treat every neighbour, opponent and stranger as bearing God's image."
    }
  },
  {
    "id": "gen-rainbow-covenant",
    "book": "Genesis",
    "testament": "old",
    "reference": "Genesis 9:12-17",
    "category": "Covenant",
    "difficulty": "foundation",
    "prompt": "What sign did God give Noah that He would never again destroy all life by a flood?",
    "choices": [
      "A dove",
      "An olive branch",
      "A rainbow in the clouds",
      "A pillar of fire"
    ],
    "correctIndex": 2,
    "verse": "I do set my bow in the cloud, and it shall be for a token of the covenant. (Genesis 9:13)",
    "explanation": {
      "who": "God spoke to Noah and his sons after the flood.",
      "what": "God covenanted with every living creature and set His bow in the cloud.",
      "when": "After Noah left the ark and offered sacrifices.",
      "where": "On the mountains of Ararat, in a washed and renewed world.",
      "why": "To assure humanity that judgment would not again come by universal flood.",
      "how": "The sign appears whenever clouds gather, recalling God's promise.",
      "spiritualTruth": "God's mercy restrains judgment and sustains ordinary life.",
      "pointsToJesus": "The covenant points to Christ, through whom God reconciles all things.",
      "cultureToday": "Receive rain, seasons and daily bread as gifts of God's patience."
    }
  },
  {
    "id": "gen-abraham-stars",
    "book": "Genesis",
    "testament": "old",
    "reference": "Genesis 15:5-6",
    "category": "Covenant",
    "difficulty": "disciple",
    "prompt": "When God promised Abraham descendants as numerous as the stars, how did Abraham respond?",
    "choices": [
      "He believed God, and it was counted to him as righteousness",
      "He demanded a sign from an angel",
      "He laughed and turned away",
      "He offered Ishmael as his heir instead"
    ],
    "correctIndex": 0,
    "verse": "And he believed in the LORD; and he counted it to him for righteousness. (Genesis 15:6)",
    "explanation": {
      "who": "Abram, later Abraham, was childless and ageing with Sarai.",
      "what": "God promised innumerable offspring and Abram trusted His word.",
      "when": "Years after leaving Haran, before Isaac was born.",
      "where": "Outside his tent under the night sky in Canaan.",
      "why": "God was founding a people through whom all nations would be blessed.",
      "how": "Faith rested on God's promise, not on visible evidence.",
      "spiritualTruth": "Righteousness comes by trusting God's promise, not by self-effort.",
      "pointsToJesus": "Paul cites this for justification by faith fulfilled in Jesus.",
      "cultureToday": "Trust God's promises when circumstances seem to contradict them."
    }
  },
  {
    "id": "gen-jacob-israel",
    "book": "Genesis",
    "testament": "old",
    "reference": "Genesis 32:24-30",
    "category": "Patriarchs",
    "difficulty": "disciple",
    "prompt": "What new name was Jacob given after wrestling until daybreak?",
    "choices": [
      "Edom",
      "Bethel",
      "Peniel",
      "Israel"
    ],
    "correctIndex": 3,
    "verse": "Thy name shall be called no more Jacob, but Israel. (Genesis 32:28)",
    "explanation": {
      "who": "Jacob, returning home in fear of Esau, wrestled with a mysterious man.",
      "what": "Jacob clung on for a blessing and received the name Israel.",
      "when": "The night before meeting Esau after twenty years away.",
      "where": "At the ford of the Jabbok river.",
      "why": "God was reshaping a deceiver into the father of His covenant people.",
      "how": "Jacob prevailed by clinging, though his hip was struck and he limped.",
      "spiritualTruth": "God transforms identity through humbling encounters with Himself.",
      "pointsToJesus": "Israel's true representative is Jesus, who wrestled in prayer and prevailed.",
      "cultureToday": "Bring your fears to God honestly and cling to Him for blessing."
    }
  },
  {
    "id": "gen-joseph-forgives",
    "book": "Genesis",
    "testament": "old",
    "reference": "Genesis 50:20",
    "category": "Patriarchs",
    "difficulty": "scholar",
    "prompt": "How did Joseph interpret his brothers' betrayal when he forgave them in Egypt?",
    "choices": [
      "As proof that dreams never come true",
      "As evil meant by them but used by God for good, to save many lives",
      "As a debt they must repay with slavery",
      "As a reason to leave Egypt at once"
    ],
    "correctIndex": 1,
    "verse": "Ye thought evil against me; but God meant it unto good. (Genesis 50:20)",
    "explanation": {
      "who": "Joseph spoke to the brothers who had sold him into slavery.",
      "what": "He forgave them, seeing God's providence behind their evil act.",
      "when": "After Jacob's death, when his brothers feared revenge.",
      "where": "In Egypt, where Joseph governed food during famine.",
      "why": "God preserved Jacob's family and many others through Joseph's rise.",
      "how": "Forgiveness rested on trusting God's sovereign, redemptive purpose.",
      "spiritualTruth": "God can weave even betrayal into His saving plan without excusing evil.",
      "pointsToJesus": "Joseph prefigures Jesus, rejected by His brothers yet saving them.",
      "cultureToday": "Forgive those who harmed you, trusting God to redeem the story."
    }
  },
  {
    "id": "exo-burning-bush",
    "book": "Exodus",
    "testament": "old",
    "reference": "Exodus 3:1-14",
    "category": "Exodus",
    "difficulty": "foundation",
    "prompt": "From what did God call Moses on Mount Horeb?",
    "choices": [
      "A whirlwind",
      "A still small voice in a cave",
      "A bush that burned without being consumed",
      "A cloud over the tabernacle"
    ],
    "correctIndex": 2,
    "verse": "The bush burned with fire, and the bush was not consumed. (Exodus 3:2)",
    "explanation": {
      "who": "Moses, an exiled shepherd, met the angel of the LORD in flame.",
      "what": "God revealed His name, I AM, and commissioned Moses to free Israel.",
      "when": "After forty years in Midian, before the plagues on Egypt.",
      "where": "At Mount Horeb, also called Sinai, in the wilderness.",
      "why": "God had heard Israel's groaning under slavery in Egypt.",
      "how": "Holy ground required removed shoes; God's presence was both near and awesome.",
      "spiritualTruth": "God sees oppression and personally comes down to deliver.",
      "pointsToJesus": "Jesus takes the name I AM for Himself in John's Gospel.",
      "cultureToday": "Pay attention to God's call in ordinary work and go where He sends."
    }
  },
  {
    "id": "exo-passover-lamb",
    "book": "Exodus",
    "testament": "old",
    "reference": "Exodus 12:1-13",
    "category": "Exodus",
    "difficulty": "foundation",
    "prompt": "What protected Israelite households on the night of the final plague in Egypt?",
    "choices": [
      "The blood of a lamb on the doorposts and lintel",
      "A red cord in the window",
      "Ashes on their foreheads",
      "Staying inside the tabernacle"
    ],
    "correctIndex": 0,
    "verse": "When I see the blood, I will pass over you. (Exodus 12:13)",
    "explanation": {
      "who": "Israelite families in Egypt obeyed God's instructions through Moses.",
      "what": "They slaughtered an unblemished lamb and marked their doors with its blood.",
      "when": "On the night God struck Egypt's firstborn, before the Exodus.",
      "where": "In Goshen and wherever Israel lived in Egypt.",
      "why": "Judgment on Egypt's gods and Pharaoh would pass over marked homes.",
      "how": "They ate in haste, dressed for departure, trusting God's word.",
      "spiritualTruth": "Salvation comes through a substitute whose blood shelters God's people.",
      "pointsToJesus": "Jesus is the Lamb of God whose blood delivers from death.",
      "cultureToday": "Rest in Christ's finished sacrifice rather than your own record."
    }
  },
  {
    "id": "exo-ten-commandments",
    "book": "Exodus",
    "testament": "old",
    "reference": "Exodus 20:1-17",
    "category": "Law",
    "difficulty": "disciple",
    "prompt": "What reason does the fourth commandment give in Exodus for keeping the Sabbath?",
    "choices": [
      "Israel was once enslaved in Egypt",
      "The land needs rest every seventh year",
      "Priests must offer double sacrifices",
      "God made heaven and earth in six days and rested on the seventh"
    ],
    "correctIndex": 3,
    "verse": "For in six days the LORD made heaven and earth... and rested the seventh day. (Exodus 20:11)",
    "explanation": {
      "who": "God spoke to Israel through Moses at Sinai.",
      "what": "The Ten Commandments ordered love for God and neighbour.",
      "when": "Shortly after the Exodus, before entering the promised land.",
      "where": "At Mount Sinai in the wilderness.",
      "why": "A redeemed people needed a holy pattern for life with God.",
      "how": "Sabbath rest imitates God's own rest after creation.",
      "spiritualTruth": "Rest is a gift and act of trust, not laziness.",
      "pointsToJesus": "Jesus, Lord of the Sabbath, gives true rest to the weary.",
      "cultureToday": "Build real weekly rest and worship into a hurried schedule."
    }
  },
  {
    "id": "exo-golden-calf",
    "book": "Exodus",
    "testament": "old",
    "reference": "Exodus 32:1-35",
    "category": "Idolatry",
    "difficulty": "disciple",
    "prompt": "While Moses was on Mount Sinai, what did Aaron make for the people?",
    "choices": [
      "A bronze serpent",
      "A golden calf",
      "A silver idol of Baal",
      "An altar of uncut stones only"
    ],
    "correctIndex": 1,
    "verse": "And he made it a molten calf: and they said, These be thy gods, O Israel. (Exodus 32:4)",
    "explanation": {
      "who": "Aaron yielded to the impatient crowd while Moses delayed on the mountain.",
      "what": "Israel worshipped a golden calf and credited it with the Exodus.",
      "when": "Weeks after the covenant at Sinai was given.",
      "where": "At the foot of Mount Sinai.",
      "why": "Fear and impatience turned a redeemed people toward visible idols.",
      "how": "Aaron collected gold earrings and fashioned the calf with a tool.",
      "spiritualTruth": "Idolatry rewrites God's saving acts and credits them to created things.",
      "pointsToJesus": "Jesus refused every idolatrous shortcut and worshipped the Father alone.",
      "cultureToday": "Resist impatience that trades trust in God for controllable substitutes."
    }
  },
  {
    "id": "exo-bezalel",
    "book": "Exodus",
    "testament": "old",
    "reference": "Exodus 31:1-5",
    "category": "Tabernacle",
    "difficulty": "champion",
    "prompt": "Whom did God fill with His Spirit to design and craft the tabernacle furnishings?",
    "choices": [
      "Hur",
      "Eleazar",
      "Bezalel son of Uri",
      "Ithamar"
    ],
    "correctIndex": 2,
    "verse": "I have filled him with the spirit of God, in wisdom, and in understanding. (Exodus 31:3)",
    "explanation": {
      "who": "Bezalel of Judah, assisted by Oholiab of Dan.",
      "what": "God gifted craftsmen to build the tabernacle exactly as commanded.",
      "when": "Before construction began in the wilderness.",
      "where": "In Israel's camp at Mount Sinai.",
      "why": "God's dwelling among Israel required beauty, skill and holiness.",
      "how": "The Spirit empowered wisdom in metal, stone, wood and fabric work.",
      "spiritualTruth": "Ordinary craftsmanship can be Spirit-filled service to God.",
      "pointsToJesus": "The tabernacle foreshadows Jesus, God dwelling among us in flesh.",
      "cultureToday": "Offer your skills, trades and creativity to God with excellence."
    }
  },
  {
    "id": "lev-holy",
    "book": "Leviticus",
    "testament": "old",
    "reference": "Leviticus 19:2",
    "category": "Holiness",
    "difficulty": "foundation",
    "prompt": "What is the repeated call that frames the laws in Leviticus 19?",
    "choices": [
      "Be holy, for I the LORD your God am holy",
      "Be strong and courageous",
      "Remember the Sabbath day",
      "You shall have no other gods"
    ],
    "correctIndex": 0,
    "verse": "Ye shall be holy: for I the LORD your God am holy. (Leviticus 19:2)",
    "explanation": {
      "who": "God addressed the whole congregation of Israel through Moses.",
      "what": "Everyday laws on family, work, honesty and worship flow from God's holiness.",
      "when": "During Israel's encampment at Sinai after the Exodus.",
      "where": "In the wilderness, preparing for life in Canaan.",
      "why": "A holy God was forming a distinct, holy people.",
      "how": "Holiness showed in leaving gleanings for the poor and loving neighbours.",
      "spiritualTruth": "Holiness is whole-life likeness to God, not ritual alone.",
      "pointsToJesus": "Peter quotes this call to Christians sanctified by Jesus.",
      "cultureToday": "Let God's character shape your money, speech and treatment of others."
    }
  },
  {
    "id": "lev-day-atonement",
    "book": "Leviticus",
    "testament": "old",
    "reference": "Leviticus 16:1-34",
    "category": "Sacrifice",
    "difficulty": "disciple",
    "prompt": "On the Day of Atonement, what happened to the goat chosen for Azazel, the scapegoat?",
    "choices": [
      "It was burned outside the camp",
      "It was offered on the bronze altar",
      "It was given to the poor",
      "The high priest confessed Israel's sins over it and sent it into the wilderness"
    ],
    "correctIndex": 3,
    "verse": "The goat shall bear upon him all their iniquities unto a land not inhabited. (Leviticus 16:22)",
    "explanation": {
      "who": "Aaron the high priest acted for himself, his house and all Israel.",
      "what": "One goat was sacrificed; the other carried confessed sins away.",
      "when": "Once each year, on the tenth day of the seventh month.",
      "where": "At the tabernacle, then out into the wilderness.",
      "why": "A holy God dwelling among sinners required atonement and cleansing.",
      "how": "Blood entered the Most Holy Place; the living goat removed sin visibly.",
      "spiritualTruth": "God both judges sin and provides a way for it to be carried away.",
      "pointsToJesus": "Jesus both died as sacrifice and bore our sins away.",
      "cultureToday": "Confess sin honestly and trust Christ to remove its guilt."
    }
  },
  {
    "id": "lev-love-neighbour",
    "book": "Leviticus",
    "testament": "old",
    "reference": "Leviticus 19:18",
    "category": "Law",
    "difficulty": "foundation",
    "prompt": "Which command in Leviticus 19 did Jesus pair with loving God as the greatest?",
    "choices": [
      "Honour your father and mother",
      "Love your neighbour as yourself",
      "Do not steal",
      "Keep the feasts of the LORD"
    ],
    "correctIndex": 1,
    "verse": "Thou shalt love thy neighbour as thyself: I am the LORD. (Leviticus 19:18)",
    "explanation": {
      "who": "God commanded Israel not to take vengeance or bear grudges.",
      "what": "Love of neighbour summed up the law's social demands.",
      "when": "Given at Sinai as part of the holiness code.",
      "where": "For Israel's life together in the promised land.",
      "why": "God's people must reflect His mercy in daily relationships.",
      "how": "Love was practical: fairness, honesty and care for the vulnerable.",
      "spiritualTruth": "True holiness is measured by love, not only by ritual.",
      "pointsToJesus": "Jesus embodies neighbour-love and commands it of His followers.",
      "cultureToday": "Choose one concrete act of love for a difficult neighbour today."
    }
  },
  {
    "id": "lev-jubilee",
    "book": "Leviticus",
    "testament": "old",
    "reference": "Leviticus 25:8-17",
    "category": "Law",
    "difficulty": "scholar",
    "prompt": "In the Year of Jubilee, proclaimed every fiftieth year, what happened to ancestral land?",
    "choices": [
      "It was given to the priests",
      "It was taxed double",
      "It returned to the family that originally owned it",
      "It was left unplanted forever"
    ],
    "correctIndex": 2,
    "verse": "Ye shall return every man unto his possession. (Leviticus 25:13)",
    "explanation": {
      "who": "Israelite families who had sold land through poverty received it back.",
      "what": "Debts were released, slaves freed and land restored in Jubilee.",
      "when": "Every fiftieth year, after seven cycles of seven years.",
      "where": "Throughout the land God gave Israel.",
      "why": "The land belonged to God, so poverty must not become permanent.",
      "how": "A trumpet on the Day of Atonement announced liberty across the land.",
      "spiritualTruth": "God builds mercy and fresh starts into His people's economics.",
      "pointsToJesus": "Jesus proclaimed the year of the Lord's favour in Luke 4.",
      "cultureToday": "Practise generosity that gives people genuine fresh starts."
    }
  },
  {
    "id": "lev-clean-animals",
    "book": "Leviticus",
    "testament": "old",
    "reference": "Leviticus 11:1-47",
    "category": "Holiness",
    "difficulty": "disciple",
    "prompt": "Which pair of marks made a land animal clean for Israel to eat?",
    "choices": [
      "A divided hoof and chewing the cud",
      "Horns and a long tail",
      "Scales and fins",
      "Wings and feathers"
    ],
    "correctIndex": 0,
    "verse": "Whatsoever parteth the hoof, and is clovenfooted, and cheweth the cud... that shall ye eat. (Leviticus 11:3)",
    "explanation": {
      "who": "God gave Moses and Aaron food laws for Israel.",
      "what": "Clean and unclean animals taught discernment in daily life.",
      "when": "At Sinai, before Israel entered Canaan.",
      "where": "For Israel's table in camp and later in the land.",
      "why": "A holy people learned distinction even in eating.",
      "how": "Both marks were required; one alone, as with the pig, was not enough.",
      "spiritualTruth": "God cares about ordinary habits, not only public worship.",
      "pointsToJesus": "Jesus declared all foods clean, fulfilling the law's teaching purpose.",
      "cultureToday": "Let daily choices, including food, be made with gratitude and self-control."
    }
  },
  {
    "id": "num-spies",
    "book": "Numbers",
    "testament": "old",
    "reference": "Numbers 13-14",
    "category": "Wilderness",
    "difficulty": "foundation",
    "prompt": "Of the twelve spies sent into Canaan, which two urged Israel to trust God and enter?",
    "choices": [
      "Moses and Aaron",
      "Joshua and Caleb",
      "Eleazar and Ithamar",
      "Korah and Dathan"
    ],
    "correctIndex": 1,
    "verse": "Caleb stilled the people... Let us go up at once, and possess it. (Numbers 13:30)",
    "explanation": {
      "who": "Twelve tribal leaders scouted Canaan; ten spread fear.",
      "what": "Joshua and Caleb trusted God's promise despite giants in the land.",
      "when": "About a year after leaving Egypt.",
      "where": "From Kadesh in the wilderness of Paran.",
      "why": "Unbelief, not enemy strength, barred that generation from Canaan.",
      "how": "The two tore their clothes and pleaded with the congregation.",
      "spiritualTruth": "Faith sees God's power as greater than visible obstacles.",
      "pointsToJesus": "Jesus, the greater Joshua, leads God's people into their inheritance.",
      "cultureToday": "When fear dominates the room, speak faith grounded in God's promises."
    }
  },
  {
    "id": "num-bronze-serpent",
    "book": "Numbers",
    "testament": "old",
    "reference": "Numbers 21:4-9",
    "category": "Wilderness",
    "difficulty": "disciple",
    "prompt": "When venomous serpents bit complaining Israel, what did Moses lift up for healing?",
    "choices": [
      "His staff with a lamb's blood",
      "A golden calf",
      "A bronze serpent on a pole",
      "The tablets of the law"
    ],
    "correctIndex": 2,
    "verse": "Moses made a serpent of brass, and put it upon a pole. (Numbers 21:9)",
    "explanation": {
      "who": "Moses interceded for Israel after they spoke against God and him.",
      "what": "Anyone bitten who looked at the bronze serpent lived.",
      "when": "During the wilderness journey, after Aaron's death.",
      "where": "On the way around Edom toward Moab.",
      "why": "Judgment exposed sin; God's provided remedy required trust.",
      "how": "Healing came by looking, not by medicine or merit.",
      "spiritualTruth": "God saves through a lifted-up sign received by faith.",
      "pointsToJesus": "Jesus said He would be lifted up like that serpent.",
      "cultureToday": "Look to the crucified Christ for healing from sin's poison."
    }
  },
  {
    "id": "num-balaam-donkey",
    "book": "Numbers",
    "testament": "old",
    "reference": "Numbers 22:21-35",
    "category": "Prophecy",
    "difficulty": "disciple",
    "prompt": "What unusual speaker rebuked Balaam on his way to curse Israel?",
    "choices": [
      "A raven",
      "A burning bush",
      "The angel's trumpet",
      "His donkey, whose mouth God opened"
    ],
    "correctIndex": 3,
    "verse": "The LORD opened the mouth of the ass, and she said unto Balaam, What have I done unto thee? (Numbers 22:28)",
    "explanation": {
      "who": "Balaam, a diviner hired by Balak king of Moab, rode to curse Israel.",
      "what": "His donkey saw the angel of the LORD and spoke when beaten.",
      "when": "Near the end of the wilderness years, east of the Jordan.",
      "where": "On the road through Moab's fields and vineyards.",
      "why": "God would bless Israel and blocked the curse Balaam wanted to sell.",
      "how": "The donkey turned aside three times before Balaam's eyes were opened.",
      "spiritualTruth": "God can use the lowliest creature to correct a proud man.",
      "pointsToJesus": "Balaam later blessed Israel and foresaw a star from Jacob, pointing to Christ.",
      "cultureToday": "Listen to correction, even when it comes from unexpected voices."
    }
  },
  {
    "id": "num-korah",
    "book": "Numbers",
    "testament": "old",
    "reference": "Numbers 16:1-35",
    "category": "Wilderness",
    "difficulty": "scholar",
    "prompt": "What happened to Korah, Dathan and Abiram when they rebelled against Moses and Aaron?",
    "choices": [
      "The earth opened and swallowed them and their households",
      "They were exiled to Midian",
      "Fire from heaven consumed only their offerings",
      "They were struck with leprosy"
    ],
    "correctIndex": 0,
    "verse": "The earth opened her mouth, and swallowed them up. (Numbers 16:32)",
    "explanation": {
      "who": "Korah the Levite and Reubenite leaders challenged God's chosen priesthood.",
      "what": "God vindicated Moses and Aaron by a dramatic judgment.",
      "when": "During the wilderness wandering after the spies' failure.",
      "where": "At Israel's camp, before the tabernacle.",
      "why": "Ambition dressed as equality threatened God's holy order.",
      "how": "Censers of incense tested whom God had chosen; the ground split.",
      "spiritualTruth": "God takes prideful rebellion against His appointed order seriously.",
      "pointsToJesus": "Jesus, God's chosen High Priest, was vindicated by resurrection.",
      "cultureToday": "Serve in the place God gives rather than grasping for status."
    }
  },
  {
    "id": "num-zelophehad",
    "book": "Numbers",
    "testament": "old",
    "reference": "Numbers 27:1-11",
    "category": "Law",
    "difficulty": "champion",
    "prompt": "What did the daughters of Zelophehad successfully ask Moses for?",
    "choices": [
      "Permission to offer sacrifices",
      "Their father's inheritance, since he had no sons",
      "Release from the census tax",
      "Land east of the Jordan"
    ],
    "correctIndex": 1,
    "verse": "Give unto us therefore a possession among the brethren of our father. (Numbers 27:4)",
    "explanation": {
      "who": "Mahlah, Noah, Hoglah, Milcah and Tirzah brought their case.",
      "what": "God ruled their claim just and set inheritance law for daughters.",
      "when": "Near the end of the wilderness years, before entering Canaan.",
      "where": "Before Moses, Eleazar and the congregation at the tabernacle door.",
      "why": "Their father's name and portion should not vanish for lack of sons.",
      "how": "Moses took the case to God rather than dismissing the women.",
      "spiritualTruth": "God hears the overlooked and His law makes room for justice.",
      "pointsToJesus": "Jesus consistently honoured women others dismissed.",
      "cultureToday": "Bring overlooked people's cases fairly before decision-makers."
    }
  },
  {
    "id": "deu-shema",
    "book": "Deuteronomy",
    "testament": "old",
    "reference": "Deuteronomy 6:4-9",
    "category": "Law",
    "difficulty": "foundation",
    "prompt": "The Shema begins, Hear, O Israel: the LORD our God is... what?",
    "choices": [
      "A consuming fire",
      "King of all the earth",
      "One LORD",
      "Slow to anger"
    ],
    "correctIndex": 2,
    "verse": "Hear, O Israel: The LORD our God is one LORD. (Deuteronomy 6:4)",
    "explanation": {
      "who": "Moses taught Israel before they entered Canaan.",
      "what": "Israel must love the one LORD with heart, soul and strength.",
      "when": "In Moses' final sermons east of the Jordan.",
      "where": "On the plains of Moab.",
      "why": "Surrounded by Canaanite idolatry, Israel needed undivided loyalty.",
      "how": "Parents were to teach God's words at home, on the road, morning and night.",
      "spiritualTruth": "Faith is wholehearted love, passed deliberately to children.",
      "pointsToJesus": "Jesus called this the first and greatest commandment.",
      "cultureToday": "Teach children God's word in everyday moments, not only at church."
    }
  },
  {
    "id": "deu-choose-life",
    "book": "Deuteronomy",
    "testament": "old",
    "reference": "Deuteronomy 30:19",
    "category": "Covenant",
    "difficulty": "disciple",
    "prompt": "In his farewell sermon, what choice did Moses urge Israel to make?",
    "choices": [
      "Between king and priest",
      "Between manna and meat",
      "Between Sinai and Zion",
      "Between life and death, blessing and cursing: choose life"
    ],
    "correctIndex": 3,
    "verse": "I have set before you life and death, blessing and cursing: therefore choose life. (Deuteronomy 30:19)",
    "explanation": {
      "who": "Moses addressed a new generation about to enter Canaan.",
      "what": "Obedience would bring life; idolatry would bring exile and death.",
      "when": "In his final days, after forty years of wandering.",
      "where": "On the plains of Moab across from Jericho.",
      "why": "Covenant renewal required a conscious, personal decision.",
      "how": "Heaven and earth were called as witnesses to the choice.",
      "spiritualTruth": "God sets real choices before people and pleads for life.",
      "pointsToJesus": "Jesus offers life abundantly to all who come to Him.",
      "cultureToday": "Make deliberate choices today that lead toward life and obedience."
    }
  },
  {
    "id": "deu-prophet-like-moses",
    "book": "Deuteronomy",
    "testament": "old",
    "reference": "Deuteronomy 18:15-19",
    "category": "Prophecy",
    "difficulty": "scholar",
    "prompt": "Whom did Moses promise God would raise up for Israel, like Moses himself?",
    "choices": [
      "A prophet from among their brothers, whose words they must hear",
      "A king from Judah's line only",
      "A priest from Aaron's house forever",
      "A judge in every tribe"
    ],
    "correctIndex": 0,
    "verse": "The LORD thy God will raise up unto thee a Prophet from the midst of thee. (Deuteronomy 18:15)",
    "explanation": {
      "who": "Moses spoke to Israel about future guidance after his death.",
      "what": "God would raise a prophet like Moses and put His words in his mouth.",
      "when": "In Moses' final sermons on the plains of Moab.",
      "where": "East of the Jordan, before crossing into Canaan.",
      "why": "Israel must not seek guidance from sorcery or the dead.",
      "how": "The true prophet would speak only what God commanded.",
      "spiritualTruth": "God guides His people by His word, not occult practices.",
      "pointsToJesus": "Peter and Stephen identify Jesus as this promised Prophet.",
      "cultureToday": "Test every spiritual voice by Scripture and follow Jesus' words."
    }
  },
  {
    "id": "deu-king-law",
    "book": "Deuteronomy",
    "testament": "old",
    "reference": "Deuteronomy 17:14-20",
    "category": "Kingship",
    "difficulty": "champion",
    "prompt": "What was Israel's future king commanded to write and read all his days?",
    "choices": [
      "A history of his wars",
      "A copy of God's law, kept with him",
      "The names of his wives",
      "A list of his horses and chariots"
    ],
    "correctIndex": 1,
    "verse": "He shall write him a copy of this law in a book... and he shall read therein all the days of his life. (Deuteronomy 17:18-19)",
    "explanation": {
      "who": "Moses foresaw Israel asking for a king like other nations.",
      "what": "The king must not multiply horses, wives or gold, but study the law.",
      "when": "Centuries before Saul, in Moses' farewell instruction.",
      "where": "For Israel's future life in the promised land.",
      "why": "Power easily corrupts; God's word must rule the ruler.",
      "how": "Priests would provide the scroll; the king copied it personally.",
      "spiritualTruth": "Leaders remain servants under God's authority.",
      "pointsToJesus": "Jesus is the perfect King who perfectly kept and fulfilled the law.",
      "cultureToday": "Leaders today should stay daily in Scripture and under accountability."
    }
  },
  {
    "id": "deu-moses-death",
    "book": "Deuteronomy",
    "testament": "old",
    "reference": "Deuteronomy 34:1-8",
    "category": "Patriarchs",
    "difficulty": "disciple",
    "prompt": "Where did Moses die after viewing the promised land?",
    "choices": [
      "On Mount Sinai",
      "In the valley of Achor",
      "On Mount Nebo in Moab",
      "At Kadesh Barnea"
    ],
    "correctIndex": 2,
    "verse": "So Moses the servant of the LORD died there in the land of Moab. (Deuteronomy 34:5)",
    "explanation": {
      "who": "Moses, aged one hundred and twenty, climbed Nebo at God's command.",
      "what": "He saw Canaan from afar but did not enter, because of earlier disobedience.",
      "when": "At the end of the forty wilderness years.",
      "where": "On Mount Nebo, opposite Jericho.",
      "why": "Leadership passed to Joshua; God's promise outlived Moses.",
      "how": "God buried Moses in an unknown grave and Israel mourned thirty days.",
      "spiritualTruth": "Even great servants finish; God's purposes continue.",
      "pointsToJesus": "Moses later appeared with Jesus at the Transfiguration in glory.",
      "cultureToday": "Serve faithfully and hand over work graciously when your season ends."
    }
  }
];
