/**
 * Purpose: Bibliochamp Old Testament question bank — History (Joshua-Esther).
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { Question } from "../../domain/types";
// ===== Core Logic =====
export const historyQuestions: Question[] = [
  {
    "id": "jos-jericho",
    "book": "Joshua",
    "testament": "old",
    "reference": "Joshua 6:1-20",
    "category": "Conquest",
    "difficulty": "foundation",
    "prompt": "How did Jericho's walls fall when Israel first entered Canaan?",
    "choices": [
      "After Israel marched around the city and shouted at God's command",
      "After battering rams breached the gate",
      "After an earthquake during a siege of many months",
      "After Rahab opened the gates at night"
    ],
    "correctIndex": 0,
    "verse": "The people shouted with a great shout, that the wall fell down flat. (Joshua 6:20)",
    "explanation": {
      "who": "Joshua led Israel, with priests carrying the ark of the covenant.",
      "what": "Seven days of marching, trumpets and a shout brought the walls down.",
      "when": "At the start of the conquest, after crossing the Jordan.",
      "where": "Around Jericho, the first fortified city in Canaan.",
      "why": "God showed victory comes by obedience and faith, not siege craft.",
      "how": "Armed men, priests and the ark circled once daily, seven times on day seven.",
      "spiritualTruth": "God's strange commands test trust before they reveal power.",
      "pointsToJesus": "Hebrews credits faith; Jesus wins victory by apparent weakness at the cross.",
      "cultureToday": "Obey God's word even when His method looks unimpressive."
    }
  },
  {
    "id": "jos-rahab",
    "book": "Joshua",
    "testament": "old",
    "reference": "Joshua 2:1-21",
    "category": "Conquest",
    "difficulty": "disciple",
    "prompt": "What sign marked Rahab's house so she and her family would be spared?",
    "choices": [
      "A lamb's blood on the door",
      "A scarlet cord tied in her window",
      "A white flag on the roof",
      "A lamp burning all night"
    ],
    "correctIndex": 1,
    "verse": "Thou shalt bind this line of scarlet thread in the window. (Joshua 2:18)",
    "explanation": {
      "who": "Rahab, a Canaanite prostitute in Jericho, hid Israel's two spies.",
      "what": "She confessed faith in Israel's God and asked mercy for her household.",
      "when": "Just before the conquest began.",
      "where": "In her house built into Jericho's city wall.",
      "why": "She believed reports of God's acts and sided with His people.",
      "how": "She lowered the spies by rope and tied the scarlet cord as agreed.",
      "spiritualTruth": "God saves outsiders who trust Him, whatever their past.",
      "pointsToJesus": "Rahab appears in Jesus' genealogy in Matthew 1.",
      "cultureToday": "Never assume someone's past puts them beyond God's mercy."
    }
  },
  {
    "id": "jos-achan",
    "book": "Joshua",
    "testament": "old",
    "reference": "Joshua 7:1-26",
    "category": "Conquest",
    "difficulty": "disciple",
    "prompt": "Why was Israel defeated at Ai after the victory at Jericho?",
    "choices": [
      "Joshua forgot to consult the priests",
      "Their swords had been left at Gilgal",
      "Achan had secretly taken devoted things from Jericho",
      "The Jordan flooded their camp"
    ],
    "correctIndex": 2,
    "verse": "Israel hath sinned... they have even taken of the accursed thing. (Joshua 7:11)",
    "explanation": {
      "who": "Achan of Judah stole a Babylonian garment, silver and gold.",
      "what": "Hidden sin brought defeat and thirty-six Israelite deaths at Ai.",
      "when": "Immediately after Jericho fell.",
      "where": "At Ai, then judgment in the Valley of Achor.",
      "why": "God's holiness meant devoted spoil could not be pocketed.",
      "how": "Lots identified Achan; he confessed and was stoned with his household goods.",
      "spiritualTruth": "Private sin has public consequences for God's people.",
      "pointsToJesus": "Jesus bore the curse so hidden sinners could be forgiven.",
      "cultureToday": "Confess secret sin quickly before it harms others."
    }
  },
  {
    "id": "jos-sun-gibeon",
    "book": "Joshua",
    "testament": "old",
    "reference": "Joshua 10:12-14",
    "category": "Conquest",
    "difficulty": "scholar",
    "prompt": "At Gibeon, what did Joshua ask God to do so Israel could finish the battle?",
    "choices": [
      "Send hailstones only",
      "Dry up the Jordan again",
      "Make the enemy blind",
      "Make the sun stand still over Gibeon and the moon over Aijalon"
    ],
    "correctIndex": 3,
    "verse": "Sun, stand thou still upon Gibeon; and thou, Moon, in the valley of Ajalon. (Joshua 10:12)",
    "explanation": {
      "who": "Joshua prayed publicly while fighting five Amorite kings.",
      "what": "God prolonged the day and also hurled hailstones on the fleeing enemy.",
      "when": "During the southern campaign after Gibeon's treaty.",
      "where": "At Gibeon and the valley of Aijalon.",
      "why": "Israel was defending Gibeon, bound by oath to protect it.",
      "how": "Joshua spoke in faith; Scripture says the LORD hearkened to a man's voice.",
      "spiritualTruth": "God fights for His people and hears bold prayer.",
      "pointsToJesus": "Creation itself obeyed Jesus, who calmed storms with a word.",
      "cultureToday": "Pray boldly for God's purposes, not only for comfort."
    }
  },
  {
    "id": "jos-choose",
    "book": "Joshua",
    "testament": "old",
    "reference": "Joshua 24:14-15",
    "category": "Covenant",
    "difficulty": "foundation",
    "prompt": "In his farewell at Shechem, what declaration did Joshua make for his household?",
    "choices": [
      "We will serve the gods of Egypt",
      "As for me and my house, we will serve the LORD",
      "We will follow the king of Shechem",
      "We will return to the wilderness"
    ],
    "correctIndex": 1,
    "verse": "As for me and my house, we will serve the LORD. (Joshua 24:15)",
    "explanation": {
      "who": "Aged Joshua gathered Israel's tribes to renew the covenant.",
      "what": "He recounted God's acts and called Israel to choose whom to serve.",
      "when": "At the end of Joshua's life, after the land was allotted.",
      "where": "At Shechem, between Mount Ebal and Mount Gerizim.",
      "why": "Prosperity in the land tempted Israel toward Canaanite gods.",
      "how": "Joshua led by personal example before demanding Israel's decision.",
      "spiritualTruth": "Faith must be chosen afresh by every generation.",
      "pointsToJesus": "Jesus likewise asks disciples to choose Him above all rivals.",
      "cultureToday": "Lead your household in worship by example, not only instruction."
    }
  },
  {
    "id": "jdg-deborah",
    "book": "Judges",
    "testament": "old",
    "reference": "Judges 4:1-16",
    "category": "Judges",
    "difficulty": "disciple",
    "prompt": "Which prophetess and judge summoned Barak to fight Sisera's army?",
    "choices": [
      "Jael",
      "Miriam",
      "Deborah",
      "Hannah"
    ],
    "correctIndex": 2,
    "verse": "Deborah, a prophetess... she judged Israel at that time. (Judges 4:4)",
    "explanation": {
      "who": "Deborah judged Israel under her palm tree between Ramah and Bethel.",
      "what": "She directed Barak against Jabin's commander Sisera and his iron chariots.",
      "when": "During Canaanite oppression, before the monarchy.",
      "where": "In the hill country of Ephraim, with battle by the Kishon river.",
      "why": "Israel had again done evil and cried out for deliverance.",
      "how": "Barak went only if Deborah went with him; Jael later killed Sisera.",
      "spiritualTruth": "God raises unexpected leaders to deliver His people.",
      "pointsToJesus": "Deborah's song celebrates the LORD's victory, fulfilled finally in Christ.",
      "cultureToday": "Honour and support godly leaders God raises, whoever they are."
    }
  },
  {
    "id": "jdg-gideon-300",
    "book": "Judges",
    "testament": "old",
    "reference": "Judges 7:1-25",
    "category": "Judges",
    "difficulty": "foundation",
    "prompt": "How many men did God leave Gideon to fight the Midianites?",
    "choices": [
      "Three hundred",
      "Three thousand",
      "Twelve thousand",
      "Seventy"
    ],
    "correctIndex": 0,
    "verse": "By the three hundred men that lapped will I save you. (Judges 7:7)",
    "explanation": {
      "who": "Gideon, once threshing wheat in hiding, led Israel against Midian.",
      "what": "God reduced thirty-two thousand men to three hundred who lapped water.",
      "when": "During seven years of Midianite raids on Israel's crops.",
      "where": "At the spring of Harod near Mount Gilboa.",
      "why": "So Israel could not boast that its own hand had saved it.",
      "how": "Trumpets, jars and torches threw the enemy camp into confusion.",
      "spiritualTruth": "God delights to save through weakness so glory is His.",
      "pointsToJesus": "Paul echoes this with treasure in earthen vessels and Christ's cross.",
      "cultureToday": "Do not despise small resources placed in God's hands."
    }
  },
  {
    "id": "jdg-samson-riddle",
    "book": "Judges",
    "testament": "old",
    "reference": "Judges 14:5-19",
    "category": "Judges",
    "difficulty": "disciple",
    "prompt": "Samson's riddle at his wedding feast was based on what secret experience?",
    "choices": [
      "A lion he wrestled in a vineyard",
      "Foxes he tied tail to tail",
      "A jawbone he found at Lehi",
      "Honey found in the carcass of a lion he had killed"
    ],
    "correctIndex": 3,
    "verse": "Out of the eater came forth meat, and out of the strong came forth sweetness. (Judges 14:14)",
    "explanation": {
      "who": "Samson, a Nazirite judge, travelled to Timnah to marry a Philistine woman.",
      "what": "His riddle about lion and honey was betrayed through his wife's pressure.",
      "when": "During Philistine domination of Israel.",
      "where": "At Timnah, in Philistine territory.",
      "why": "Samson sought occasion against the Philistines, though through personal desire.",
      "how": "He killed thirty men at Ashkelon to pay the riddle's wager.",
      "spiritualTruth": "Gifted strength without self-control leads to compromise.",
      "pointsToJesus": "Samson's flawed deliverance points to Jesus, the self-controlled Saviour.",
      "cultureToday": "Guard private appetites; they can undo public calling."
    }
  },
  {
    "id": "jdg-jephthah",
    "book": "Judges",
    "testament": "old",
    "reference": "Judges 11:29-40",
    "category": "Judges",
    "difficulty": "scholar",
    "prompt": "What rash vow did Jephthah make before fighting the Ammonites?",
    "choices": [
      "To burn Ammon's capital",
      "To sacrifice whatever first came out of his house to meet him",
      "To never cut his hair again",
      "To give his daughter to the tabernacle"
    ],
    "correctIndex": 1,
    "verse": "Whatsoever cometh forth of the doors of my house to meet me... I will offer it up for a burnt offering. (Judges 11:31)",
    "explanation": {
      "who": "Jephthah, a Gileadite outcast turned commander, vowed before battle.",
      "what": "His only daughter came out first with timbrels and dancing.",
      "when": "During Ammonite oppression east of the Jordan.",
      "where": "At Mizpah in Gilead.",
      "why": "He tried to bargain with God for victory God was already giving.",
      "how": "Scripture records his grief and her two months to bewail her virginity.",
      "spiritualTruth": "Rash vows and bargaining religion bring sorrow, not favour.",
      "pointsToJesus": "Jesus teaches simple, honest speech instead of manipulative oaths.",
      "cultureToday": "Think before promising God anything in a moment of pressure."
    }
  },
  {
    "id": "jdg-no-king",
    "book": "Judges",
    "testament": "old",
    "reference": "Judges 21:25",
    "category": "Judges",
    "difficulty": "champion",
    "prompt": "How does the book of Judges explain Israel's moral chaos in its final verse?",
    "choices": [
      "The priests had all died",
      "The Philistines ruled every city",
      "There was no king in Israel; everyone did what was right in his own eyes",
      "The law had been lost in the tabernacle"
    ],
    "correctIndex": 2,
    "verse": "In those days there was no king in Israel: every man did that which was right in his own eyes. (Judges 21:25)",
    "explanation": {
      "who": "The narrator sums up the era after tribal civil war against Benjamin.",
      "what": "Cycles of idolatry, oppression, deliverance and relapse marked the period.",
      "when": "Between Joshua's death and Samuel's rise.",
      "where": "Across Israel's loosely united tribes.",
      "why": "Without godly rule, personal preference replaced God's law.",
      "how": "Even Levites and tribes acted by appetite and tribal loyalty.",
      "spiritualTruth": "Self-rule is not freedom; it decays into violence.",
      "pointsToJesus": "Israel needed a righteous King, ultimately Jesus.",
      "cultureToday": "Submit preferences to God's word rather than doing only what seems right."
    }
  },
  {
    "id": "rut-loyalty",
    "book": "Ruth",
    "testament": "old",
    "reference": "Ruth 1:16-17",
    "category": "Faithfulness",
    "difficulty": "foundation",
    "prompt": "What did Ruth say when Naomi urged her to return to Moab?",
    "choices": [
      "I will go if Orpah goes",
      "Send me back with your blessing",
      "I will stay until the famine ends",
      "Where you go I will go; your people will be my people, and your God my God"
    ],
    "correctIndex": 3,
    "verse": "Whither thou goest, I will go... thy people shall be my people, and thy God my God. (Ruth 1:16)",
    "explanation": {
      "who": "Ruth the Moabite widow clung to her mother-in-law Naomi.",
      "what": "She chose Naomi's people and Naomi's God over her own homeland.",
      "when": "After famine and the deaths of Naomi's husband and sons.",
      "where": "On the road from Moab back to Bethlehem.",
      "why": "Covenant loyalty, not advantage, bound Ruth to Naomi.",
      "how": "She sealed it with an oath calling on the LORD.",
      "spiritualTruth": "Steadfast love mirrors God's own covenant faithfulness.",
      "pointsToJesus": "Ruth, a foreigner, became great-grandmother of David and ancestor of Jesus.",
      "cultureToday": "Stay loyal to people in grief when leaving would be easier."
    }
  },
  {
    "id": "rut-gleaning",
    "book": "Ruth",
    "testament": "old",
    "reference": "Ruth 2:1-23",
    "category": "Provision",
    "difficulty": "disciple",
    "prompt": "How did Ruth provide food for Naomi in Bethlehem?",
    "choices": [
      "She gleaned leftover grain in Boaz's field",
      "She sold Naomi's land",
      "She baked bread for the elders",
      "She worked as a servant in Boaz's house"
    ],
    "correctIndex": 0,
    "verse": "Let me now go to the field, and glean ears of corn after him in whose sight I shall find grace. (Ruth 2:2)",
    "explanation": {
      "who": "Ruth, a poor foreign widow, worked behind Boaz's harvesters.",
      "what": "Boaz protected her, gave water and food, and left extra grain.",
      "when": "At barley harvest, when Naomi and Ruth returned to Bethlehem.",
      "where": "In Boaz's field outside Bethlehem.",
      "why": "God's law left gleanings for the poor, widow and foreigner.",
      "how": "Ruth worked diligently all day and shared the grain with Naomi.",
      "spiritualTruth": "God's provision often comes through work and generous people.",
      "pointsToJesus": "Boaz's kindness foreshadows Christ welcoming outsiders.",
      "cultureToday": "Work diligently and leave margin to share with the poor."
    }
  },
  {
    "id": "rut-redeemer",
    "book": "Ruth",
    "testament": "old",
    "reference": "Ruth 4:1-12",
    "category": "Redemption",
    "difficulty": "disciple",
    "prompt": "What role did Boaz fulfil when he married Ruth and bought Naomi's land?",
    "choices": [
      "High priest",
      "Kinsman-redeemer",
      "Judge of Israel",
      "Prophet"
    ],
    "correctIndex": 1,
    "verse": "Boaz said... I have bought all that was Elimelech's... Moreover Ruth... have I purchased to be my wife. (Ruth 4:9-10)",
    "explanation": {
      "who": "Boaz, a relative of Naomi's late husband Elimelech, acted at the gate.",
      "what": "A nearer redeemer declined; Boaz redeemed land and married Ruth.",
      "when": "After the harvest season, before Bethlehem's elders.",
      "where": "At the city gate of Bethlehem.",
      "why": "To preserve Elimelech's name and inheritance in Israel.",
      "how": "The sandal exchange before witnesses sealed the legal transaction.",
      "spiritualTruth": "Redemption is costly, public and restores the vulnerable.",
      "pointsToJesus": "Boaz points to Jesus, our kinsman who paid to redeem us.",
      "cultureToday": "Use your resources to restore others, not only yourself."
    }
  },
  {
    "id": "rut-obed",
    "book": "Ruth",
    "testament": "old",
    "reference": "Ruth 4:13-22",
    "category": "Genealogy",
    "difficulty": "scholar",
    "prompt": "Ruth and Boaz's son Obed became grandfather to which king?",
    "choices": [
      "Saul",
      "Solomon",
      "David",
      "Hezekiah"
    ],
    "correctIndex": 2,
    "verse": "Obed begat Jesse, and Jesse begat David. (Ruth 4:22)",
    "explanation": {
      "who": "Ruth bore Obed, whom Naomi nursed as her own restoration.",
      "what": "The genealogy runs from Perez through Boaz to David.",
      "when": "A generation before Israel's monarchy began.",
      "where": "In Bethlehem of Judah.",
      "why": "God turned Naomi's emptiness into a royal lineage.",
      "how": "Neighbour women named the child and praised God's kindness.",
      "spiritualTruth": "God writes redemption into family lines marked by loss.",
      "pointsToJesus": "Matthew's genealogy of Jesus includes Ruth the Moabite.",
      "cultureToday": "Trust God with a family story that currently looks empty."
    }
  },
  {
    "id": "rut-naomi-mara",
    "book": "Ruth",
    "testament": "old",
    "reference": "Ruth 1:19-21",
    "category": "Grief",
    "difficulty": "champion",
    "prompt": "What bitter name did Naomi ask Bethlehem's women to call her?",
    "choices": [
      "Orpah",
      "Shiphrah",
      "Rizpah",
      "Mara, meaning bitter"
    ],
    "correctIndex": 3,
    "verse": "Call me not Naomi, call me Mara: for the Almighty hath dealt very bitterly with me. (Ruth 1:20)",
    "explanation": {
      "who": "Naomi returned widowed and childless after ten years in Moab.",
      "what": "She said she went out full and the LORD brought her home empty.",
      "when": "At the start of barley harvest in Bethlehem.",
      "where": "Among the women of her hometown.",
      "why": "Grief made her interpret God's hand only as affliction.",
      "how": "She spoke honestly rather than performing cheerfulness.",
      "spiritualTruth": "God receives lament and later filled Naomi's arms with Obed.",
      "pointsToJesus": "Jesus wept at a grave and bears our sorrows.",
      "cultureToday": "Let grieving people lament honestly without correcting their feelings."
    }
  },
  {
    "id": "1sa-hannah",
    "book": "1 Samuel",
    "testament": "old",
    "reference": "1 Samuel 1:9-20",
    "category": "Prayer",
    "difficulty": "foundation",
    "prompt": "What did Hannah vow if God gave her a son?",
    "choices": [
      "To build an altar at Ramah",
      "To give him to the LORD all his days, with no razor on his head",
      "To offer a thousand sheep",
      "To name him after Eli"
    ],
    "correctIndex": 1,
    "verse": "If thou wilt... give unto thine handmaid a man child, then I will give him unto the LORD. (1 Samuel 1:11)",
    "explanation": {
      "who": "Hannah, barren and provoked by Peninnah, prayed at Shiloh.",
      "what": "Eli first mistook her silent prayer for drunkenness, then blessed her.",
      "when": "In the corrupt days of Eli's sons, before Samuel's birth.",
      "where": "At the tabernacle in Shiloh.",
      "why": "God was raising a prophet to replace a failing priesthood.",
      "how": "Hannah prayed in anguish and kept her vow, lending Samuel to God.",
      "spiritualTruth": "God hears the humiliated and answers persistent prayer.",
      "pointsToJesus": "Hannah's song foreshadows Mary's Magnificat and Christ's kingdom.",
      "cultureToday": "Bring deep pain to God in prayer rather than bitterness."
    }
  },
  {
    "id": "1sa-samuel-call",
    "book": "1 Samuel",
    "testament": "old",
    "reference": "1 Samuel 3:1-18",
    "category": "Calling",
    "difficulty": "foundation",
    "prompt": "When young Samuel heard his name called at night, whom did he first think was calling?",
    "choices": [
      "His mother Hannah",
      "The angel of the LORD",
      "Eli the priest",
      "His father Elkanah"
    ],
    "correctIndex": 2,
    "verse": "Samuel answered, Speak; for thy servant heareth. (1 Samuel 3:10)",
    "explanation": {
      "who": "Samuel served under Eli at Shiloh while God's word was rare.",
      "what": "God called Samuel three times; Eli taught him how to answer.",
      "when": "Before Israel demanded a king.",
      "where": "In the tabernacle at Shiloh, near the ark.",
      "why": "God was raising a faithful prophet as Eli's house fell.",
      "how": "Samuel listened, then bravely delivered judgment to Eli.",
      "spiritualTruth": "Hearing God requires a listening, obedient posture.",
      "pointsToJesus": "Jesus perfectly heard and obeyed the Father's voice.",
      "cultureToday": "Practise saying, Speak, Lord, in daily Scripture reading."
    }
  },
  {
    "id": "1sa-ark-dagon",
    "book": "1 Samuel",
    "testament": "old",
    "reference": "1 Samuel 5:1-5",
    "category": "Ark",
    "difficulty": "disciple",
    "prompt": "What happened to the idol Dagon when the captured ark was placed in his temple?",
    "choices": [
      "It fell face down, then was found broken with head and hands cut off",
      "It was carried away by priests",
      "It melted in a fire",
      "Nothing; it stood untouched"
    ],
    "correctIndex": 0,
    "verse": "Dagon was fallen upon his face to the ground before the ark of the LORD. (1 Samuel 5:3)",
    "explanation": {
      "who": "Philistines placed Israel's captured ark beside Dagon at Ashdod.",
      "what": "Dagon toppled twice; the second time his head and hands broke.",
      "when": "After Israel's defeat at Aphek and Eli's death.",
      "where": "In Dagon's temple at Ashdod.",
      "why": "God showed He was not a captured trophy but sovereign Lord.",
      "how": "Ashdod's priests thereafter avoided stepping on the threshold.",
      "spiritualTruth": "Idols fall before the living God without human help.",
      "pointsToJesus": "Jesus' resurrection toppled every rival power's claim.",
      "cultureToday": "Do not treat God as a lucky charm for your plans."
    }
  },
  {
    "id": "1sa-saul-anointed",
    "book": "1 Samuel",
    "testament": "old",
    "reference": "1 Samuel 10:1-27",
    "category": "Kingship",
    "difficulty": "disciple",
    "prompt": "When Samuel presented Saul as king, where was Saul found hiding?",
    "choices": [
      "In a cave at En Gedi",
      "Among the prophets at Gibeah",
      "In his father's house at Ramah",
      "Among the baggage and supplies"
    ],
    "correctIndex": 3,
    "verse": "Behold, he hath hid himself among the stuff. (1 Samuel 10:22)",
    "explanation": {
      "who": "Saul son of Kish, tall and impressive, was chosen by lot.",
      "what": "The reluctant king had to be fetched from hiding among the baggage.",
      "when": "When Israel demanded a king like the nations.",
      "where": "At Mizpah, where Samuel assembled Israel.",
      "why": "God gave Israel the king they asked for, with warnings.",
      "how": "Samuel anointed Saul privately first, then presented him publicly.",
      "spiritualTruth": "Outward stature does not equal a kingly heart.",
      "pointsToJesus": "Saul's failure heightens need for Jesus, the humble true King.",
      "cultureToday": "Do not hide from responsibilities God clearly assigns."
    }
  },
  {
    "id": "1sa-david-goliath",
    "book": "1 Samuel",
    "testament": "old",
    "reference": "1 Samuel 17:1-51",
    "category": "Faith",
    "difficulty": "foundation",
    "prompt": "With what did young David kill the Philistine champion Goliath?",
    "choices": [
      "Saul's sword",
      "A stone from his sling that struck Goliath's forehead",
      "A spear thrown from the valley",
      "A bow and arrow"
    ],
    "correctIndex": 1,
    "verse": "David put his hand in his bag, and took thence a stone, and slang it. (1 Samuel 17:49)",
    "explanation": {
      "who": "David, Jesse's youngest son, brought food to his brothers at the battle.",
      "what": "He refused Saul's armour and faced Goliath in the LORD's name.",
      "when": "During Saul's reign, before David entered court service.",
      "where": "In the Valley of Elah between Israel and Philistine armies.",
      "why": "Goliath defied God and terrified Israel for forty days.",
      "how": "David's shepherd skills and faith in God felled the giant.",
      "spiritualTruth": "God uses the overlooked who trust Him over impressive equipment.",
      "pointsToJesus": "David prefigures Jesus, the champion who defeats sin and death for His people.",
      "cultureToday": "Face intimidating problems trusting God's name, not your size."
    }
  },
  {
    "id": "2sa-david-jerusalem",
    "book": "2 Samuel",
    "testament": "old",
    "reference": "2 Samuel 5:1-10",
    "category": "Kingship",
    "difficulty": "disciple",
    "prompt": "Which city did David capture and make his capital, calling it the City of David?",
    "choices": [
      "Hebron",
      "Bethlehem",
      "Jerusalem, the Jebusite stronghold of Zion",
      "Gibeon"
    ],
    "correctIndex": 2,
    "verse": "David took the strong hold of Zion: the same is the city of David. (2 Samuel 5:7)",
    "explanation": {
      "who": "All Israel anointed David king after Saul's and Ish-bosheth's deaths.",
      "what": "David captured Zion and built his palace there.",
      "when": "After reigning seven and a half years in Hebron.",
      "where": "At Jerusalem, centrally located between north and south.",
      "why": "A united kingdom needed a capital belonging to no single tribe.",
      "how": "His men entered by the water shaft, outwitting Jebusite defenders.",
      "spiritualTruth": "God establishes His kingdom in places once thought impregnable.",
      "pointsToJesus": "Jerusalem becomes the city where Jesus is crucified and rises.",
      "cultureToday": "Build unity around shared purpose rather than tribal advantage."
    }
  },
  {
    "id": "2sa-nathan-parable",
    "book": "2 Samuel",
    "testament": "old",
    "reference": "2 Samuel 12:1-14",
    "category": "Repentance",
    "difficulty": "disciple",
    "prompt": "How did Nathan confront David over Bathsheba and Uriah's death?",
    "choices": [
      "With a parable of a rich man stealing a poor man's one lamb",
      "With a public accusation at the gate",
      "By withholding sacrifices",
      "By anointing Absalom instead"
    ],
    "correctIndex": 0,
    "verse": "Thou art the man. (2 Samuel 12:7)",
    "explanation": {
      "who": "Nathan the prophet came to David after adultery and arranged killing.",
      "what": "David condemned the rich man in the parable, condemning himself.",
      "when": "After Bathsheba bore David's child.",
      "where": "In David's palace at Jerusalem.",
      "why": "Even anointed kings remain accountable to God's law.",
      "how": "Nathan applied the story directly; David confessed, I have sinned.",
      "spiritualTruth": "God's word exposes self-deception and invites repentance.",
      "pointsToJesus": "Jesus, David's greater Son, forgives repentant sinners.",
      "cultureToday": "Receive correction from people who tell you hard truth."
    }
  },
  {
    "id": "2sa-mephibosheth",
    "book": "2 Samuel",
    "testament": "old",
    "reference": "2 Samuel 9:1-13",
    "category": "Kindness",
    "difficulty": "scholar",
    "prompt": "Why did David show kindness to Mephibosheth, Saul's lame grandson?",
    "choices": [
      "To secure Saul's remaining army",
      "Because Mephibosheth saved his life",
      "To gain land in Benjamin",
      "For Jonathan's sake, keeping his covenant with Jonathan"
    ],
    "correctIndex": 3,
    "verse": "I will surely shew thee kindness for Jonathan thy father's sake. (2 Samuel 9:7)",
    "explanation": {
      "who": "David sought surviving members of Saul's house to bless, not purge.",
      "what": "Mephibosheth, lame in both feet, ate always at the king's table.",
      "when": "After David's kingdom was established in Jerusalem.",
      "where": "From Lo Debar to David's court in Jerusalem.",
      "why": "Covenant love for Jonathan outlived Jonathan's death.",
      "how": "David restored Saul's land and gave Mephibosheth royal status.",
      "spiritualTruth": "Grace seats the helpless at the king's table.",
      "pointsToJesus": "Jesus welcomes sinners to His table by covenant grace.",
      "cultureToday": "Keep promises to people who can no longer repay you."
    }
  },
  {
    "id": "2sa-absalom",
    "book": "2 Samuel",
    "testament": "old",
    "reference": "2 Samuel 18:1-18",
    "category": "Rebellion",
    "difficulty": "disciple",
    "prompt": "How did Absalom die during his rebellion against David?",
    "choices": [
      "He fell from Jerusalem's wall",
      "Caught by his head in a great oak, he was killed by Joab despite David's order",
      "He drowned crossing the Jordan",
      "His own soldiers stoned him"
    ],
    "correctIndex": 1,
    "verse": "His head caught hold of the oak, and he was taken up between the heaven and the earth. (2 Samuel 18:9)",
    "explanation": {
      "who": "Absalom, David's handsome son, stole Israel's hearts and seized the throne.",
      "what": "His mule passed under an oak; Joab thrust three darts into him.",
      "when": "During civil war after David fled Jerusalem.",
      "where": "In the forest of Ephraim east of the Jordan.",
      "why": "David's family sins bore bitter fruit in his own house.",
      "how": "David ordered gentleness, but Joab ended the rebellion ruthlessly.",
      "spiritualTruth": "Pride and ambition destroy even gifted, admired people.",
      "pointsToJesus": "David wept for his rebellious son; God gave His Son for rebels.",
      "cultureToday": "Deal with family conflict early and honestly."
    }
  },
  {
    "id": "2sa-arauunah",
    "book": "2 Samuel",
    "testament": "old",
    "reference": "2 Samuel 24:18-25",
    "category": "Worship",
    "difficulty": "champion",
    "prompt": "Why did David insist on paying Araunah full price for his threshing floor?",
    "choices": [
      "To avoid tax disputes",
      "Because Gad commanded a purchase",
      "He would not offer burnt offerings to God that cost him nothing",
      "To outbid the Jebusites"
    ],
    "correctIndex": 2,
    "verse": "Neither will I offer burnt offerings unto the LORD my God of that which doth cost me nothing. (2 Samuel 24:24)",
    "explanation": {
      "who": "David bought Araunah the Jebusite's threshing floor after the census plague.",
      "what": "He built an altar there and the plague was stayed.",
      "when": "At the end of David's reign.",
      "where": "On Mount Moriah in Jerusalem, the future temple site.",
      "why": "Repentance required costly, personal sacrifice, not a free gift.",
      "how": "David paid fifty shekels of silver for floor and oxen.",
      "spiritualTruth": "True worship costs the worshipper something real.",
      "pointsToJesus": "That site points to Jesus' costly sacrifice for sin.",
      "cultureToday": "Give God offerings that genuinely cost you time, money or comfort."
    }
  },
  {
    "id": "1ki-solomon-wisdom",
    "book": "1 Kings",
    "testament": "old",
    "reference": "1 Kings 3:5-15",
    "category": "Kingship",
    "difficulty": "foundation",
    "prompt": "At Gibeon, what did young King Solomon ask God for in a dream?",
    "choices": [
      "An understanding heart to judge God's people",
      "Long life and riches",
      "Victory over all his enemies",
      "A son to succeed him"
    ],
    "correctIndex": 0,
    "verse": "Give therefore thy servant an understanding heart to judge thy people. (1 Kings 3:9)",
    "explanation": {
      "who": "Solomon, newly crowned after David's death, sacrificed at Gibeon.",
      "what": "He asked wisdom rather than wealth, life or revenge.",
      "when": "At the beginning of his forty-year reign.",
      "where": "At the great high place at Gibeon.",
      "why": "Governing God's numerous people exceeded his own ability.",
      "how": "God granted wisdom, plus riches and honour he had not asked.",
      "spiritualTruth": "Seeking God's kingdom priorities brings other gifts in their place.",
      "pointsToJesus": "Jesus, greater than Solomon, is God's wisdom incarnate.",
      "cultureToday": "Ask God for wisdom for responsibilities before asking for success."
    }
  },
  {
    "id": "1ki-temple-glory",
    "book": "1 Kings",
    "testament": "old",
    "reference": "1 Kings 8:1-11",
    "category": "Temple",
    "difficulty": "disciple",
    "prompt": "What filled Solomon's temple when the ark was brought in, stopping the priests?",
    "choices": [
      "Incense smoke from the altar",
      "The cloud of the LORD's glory",
      "A rushing wind",
      "Darkness like Egypt's plague"
    ],
    "correctIndex": 1,
    "verse": "The cloud filled the house of the LORD... for the glory of the LORD had filled the house. (1 Kings 8:10-11)",
    "explanation": {
      "who": "Priests carried the ark into the Most Holy Place at the dedication.",
      "what": "God's glory cloud filled the temple so priests could not stand to minister.",
      "when": "After seven years of building, in Solomon's reign.",
      "where": "In Jerusalem on Mount Moriah.",
      "why": "God was taking up residence among His covenant people.",
      "how": "Sacrifices, music and Solomon's prayer marked the dedication.",
      "spiritualTruth": "God's presence, not architecture, makes worship holy.",
      "pointsToJesus": "Jesus is the true temple where God's glory dwells fully.",
      "cultureToday": "Seek God's presence in worship, not only impressive surroundings."
    }
  },
  {
    "id": "1ki-elijah-carmel",
    "book": "1 Kings",
    "testament": "old",
    "reference": "1 Kings 18:16-40",
    "category": "Prophets",
    "difficulty": "foundation",
    "prompt": "On Mount Carmel, how did God answer Elijah before Baal's prophets?",
    "choices": [
      "With rain before any sacrifice",
      "With an earthquake splitting the altar",
      "With fire from heaven consuming sacrifice, wood, stones and water",
      "With a voice from a whirlwind"
    ],
    "correctIndex": 2,
    "verse": "The fire of the LORD fell, and consumed the burnt sacrifice. (1 Kings 18:38)",
    "explanation": {
      "who": "Elijah confronted Ahab and 450 prophets of Baal during drought.",
      "what": "Baal stayed silent; the LORD answered Elijah's brief prayer with fire.",
      "when": "In Ahab's reign, after three years without rain.",
      "where": "On Mount Carmel overlooking the Mediterranean.",
      "why": "Israel was limping between the LORD and Baal and had to choose.",
      "how": "Elijah drenched his altar with water so no trick was possible.",
      "spiritualTruth": "The true God answers and turns hearts back to Himself.",
      "pointsToJesus": "Fire later fell at Pentecost through Jesus' Spirit.",
      "cultureToday": "Stop limping between God and rival loyalties."
    }
  },
  {
    "id": "1ki-widow-zarephath",
    "book": "1 Kings",
    "testament": "old",
    "reference": "1 Kings 17:8-16",
    "category": "Prophets",
    "difficulty": "disciple",
    "prompt": "What miracle sustained Elijah and the widow of Zarephath during famine?",
    "choices": [
      "Ravens brought bread daily",
      "A spring never dried",
      "Manna fell on her roof",
      "Her jar of flour and jug of oil did not run out"
    ],
    "correctIndex": 3,
    "verse": "The barrel of meal wasted not, neither did the cruse of oil fail. (1 Kings 17:16)",
    "explanation": {
      "who": "Elijah lodged with a poor Sidonian widow outside Israel.",
      "what": "She baked her last flour for him first and God sustained them.",
      "when": "During the drought Elijah announced to Ahab.",
      "where": "At Zarephath near Sidon, Jezebel's homeland.",
      "why": "God provided for His prophet through a Gentile widow's faith.",
      "how": "Obedience with her last meal preceded the miracle of supply.",
      "spiritualTruth": "God honours generous faith in scarcity.",
      "pointsToJesus": "Jesus cited this widow as an example of faith to outsiders.",
      "cultureToday": "Give generously even when resources feel insufficient."
    }
  },
  {
    "id": "1ki-naboth",
    "book": "1 Kings",
    "testament": "old",
    "reference": "1 Kings 21:1-29",
    "category": "Injustice",
    "difficulty": "scholar",
    "prompt": "Why did Jezebel have Naboth stoned?",
    "choices": [
      "So Ahab could seize Naboth's vineyard beside the palace",
      "For blaspheming Baal",
      "For refusing military service",
      "For hiding Elijah"
    ],
    "correctIndex": 0,
    "verse": "Naboth said to Ahab, The LORD forbid it me, that I should give the inheritance of my fathers unto thee. (1 Kings 21:3)",
    "explanation": {
      "who": "Ahab coveted Naboth's ancestral vineyard in Jezreel and sulked.",
      "what": "Jezebel arranged false witnesses to accuse Naboth of blasphemy and treason.",
      "when": "Late in Ahab's reign over northern Israel.",
      "where": "At Jezreel, near Ahab's palace.",
      "why": "Naboth refused because land inheritance was God's trust.",
      "how": "Elijah confronted Ahab in the stolen vineyard with judgment.",
      "spiritualTruth": "Power that crushes the innocent invites God's judgment.",
      "pointsToJesus": "Jesus was likewise condemned by false witnesses.",
      "cultureToday": "Refuse to profit from injustice, even when it is legal-looking."
    }
  },
  {
    "id": "2ki-elisha-double",
    "book": "2 Kings",
    "testament": "old",
    "reference": "2 Kings 2:1-15",
    "category": "Prophets",
    "difficulty": "disciple",
    "prompt": "What did Elisha ask Elijah for before Elijah was taken up?",
    "choices": [
      "Elijah's mantle only",
      "A double portion of Elijah's spirit",
      "To see heaven opened",
      "Elijah's chariot and horses"
    ],
    "correctIndex": 1,
    "verse": "I pray thee, let a double portion of thy spirit be upon me. (2 Kings 2:9)",
    "explanation": {
      "who": "Elisha refused to leave Elijah on his final journey.",
      "what": "He asked for the firstborn heir's double portion of Elijah's spirit.",
      "when": "At the end of Elijah's ministry, under King Jehoram.",
      "where": "From Gilgal through Bethel and Jericho to the Jordan.",
      "why": "Israel still needed a prophet after Elijah's departure.",
      "how": "Elisha watched Elijah taken by whirlwind and picked up his mantle.",
      "spiritualTruth": "God equips successors for the work He continues.",
      "pointsToJesus": "Jesus promised His followers the Spirit for greater works.",
      "cultureToday": "Mentor successors and ask God for capacity, not merely position."
    }
  },
  {
    "id": "2ki-naaman",
    "book": "2 Kings",
    "testament": "old",
    "reference": "2 Kings 5:1-19",
    "category": "Healing",
    "difficulty": "foundation",
    "prompt": "How was Naaman, the Syrian commander with leprosy, healed?",
    "choices": [
      "Elisha touched him with Elijah's mantle",
      "He offered silver at the temple",
      "He washed seven times in the Jordan at Elisha's word",
      "He bathed in Damascus's rivers Abana and Pharpar"
    ],
    "correctIndex": 2,
    "verse": "Then went he down, and dipped himself seven times in Jordan... and he was clean. (2 Kings 5:14)",
    "explanation": {
      "who": "Naaman, a respected Aramean general, came with gifts and a royal letter.",
      "what": "Elisha sent a messenger telling him to wash in the Jordan.",
      "when": "During Elisha's ministry in northern Israel.",
      "where": "At Elisha's house, then the Jordan river.",
      "why": "Pride expected a grand ceremony; God required humble obedience.",
      "how": "Servants persuaded Naaman to obey the simple instruction.",
      "spiritualTruth": "God's grace humbles the proud and cleanses outsiders.",
      "pointsToJesus": "Jesus cited Naaman's cleansing in Nazareth's synagogue.",
      "cultureToday": "Obey God's simple instructions instead of demanding impressive ones."
    }
  },
  {
    "id": "2ki-hezekiah-prayer",
    "book": "2 Kings",
    "testament": "old",
    "reference": "2 Kings 19:14-37",
    "category": "Kingship",
    "difficulty": "disciple",
    "prompt": "What did Hezekiah do with Sennacherib's threatening letter?",
    "choices": [
      "Burned it before the ambassadors",
      "Sent it to Egypt for help",
      "Hid it from the people",
      "Spread it before the LORD in the temple and prayed"
    ],
    "correctIndex": 3,
    "verse": "Hezekiah... spread it before the LORD. (2 Kings 19:14)",
    "explanation": {
      "who": "Hezekiah of Judah faced Assyria after northern Israel had fallen.",
      "what": "He prayed for deliverance so all kingdoms would know God alone is LORD.",
      "when": "In Hezekiah's fourteenth year, about 701 BC.",
      "where": "In the temple at Jerusalem.",
      "why": "Assyria mocked God as powerless like other nations' gods.",
      "how": "Isaiah brought God's answer; Assyria's army was struck that night.",
      "spiritualTruth": "Bring threats literally before God in prayer.",
      "pointsToJesus": "Jesus prayed in Gethsemane and trusted the Father through danger.",
      "cultureToday": "Spread your worst news before God before strategising."
    }
  },
  {
    "id": "2ki-josiah-book",
    "book": "2 Kings",
    "testament": "old",
    "reference": "2 Kings 22:1-20",
    "category": "Reform",
    "difficulty": "scholar",
    "prompt": "What discovery during temple repairs sparked Josiah's reforms?",
    "choices": [
      "The Book of the Law, found by Hilkiah the priest",
      "The ark behind a wall",
      "Solomon's lost crown",
      "A jar of manna"
    ],
    "correctIndex": 0,
    "verse": "I have found the book of the law in the house of the LORD. (2 Kings 22:8)",
    "explanation": {
      "who": "Young King Josiah ordered temple repairs; Hilkiah found the scroll.",
      "what": "Hearing its words, Josiah tore his clothes and sought the prophetess Huldah.",
      "when": "Late in Judah's history, before Babylonian exile.",
      "where": "In the temple at Jerusalem.",
      "why": "Judah had forgotten the covenant and filled the land with idols.",
      "how": "Josiah renewed covenant, removed idols and restored Passover.",
      "spiritualTruth": "Rediscovering Scripture brings conviction and reform.",
      "pointsToJesus": "Jesus read Scripture and fulfilled the law Josiah recovered.",
      "cultureToday": "Let regular Bible reading confront neglected areas of life."
    }
  },
  {
    "id": "2ki-exile",
    "book": "2 Kings",
    "testament": "old",
    "reference": "2 Kings 25:1-21",
    "category": "Exile",
    "difficulty": "champion",
    "prompt": "Which empire destroyed Jerusalem and its temple and exiled Judah's leaders?",
    "choices": [
      "Assyria",
      "Babylon under Nebuchadnezzar",
      "Egypt under Pharaoh Necho",
      "Persia under Cyrus"
    ],
    "correctIndex": 1,
    "verse": "He burnt the house of the LORD, and the king's house. (2 Kings 25:9)",
    "explanation": {
      "who": "Nebuzaradan, Nebuchadnezzar's captain, carried out the destruction.",
      "what": "Temple treasures were taken and most of Judah exiled to Babylon.",
      "when": "In Zedekiah's eleventh year, 586 BC.",
      "where": "At Jerusalem after a long siege and famine.",
      "why": "Generations of idolatry and rejected warnings brought covenant judgment.",
      "how": "Zedekiah was blinded after seeing his sons killed.",
      "spiritualTruth": "God keeps warnings as surely as promises.",
      "pointsToJesus": "Jesus wept over Jerusalem and bore exile's curse for His people.",
      "cultureToday": "Take God's warnings seriously while repentance is possible."
    }
  },
  {
    "id": "1ch-jabez",
    "book": "1 Chronicles",
    "testament": "old",
    "reference": "1 Chronicles 4:9-10",
    "category": "Prayer",
    "difficulty": "disciple",
    "prompt": "What did Jabez ask God for in his brief recorded prayer?",
    "choices": [
      "A long life and many sons",
      "Victory over Philistines",
      "Blessing, enlarged territory, God's hand with him, and keeping from evil",
      "Wisdom to judge Israel"
    ],
    "correctIndex": 2,
    "verse": "Oh that thou wouldest bless me indeed, and enlarge my coast. (1 Chronicles 4:10)",
    "explanation": {
      "who": "Jabez, whose name sounds like pain, was more honourable than his brothers.",
      "what": "He prayed boldly and God granted what he asked.",
      "when": "Recorded within Judah's genealogies, before the monarchy lists.",
      "where": "Among the clans of Judah.",
      "why": "A painful name and start need not fix a person's future.",
      "how": "Prayer, not self-promotion, sought God's hand and protection.",
      "spiritualTruth": "God welcomes bold, God-centred asking.",
      "pointsToJesus": "Jesus teaches persistent asking in the Father's name.",
      "cultureToday": "Pray specifically about your limits and temptations."
    }
  },
  {
    "id": "1ch-uzzah",
    "book": "1 Chronicles",
    "testament": "old",
    "reference": "1 Chronicles 13:1-14",
    "category": "Ark",
    "difficulty": "scholar",
    "prompt": "Why did Uzzah die while the ark was being brought to Jerusalem?",
    "choices": [
      "He offered strange fire",
      "He looked inside the ark",
      "He mocked David's dancing",
      "He put out his hand to steady the ark on the cart"
    ],
    "correctIndex": 3,
    "verse": "Uzzah put forth his hand to the ark... and there he died before God. (1 Chronicles 13:9-10)",
    "explanation": {
      "who": "David transported the ark on a new cart driven by Uzzah and Ahio.",
      "what": "When oxen stumbled, Uzzah touched the ark and died.",
      "when": "Early in David's reign over all Israel.",
      "where": "At the threshing floor of Chidon, en route to Jerusalem.",
      "why": "God had prescribed Levites carry the ark by poles, untouched.",
      "how": "David later brought it correctly with Levites and sacrifices.",
      "spiritualTruth": "Good intentions do not override God's holy instructions.",
      "pointsToJesus": "Jesus, the Holy One, makes God's presence safe for sinners.",
      "cultureToday": "Worship God His way, not only with enthusiasm."
    }
  },
  {
    "id": "1ch-david-prayer",
    "book": "1 Chronicles",
    "testament": "old",
    "reference": "1 Chronicles 29:10-19",
    "category": "Worship",
    "difficulty": "disciple",
    "prompt": "In David's prayer over temple offerings, what did he confess about all they gave?",
    "choices": [
      "All things come from God, and of His own they had given Him",
      "The gold was earned by Israel's wars alone",
      "Solomon deserved the credit",
      "The offerings bought God's favour"
    ],
    "correctIndex": 0,
    "verse": "All things come of thee, and of thine own have we given thee. (1 Chronicles 29:14)",
    "explanation": {
      "who": "David and Israel's leaders gave willingly for Solomon's temple.",
      "what": "David praised God as owner of heaven, earth, riches and honour.",
      "when": "At the end of David's reign, before Solomon's coronation.",
      "where": "In assembly at Jerusalem.",
      "why": "A temple for God must not become a monument to donors.",
      "how": "Joyful, voluntary giving preceded the prayer of humility.",
      "spiritualTruth": "Stewardship begins with God's ownership of everything.",
      "pointsToJesus": "Jesus gave Himself wholly; our giving responds to His gift.",
      "cultureToday": "Give cheerfully, remembering everything is already God's."
    }
  },
  {
    "id": "1ch-temple-prep",
    "book": "1 Chronicles",
    "testament": "old",
    "reference": "1 Chronicles 22:1-19",
    "category": "Temple",
    "difficulty": "champion",
    "prompt": "Why did David prepare materials but not build the temple himself?",
    "choices": [
      "He lacked skilled workers",
      "God said David had shed much blood; Solomon, a man of peace, would build",
      "The site was not yet purchased",
      "Israel refused the tax"
    ],
    "correctIndex": 1,
    "verse": "Thou hast shed blood abundantly... thou shalt not build an house unto my name. (1 Chronicles 22:8)",
    "explanation": {
      "who": "David gathered gold, silver, bronze, iron, timber and stone.",
      "what": "He charged Solomon and Israel's leaders to build for God's name.",
      "when": "In David's final years.",
      "where": "At Jerusalem, on Araunah's threshing floor site.",
      "why": "The temple should be associated with peace, not warfare.",
      "how": "David prepared abundantly for a work he would not complete.",
      "spiritualTruth": "Faithful people prepare blessings for the next generation.",
      "pointsToJesus": "Jesus, Prince of Peace, builds God's true house, the church.",
      "cultureToday": "Invest in work whose fruit you may never personally see."
    }
  },
  {
    "id": "1ch-musicians",
    "book": "1 Chronicles",
    "testament": "old",
    "reference": "1 Chronicles 25:1-31",
    "category": "Worship",
    "difficulty": "scholar",
    "prompt": "Which three families David set apart for temple music and prophecy with instruments?",
    "choices": [
      "Korah, Dathan and Abiram",
      "Eleazar, Ithamar and Phinehas",
      "Asaph, Heman and Jeduthun",
      "Zadok, Abiathar and Ahimelech"
    ],
    "correctIndex": 2,
    "verse": "David and the captains... separated to the service of the sons of Asaph, and of Heman, and of Jeduthun. (1 Chronicles 25:1)",
    "explanation": {
      "who": "David organised Levite musicians in twenty-four divisions.",
      "what": "They prophesied with lyres, harps and cymbals under their fathers' direction.",
      "when": "As David arranged temple service before his death.",
      "where": "For the future temple in Jerusalem.",
      "why": "Ordered, skilled worship would mark God's house.",
      "how": "Lots assigned duties to great and small, teacher and pupil alike.",
      "spiritualTruth": "Music in worship is ministry requiring preparation and order.",
      "pointsToJesus": "Temple songs point to Jesus, the true worship leader of His people.",
      "cultureToday": "Prepare music and service carefully as an offering to God."
    }
  },
  {
    "id": "2ch-glory-cloud",
    "book": "2 Chronicles",
    "testament": "old",
    "reference": "2 Chronicles 7:1-3",
    "category": "Temple",
    "difficulty": "disciple",
    "prompt": "When Solomon finished praying at the temple dedication, what happened?",
    "choices": [
      "Rain fell on the courtyard",
      "The ark opened by itself",
      "A dove descended on Solomon",
      "Fire came down and consumed the offerings, and God's glory filled the temple"
    ],
    "correctIndex": 3,
    "verse": "The fire came down from heaven... and the glory of the LORD filled the house. (2 Chronicles 7:1)",
    "explanation": {
      "who": "Solomon prayed before Israel at the temple's dedication feast.",
      "what": "Heavenly fire consumed sacrifices; people bowed and praised God's enduring love.",
      "when": "At the start of Solomon's reign, after seven years building.",
      "where": "In the temple court at Jerusalem.",
      "why": "God publicly accepted the house built for His name.",
      "how": "Priests could not enter because of the glory cloud.",
      "spiritualTruth": "God graciously dwells with His people and accepts their worship.",
      "pointsToJesus": "At Jesus' baptism and transfiguration, heaven likewise affirmed Him.",
      "cultureToday": "Approach worship expecting God to meet His people."
    }
  },
  {
    "id": "2ch-jehoshaphat-singers",
    "book": "2 Chronicles",
    "testament": "old",
    "reference": "2 Chronicles 20:1-30",
    "category": "Faith",
    "difficulty": "disciple",
    "prompt": "How did Jehoshaphat's army face the invading Moabites and Ammonites?",
    "choices": [
      "Singers went before the army praising God, and God set ambushes against the enemy",
      "They hid in Jerusalem for a year",
      "They paid tribute from the temple",
      "They allied with Syria against Moab"
    ],
    "correctIndex": 0,
    "verse": "When they began to sing and to praise, the LORD set ambushments against... Ammon. (2 Chronicles 20:22)",
    "explanation": {
      "who": "King Jehoshaphat proclaimed a fast and prayed before all Judah.",
      "what": "Jahaziel prophesied the battle was God's, not Judah's.",
      "when": "During Jehoshaphat's reign over southern Judah.",
      "where": "In the wilderness of Tekoa, toward the Dead Sea.",
      "why": "A vast coalition threatened Judah beyond its strength.",
      "how": "The choir led, singing of God's enduring love, while enemies destroyed each other.",
      "spiritualTruth": "Praise is a weapon of faith before deliverance is visible.",
      "pointsToJesus": "Jesus sang a hymn with disciples before the cross.",
      "cultureToday": "Praise God in crisis before circumstances change."
    }
  },
  {
    "id": "2ch-hezekiah-passover",
    "book": "2 Chronicles",
    "testament": "old",
    "reference": "2 Chronicles 30:1-27",
    "category": "Reform",
    "difficulty": "scholar",
    "prompt": "What was unusual about Hezekiah's great Passover?",
    "choices": [
      "It was held in Samaria",
      "It was kept in the second month and invited northern Israelites too",
      "No lambs were available",
      "Only priests attended"
    ],
    "correctIndex": 1,
    "verse": "Hezekiah sent to all Israel and Judah... to keep the passover unto the LORD God of Israel. (2 Chronicles 30:1)",
    "explanation": {
      "who": "Hezekiah reopened and cleansed the temple after Ahaz's idolatry.",
      "what": "Couriers invited the northern tribes; some mocked, some humbled themselves.",
      "when": "At the start of Hezekiah's reign, after Assyria took the north.",
      "where": "At Jerusalem's temple.",
      "why": "A divided, unclean people needed return to covenant worship.",
      "how": "Because priests and people were unready, they used the second-month provision.",
      "spiritualTruth": "God welcomes returning sinners, even imperfectly prepared.",
      "pointsToJesus": "Jesus kept Passover and became the true Passover Lamb.",
      "cultureToday": "Invite estranged people back to worship without mockery."
    }
  },
  {
    "id": "2ch-manasseh",
    "book": "2 Chronicles",
    "testament": "old",
    "reference": "2 Chronicles 33:1-20",
    "category": "Repentance",
    "difficulty": "champion",
    "prompt": "What happened to wicked King Manasseh that led him to humble himself?",
    "choices": [
      "He was struck with leprosy",
      "His sons rebelled",
      "Assyrian captains captured him with hooks and chains and took him to Babylon",
      "An earthquake destroyed his palace"
    ],
    "correctIndex": 2,
    "verse": "When he was in affliction, he besought the LORD his God, and humbled himself greatly. (2 Chronicles 33:12)",
    "explanation": {
      "who": "Manasseh rebuilt idols, practised sorcery and shed innocent blood.",
      "what": "In captivity he prayed; God restored him to Jerusalem.",
      "when": "During his long fifty-five-year reign over Judah.",
      "where": "From Jerusalem to Babylon and back.",
      "why": "God pursued even Judah's most idolatrous king with discipline.",
      "how": "Restored, Manasseh removed idols and repaired God's altar.",
      "spiritualTruth": "No sinner who truly humbles himself is beyond mercy.",
      "pointsToJesus": "Jesus receives the worst sinners who repent, as with the thief.",
      "cultureToday": "Do not write off people with the darkest pasts."
    }
  },
  {
    "id": "2ch-cyrus-end",
    "book": "2 Chronicles",
    "testament": "old",
    "reference": "2 Chronicles 36:22-23",
    "category": "Exile",
    "difficulty": "disciple",
    "prompt": "How does 2 Chronicles end?",
    "choices": [
      "With Jerusalem's destruction",
      "With Solomon's death",
      "With Josiah's Passover",
      "With Cyrus of Persia decreeing that exiles may return and rebuild God's house"
    ],
    "correctIndex": 3,
    "verse": "Who is there among you of all his people? The LORD his God be with him, and let him go up. (2 Chronicles 36:23)",
    "explanation": {
      "who": "Cyrus king of Persia issued a proclamation after conquering Babylon.",
      "what": "He charged the returned exiles to build God's house in Jerusalem.",
      "when": "In Cyrus's first year, after seventy years of exile.",
      "where": "Proclaimed throughout the Persian empire, aimed at Judah's exiles.",
      "why": "God fulfilled Jeremiah's word and stirred Cyrus's spirit.",
      "how": "The book ends with an open invitation: let him go up.",
      "spiritualTruth": "Judgment is not God's final word; restoration follows.",
      "pointsToJesus": "Cyrus's decree prepares the way for Jesus' birth in the land.",
      "cultureToday": "Hear God's invitation to return and rebuild."
    }
  },
  {
    "id": "ezr-cyrus-return",
    "book": "Ezra",
    "testament": "old",
    "reference": "Ezra 1:1-11",
    "category": "Return",
    "difficulty": "foundation",
    "prompt": "Which Persian king first allowed Jewish exiles to return and rebuild the temple?",
    "choices": [
      "Cyrus",
      "Darius",
      "Artaxerxes",
      "Xerxes"
    ],
    "correctIndex": 0,
    "verse": "The LORD stirred up the spirit of Cyrus king of Persia. (Ezra 1:1)",
    "explanation": {
      "who": "Cyrus decreed return and restored temple vessels Nebuchadnezzar had taken.",
      "what": "Leaders of Judah, Benjamin, priests and Levites prepared to go up.",
      "when": "In 538 BC, after Babylon fell to Persia.",
      "where": "Proclaimed across Persia; returnees headed to Jerusalem.",
      "why": "God fulfilled Jeremiah's seventy-year prophecy.",
      "how": "Neighbours strengthened returnees with silver, gold and goods.",
      "spiritualTruth": "God moves rulers to accomplish His purposes.",
      "pointsToJesus": "Return from exile preserved the line and land of Jesus' coming.",
      "cultureToday": "Trust God to open doors through unexpected authorities."
    }
  },
  {
    "id": "ezr-foundation",
    "book": "Ezra",
    "testament": "old",
    "reference": "Ezra 3:8-13",
    "category": "Temple",
    "difficulty": "disciple",
    "prompt": "When the temple foundation was laid, why was the sound of weeping mixed with shouting?",
    "choices": [
      "Workers were unpaid",
      "Older people who remembered Solomon's temple wept while others shouted for joy",
      "Rain ruined the ceremony",
      "Enemies attacked the builders"
    ],
    "correctIndex": 1,
    "verse": "Many... wept with a loud voice; and many shouted aloud for joy. (Ezra 3:12)",
    "explanation": {
      "who": "Zerubbabel and Jeshua led priests and Levites with trumpets and cymbals.",
      "what": "The modest foundation stirred grief and joy simultaneously.",
      "when": "In the second year after returning from exile.",
      "where": "On the temple site in Jerusalem.",
      "why": "Restoration was real but smaller than remembered glory.",
      "how": "Singers praised God's enduring love over the foundation.",
      "spiritualTruth": "God's new work may look small beside past glory yet be His.",
      "pointsToJesus": "Jesus promised greater glory through His presence than the building.",
      "cultureToday": "Celebrate small beginnings while honouring honest grief."
    }
  },
  {
    "id": "ezr-scribe",
    "book": "Ezra",
    "testament": "old",
    "reference": "Ezra 7:1-10",
    "category": "Law",
    "difficulty": "disciple",
    "prompt": "What threefold resolve defined Ezra the scribe?",
    "choices": [
      "To build, fight and rule",
      "To sing, prophesy and anoint",
      "To study God's law, do it, and teach it in Israel",
      "To copy, translate and sell scrolls"
    ],
    "correctIndex": 2,
    "verse": "Ezra had prepared his heart to seek the law of the LORD, and to do it, and to teach. (Ezra 7:10)",
    "explanation": {
      "who": "Ezra, a priest descended from Aaron, came from Babylon under Artaxerxes.",
      "what": "God's good hand was on him for the journey and mission.",
      "when": "Decades after the first return, in the fifth century BC.",
      "where": "From Babylon to Jerusalem.",
      "why": "Returned Israel needed teaching to live by God's law.",
      "how": "Study preceded practice, and practice preceded teaching.",
      "spiritualTruth": "Credible teaching grows from personal obedience.",
      "pointsToJesus": "Jesus taught with authority because He perfectly obeyed the Father.",
      "cultureToday": "Study Scripture, obey it, then teach others."
    }
  },
  {
    "id": "ezr-opposition",
    "book": "Ezra",
    "testament": "old",
    "reference": "Ezra 4:1-24",
    "category": "Opposition",
    "difficulty": "scholar",
    "prompt": "How did local opponents first try to stop the temple rebuilding?",
    "choices": [
      "By burning the timber",
      "By bribing Cyrus",
      "By flooding the site",
      "By offering to help, then discouraging the builders and hiring counsellors against them"
    ],
    "correctIndex": 3,
    "verse": "Then the people of the land weakened the hands of the people of Judah. (Ezra 4:4)",
    "explanation": {
      "who": "Adversaries of Judah and Benjamin approached Zerubbabel.",
      "what": "Refused partnership, they intimidated builders and lobbied Persian kings.",
      "when": "From Cyrus's reign through Darius and Artaxerxes.",
      "where": "In Jerusalem and at the Persian court.",
      "why": "Mixed worship and political control threatened the restored community.",
      "how": "Letters accusing Jerusalem of rebellion halted work for years.",
      "spiritualTruth": "God's work often faces discouragement and bureaucracy, not only force.",
      "pointsToJesus": "Jesus faced false accusations yet finished His mission.",
      "cultureToday": "Persevere through slow opposition with prayer and documentation."
    }
  },
  {
    "id": "ezr-confession",
    "book": "Ezra",
    "testament": "old",
    "reference": "Ezra 9:1-15",
    "category": "Repentance",
    "difficulty": "champion",
    "prompt": "What sin among returned exiles made Ezra tear his garments and pray?",
    "choices": [
      "Intermarriage with surrounding peoples and their idolatrous practices",
      "Refusing to rebuild the wall",
      "Withholding tithes from Levites",
      "Offering sacrifices to Baal in the temple"
    ],
    "correctIndex": 0,
    "verse": "Our iniquities are increased over our head. (Ezra 9:6)",
    "explanation": {
      "who": "Officials reported leaders and priests had married foreign women.",
      "what": "Ezra sat appalled, then confessed Israel's guilt at the evening sacrifice.",
      "when": "After Ezra's arrival from Babylon.",
      "where": "Before the temple in Jerusalem.",
      "why": "Compromise threatened the holy seed and repeated pre-exile patterns.",
      "how": "Ezra included himself in confession though personally innocent.",
      "spiritualTruth": "Leaders should grieve communal sin, not only condemn it.",
      "pointsToJesus": "Jesus interceded for sinners, bearing guilt not His own.",
      "cultureToday": "Confess shared failures humbly before proposing fixes."
    }
  },
  {
    "id": "neh-cupbearer",
    "book": "Nehemiah",
    "testament": "old",
    "reference": "Nehemiah 1:1-11",
    "category": "Prayer",
    "difficulty": "foundation",
    "prompt": "What was Nehemiah's job in Persia when he heard Jerusalem's walls were broken?",
    "choices": [
      "Royal scribe",
      "Cupbearer to King Artaxerxes",
      "Temple treasurer",
      "Army commander"
    ],
    "correctIndex": 1,
    "verse": "I was the king's cupbearer. (Nehemiah 1:11)",
    "explanation": {
      "who": "Nehemiah, a Jewish exile, served Artaxerxes at Susa.",
      "what": "He wept, fasted and prayed, confessing Israel's sins.",
      "when": "In the twentieth year of Artaxerxes, about 445 BC.",
      "where": "At Susa, the Persian winter capital.",
      "why": "Jerusalem lay defenceless and its people in disgrace.",
      "how": "Months of prayer preceded his bold request to the king.",
      "spiritualTruth": "God positions people in unlikely places for His purposes.",
      "pointsToJesus": "Nehemiah's intercession echoes Jesus' priestly prayer for His people.",
      "cultureToday": "Pray long and specifically before acting on a burden."
    }
  },
  {
    "id": "neh-wall-52",
    "book": "Nehemiah",
    "testament": "old",
    "reference": "Nehemiah 6:15-16",
    "category": "Rebuilding",
    "difficulty": "foundation",
    "prompt": "How long did rebuilding Jerusalem's wall take under Nehemiah?",
    "choices": [
      "Twelve years",
      "Seven months",
      "Fifty-two days",
      "Three years"
    ],
    "correctIndex": 2,
    "verse": "So the wall was finished... in fifty and two days. (Nehemiah 6:15)",
    "explanation": {
      "who": "Nehemiah organised families to build sections near their homes.",
      "what": "Workers built with a tool in one hand and weapon in the other.",
      "when": "In 445 BC, despite Sanballat and Tobiah's threats.",
      "where": "Around Jerusalem's ruined walls and gates.",
      "why": "A protected city was needed for worship and community life.",
      "how": "Prayer, guards, shared labour and refusal of distractions sped the work.",
      "spiritualTruth": "United, focused work under God accomplishes surprising things.",
      "pointsToJesus": "Jesus builds His church and gates of hell will not prevail.",
      "cultureToday": "Assign clear sections, guard against distraction, and finish."
    }
  },
  {
    "id": "neh-sanballat",
    "book": "Nehemiah",
    "testament": "old",
    "reference": "Nehemiah 4:1-23",
    "category": "Opposition",
    "difficulty": "disciple",
    "prompt": "How did Nehemiah answer Sanballat and Tobiah's mockery of the wall?",
    "choices": [
      "He stopped work to negotiate",
      "He asked Persia for soldiers",
      "He mocked them in return publicly",
      "He prayed, set a guard day and night, and kept building"
    ],
    "correctIndex": 3,
    "verse": "We made our prayer unto our God, and set a watch against them day and night. (Nehemiah 4:9)",
    "explanation": {
      "who": "Sanballat the Horonite and Tobiah the Ammonite ridiculed the Jews.",
      "what": "Nehemiah combined prayer with practical defence.",
      "when": "During the fifty-two days of wall building.",
      "where": "At Jerusalem's wall, with enemies surrounding Judah.",
      "why": "Mockery aimed to stop work through shame and fear.",
      "how": "Builders worked armed; a trumpeter rallied defenders to threatened spots.",
      "spiritualTruth": "Faith prays and also takes sensible precautions.",
      "pointsToJesus": "Jesus endured mockery without abandoning His mission.",
      "cultureToday": "Answer ridicule with prayer, vigilance and continued work."
    }
  },
  {
    "id": "neh-law-reading",
    "book": "Nehemiah",
    "testament": "old",
    "reference": "Nehemiah 8:1-18",
    "category": "Law",
    "difficulty": "disciple",
    "prompt": "What happened when Ezra read the Law to the assembled people?",
    "choices": [
      "They wept, then were told not to grieve but to feast, for the joy of the LORD is their strength",
      "They demanded a king",
      "They tore down the wall",
      "They left Jerusalem for Booths in Samaria"
    ],
    "correctIndex": 0,
    "verse": "The joy of the LORD is your strength. (Nehemiah 8:10)",
    "explanation": {
      "who": "Ezra read from morning to midday; Levites explained the sense.",
      "what": "Conviction brought weeping; leaders directed celebration and sharing food.",
      "when": "After the wall was finished, at the Feast of Booths season.",
      "where": "In the square before Jerusalem's Water Gate.",
      "why": "A rebuilt city needed hearts rebuilt by God's word.",
      "how": "People built booths and kept the feast as written.",
      "spiritualTruth": "Scripture convicts, then God's joy strengthens obedience.",
      "pointsToJesus": "Jesus, the Word made flesh, brings conviction and joy.",
      "cultureToday": "Read Scripture together with explanation and shared celebration."
    }
  },
  {
    "id": "neh-sabbath-gates",
    "book": "Nehemiah",
    "testament": "old",
    "reference": "Nehemiah 13:15-22",
    "category": "Reform",
    "difficulty": "scholar",
    "prompt": "How did Nehemiah stop Sabbath trading in Jerusalem?",
    "choices": [
      "He taxed merchants double",
      "He shut the gates before Sabbath and stationed Levites to guard them",
      "He banned markets entirely",
      "He moved the market outside Judah"
    ],
    "correctIndex": 1,
    "verse": "I commanded that the gates should be shut... and charged that they should not be opened till after the sabbath. (Nehemiah 13:19)",
    "explanation": {
      "who": "Nehemiah returned from Persia to find Sabbath profaned by trade.",
      "what": "He confronted nobles, closed gates and warned merchants camping outside.",
      "when": "Years after the wall and covenant renewal.",
      "where": "At Jerusalem's gates.",
      "why": "Commercial pressure was eroding covenant distinctiveness again.",
      "how": "Levites purified themselves and guarded the gates.",
      "spiritualTruth": "Reform needs structures, not only good intentions.",
      "pointsToJesus": "Jesus defended Sabbath mercy against both legalism and neglect.",
      "cultureToday": "Build practical boundaries that protect rest and worship."
    }
  },
  {
    "id": "est-vashti",
    "book": "Esther",
    "testament": "old",
    "reference": "Esther 1:1-22",
    "category": "Providence",
    "difficulty": "disciple",
    "prompt": "Why was Queen Vashti removed by King Ahasuerus?",
    "choices": [
      "She plotted against the king",
      "She refused to move to Susa",
      "She refused to come and display her beauty before the king's drunken guests",
      "She worshipped a foreign god"
    ],
    "correctIndex": 2,
    "verse": "But the queen Vashti refused to come at the king's commandment. (Esther 1:12)",
    "explanation": {
      "who": "Vashti refused Ahasuerus's summons during his lavish banquet.",
      "what": "Advisers feared wives across the empire would despise husbands.",
      "when": "Early in Ahasuerus's reign over Persia.",
      "where": "At Susa, the royal citadel.",
      "why": "Her removal opened the way for Esther's rise.",
      "how": "A royal decree barred Vashti from the king's presence.",
      "spiritualTruth": "God works providentially through court politics and human pride.",
      "pointsToJesus": "Esther's later queenship prepares deliverance pointing to Christ's rescue.",
      "cultureToday": "Trust God is at work even in unjust, messy situations."
    }
  },
  {
    "id": "est-hadassah",
    "book": "Esther",
    "testament": "old",
    "reference": "Esther 2:1-18",
    "category": "Providence",
    "difficulty": "foundation",
    "prompt": "What was Esther's Hebrew name, and who raised her?",
    "choices": [
      "Abigail, raised by Mordecai",
      "Shiphrah, raised by her mother",
      "Rizpah, raised by Saul",
      "Hadassah, raised by her cousin Mordecai"
    ],
    "correctIndex": 3,
    "verse": "He brought up Hadassah, that is, Esther, his uncle's daughter. (Esther 2:7)",
    "explanation": {
      "who": "Esther, an orphaned Jewish exile, was adopted by Mordecai.",
      "what": "She found favour with Hegai and then King Ahasuerus, becoming queen.",
      "when": "After Vashti's removal, during a search across the empire.",
      "where": "At Susa in Persia.",
      "why": "God placed Esther in the palace before Haman's plot arose.",
      "how": "Mordecai told her not to reveal her people or kindred yet.",
      "spiritualTruth": "God prepares deliverers long before the crisis is visible.",
      "pointsToJesus": "Esther's hidden identity and timing echo God's providence toward Jesus.",
      "cultureToday": "Accept placement and preparation you do not yet understand."
    }
  },
  {
    "id": "est-haman",
    "book": "Esther",
    "testament": "old",
    "reference": "Esther 3:1-15",
    "category": "Persecution",
    "difficulty": "disciple",
    "prompt": "Why did Haman plot to destroy all the Jews in Persia?",
    "choices": [
      "Mordecai refused to bow down to him",
      "Esther insulted him at a banquet",
      "Jews refused Persian taxes",
      "Mordecai stole his position"
    ],
    "correctIndex": 0,
    "verse": "Haman sought to destroy all the Jews that were throughout the whole kingdom. (Esther 3:6)",
    "explanation": {
      "who": "Haman the Agagite was promoted above all princes by Ahasuerus.",
      "what": "Mordecai's refusal to bow enraged him into genocidal revenge.",
      "when": "In the twelfth year of Ahasuerus.",
      "where": "At Susa, with decrees sent across the empire.",
      "why": "Ancient hostility between Amalek and Israel resurfaced in Haman.",
      "how": "Haman cast lots, pur, to choose the day of destruction.",
      "spiritualTruth": "Wounded pride can escalate into hatred of whole peoples.",
      "pointsToJesus": "Haman's plot foreshadows attempts to destroy Jesus and His people.",
      "cultureToday": "Refuse idolatry of status and confront pride early."
    }
  },
  {
    "id": "est-scepter",
    "book": "Esther",
    "testament": "old",
    "reference": "Esther 4:1-5:8",
    "category": "Courage",
    "difficulty": "disciple",
    "prompt": "What risk did Esther take to plead for her people?",
    "choices": [
      "She left the palace without permission",
      "She approached the king unsummoned, which meant death unless he extended his golden scepter",
      "She accused Haman before the army",
      "She refused the king's banquet"
    ],
    "correctIndex": 1,
    "verse": "If I perish, I perish. (Esther 4:16)",
    "explanation": {
      "who": "Esther fasted three days with her maidens and Susa's Jews.",
      "what": "Mordecai warned she might have come to royalty for such a time.",
      "when": "After Haman's decree set a date for the Jews' destruction.",
      "where": "In the inner court of Ahasuerus's palace at Susa.",
      "why": "Silence would not save Esther; only intercession might save her people.",
      "how": "The king extended the scepter and invited her request.",
      "spiritualTruth": "Courage accepts personal risk for others' deliverance.",
      "pointsToJesus": "Esther's intercession points to Jesus risking, and giving, His life.",
      "cultureToday": "Speak up for threatened people even at personal cost."
    }
  },
  {
    "id": "est-purim",
    "book": "Esther",
    "testament": "old",
    "reference": "Esther 9:20-32",
    "category": "Deliverance",
    "difficulty": "scholar",
    "prompt": "What feast commemorates the Jews' deliverance in Esther, and what does its name mean?",
    "choices": [
      "Booths, meaning shelters",
      "Passover, meaning passing over",
      "Purim, from pur, the lot Haman cast",
      "Dedication, meaning renewal"
    ],
    "correctIndex": 2,
    "verse": "They called these days Purim after the name of Pur. (Esther 9:26)",
    "explanation": {
      "who": "Mordecai and Esther wrote to Jews across Persia establishing the feast.",
      "what": "Sorrow turned to joy; enemies fell and Mordecai rose in honour.",
      "when": "After the thirteenth and fourteenth days of Adar.",
      "where": "Throughout the Persian empire, from India to Ethiopia.",
      "why": "God's hidden providence reversed Haman's lot and decree.",
      "how": "Feasting, gifts to friends and to the poor marked the days.",
      "spiritualTruth": "God turns intended destruction into celebration.",
      "pointsToJesus": "The cross, meant for shame, became salvation through Jesus.",
      "cultureToday": "Mark deliverances with gratitude and generosity to the poor."
    }
  }
];
