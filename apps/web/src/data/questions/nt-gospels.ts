/**
 * Purpose: Bibliochamp New Testament question bank — Matthew to John.
 * Real, accurate questions with full nine-field explanations and short
 * public-domain verse excerpts (KJV). Built by Czerny Systems
 * (https://www.czernysystems.com).
 */
// ===== Imports =====
import type { Question } from "../../domain/types";

// ===== Constants =====
export const NT_GOSPELS_QUESTIONS: Question[] = [
  // ----- Matthew -----
  {
    "id": "nt-matthew-01",
    "book": "Matthew",
    "testament": "new",
    "reference": "Matthew 1:20-21",
    "category": "Birth of Jesus",
    "difficulty": "foundation",
    "prompt": "Who told Joseph in a dream not to fear taking Mary as his wife, and to name her child Jesus?",
    "choices": [
      "The prophet Isaiah",
      "Mary's father",
      "An angel of the Lord",
      "A priest in the temple"
    ],
    "correctIndex": 2,
    "verse": "And she shall bring forth a son, and thou shalt call his name JESUS: for he shall save his people from their sins.",
    "explanation": {
      "who": "Joseph, a righteous descendant of David, receives the message; Mary is already pregnant by the Holy Spirit.",
      "what": "An angel explains the child's origin and gives him his name and mission before his birth.",
      "when": "Before Jesus was born, while Joseph was deciding whether to divorce Mary quietly.",
      "where": "In Joseph's dream, in Nazareth of Galilee.",
      "why": "To assure Joseph the pregnancy was God's work and reveal the child's saving purpose.",
      "how": "God spoke through a dream, and Joseph obeyed by taking Mary home and naming the child Jesus.",
      "spiritualTruth": "God keeps his promises in unexpected ways and calls ordinary people to trust and obey.",
      "pointsToJesus": "The name Jesus means the Lord saves, announcing from the start that this child rescues people from sin.",
      "cultureToday": "When God's plans disrupt ours, quiet obedience still matters more than public explanation."
    }
  },
  {
    "id": "nt-matthew-02",
    "book": "Matthew",
    "testament": "new",
    "reference": "Matthew 2:1-11",
    "category": "Birth of Jesus",
    "difficulty": "disciple",
    "prompt": "The wise men from the east followed a star to worship the newborn king. In which town did they find the child?",
    "choices": [
      "Bethlehem",
      "Nazareth",
      "Jerusalem",
      "Hebron"
    ],
    "correctIndex": 0,
    "verse": "And when they were come into the house, they saw the young child with Mary his mother, and fell down, and worshipped him.",
    "explanation": {
      "who": "Magi from the east, King Herod in Jerusalem, and Mary with the child Jesus.",
      "what": "The magi follow the star, consult Herod and the scribes, then worship Jesus and offer gold, frankincense, and myrrh.",
      "when": "After Jesus' birth, during the reign of Herod the Great.",
      "where": "The search begins in Jerusalem and ends at a house in Bethlehem of Judea.",
      "why": "Matthew shows that even Gentile seekers recognised and worshipped Israel's king while Herod plotted against him.",
      "how": "God guided the magi by a star and by Scripture quoted in Jerusalem, then warned them in a dream to avoid Herod.",
      "spiritualTruth": "True worship seeks Jesus earnestly and offers him our best, whatever our background.",
      "pointsToJesus": "Gentile worshippers at the cradle foreshadow Jesus as Saviour of all nations, not Israel only.",
      "cultureToday": "People still travel far for meaning; the magi model seeking until we find and worship Christ."
    }
  },
  {
    "id": "nt-matthew-03",
    "book": "Matthew",
    "testament": "new",
    "reference": "Matthew 5:3",
    "category": "Sermon on the Mount",
    "difficulty": "disciple",
    "prompt": "According to the first Beatitude, who are blessed because theirs is the kingdom of heaven?",
    "choices": [
      "The rich in spirit",
      "Those who never mourn",
      "The rulers of this age",
      "The poor in spirit"
    ],
    "correctIndex": 3,
    "verse": "Blessed are the poor in spirit: for theirs is the kingdom of heaven.",
    "explanation": {
      "who": "Jesus teaches his disciples and the crowds who gathered on the mountainside.",
      "what": "Jesus opens the Sermon on the Mount with blessings that reverse worldly values.",
      "when": "Early in Jesus' Galilean ministry, after calling his first disciples.",
      "where": "On a mountain in Galilee, traditionally near the Sea of Galilee.",
      "why": "To describe the character of kingdom citizens: humble people who know their need of God.",
      "how": "Jesus pronounces blessing, not on the self-sufficient, but on those who come empty-handed to God.",
      "spiritualTruth": "Spiritual poverty, admitting we cannot save ourselves, is the doorway into God's kingdom.",
      "pointsToJesus": "Jesus himself lived this humility and invites us into his kingdom by grace, not achievement.",
      "cultureToday": "A culture of self-promotion hears a counter-word: blessing begins with honest need."
    }
  },
  {
    "id": "nt-matthew-04",
    "book": "Matthew",
    "testament": "new",
    "reference": "Matthew 16:13-17",
    "category": "Confession of Peter",
    "difficulty": "scholar",
    "prompt": "At Caesarea Philippi, what did Simon Peter confess about Jesus?",
    "choices": [
      "You are Elijah returned",
      "You are the Christ, the Son of the living God",
      "You are a prophet like Moses only",
      "You are John the Baptist risen"
    ],
    "correctIndex": 1,
    "verse": "Thou art the Christ, the Son of the living God.",
    "explanation": {
      "who": "Jesus questions the Twelve; Peter answers for the group.",
      "what": "After hearing public opinions about him, Jesus asks the disciples directly, and Peter confesses his true identity.",
      "when": "Late in the Galilean ministry, shortly before Jesus predicts his death.",
      "where": "In the district of Caesarea Philippi, north of Galilee.",
      "why": "To move the disciples from curiosity about Jesus to personal confession of who he is.",
      "how": "Jesus says flesh and blood did not reveal this; the Father in heaven did.",
      "spiritualTruth": "Knowing about Jesus is not enough; saving faith confesses who he truly is.",
      "pointsToJesus": "Peter's words name Jesus as Messiah and God's Son, the foundation of the church's faith.",
      "cultureToday": "Every generation must answer Jesus' question personally, not hide behind public opinion."
    }
  },
  {
    "id": "nt-matthew-05",
    "book": "Matthew",
    "testament": "new",
    "reference": "Matthew 25:31-40",
    "category": "Parables and Judgment",
    "difficulty": "champion",
    "prompt": "In the judgment of the sheep and the goats, the King says that serving 'the least of these my brothers' is really serving whom?",
    "choices": [
      "The temple priests",
      "The King himself, Jesus",
      "The Roman governor",
      "Oneself"
    ],
    "correctIndex": 1,
    "verse": "Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me.",
    "explanation": {
      "who": "The Son of Man as King, the nations gathered before him, pictured as sheep and goats.",
      "what": "Jesus describes final judgment in which deeds of mercy to the hungry, stranger, sick, and imprisoned reveal true allegiance.",
      "when": "During Jesus' final teaching in Jerusalem, days before the cross.",
      "where": "Spoken on the Mount of Olives overlooking Jerusalem.",
      "why": "To warn that genuine faith shows itself in concrete love for vulnerable people.",
      "how": "The King identifies himself so closely with his needy people that kindness to them counts as kindness to him.",
      "spiritualTruth": "Eternal destiny is revealed in everyday mercy; faith that never serves is not living faith.",
      "pointsToJesus": "Jesus, who will judge the world, first came as the suffering servant who identifies with the lowly.",
      "cultureToday": "Feeding, welcoming, and visiting remain frontline Christian witness in every city today."
    }
  },
  // ----- Mark -----
  {
    "id": "nt-mark-01",
    "book": "Mark",
    "testament": "new",
    "reference": "Mark 1:2-11",
    "category": "Beginning of the Gospel",
    "difficulty": "foundation",
    "prompt": "Who baptised Jesus in the Jordan River at the start of Mark's Gospel?",
    "choices": [
      "Peter",
      "Nicodemus",
      "The high priest",
      "John the Baptist"
    ],
    "correctIndex": 3,
    "verse": "And it came to pass in those days, that Jesus came from Nazareth of Galilee, and was baptized of John in Jordan.",
    "explanation": {
      "who": "John the Baptist, preaching repentance, and Jesus arriving from Nazareth.",
      "what": "John prepares the way as Isaiah foretold, then baptises Jesus; the heavens open and the Spirit descends like a dove.",
      "when": "At the very beginning of Jesus' public ministry, around AD 27-29.",
      "where": "In the Jordan River, in the wilderness region of Judea.",
      "why": "To mark Jesus' public identification with sinners and the Father's public approval of his Son.",
      "how": "As Jesus rises from the water, the Father's voice declares him the beloved Son.",
      "spiritualTruth": "Jesus begins not by demanding service but by humbly standing with those he came to save.",
      "pointsToJesus": "The baptism launches Jesus' mission and reveals him as God's Son anointed by the Spirit.",
      "cultureToday": "Public beginnings still matter: baptism remains a visible declaration of allegiance to Christ."
    }
  },
  {
    "id": "nt-mark-02",
    "book": "Mark",
    "testament": "new",
    "reference": "Mark 2:1-12",
    "category": "Miracles",
    "difficulty": "disciple",
    "prompt": "How did four men get their paralysed friend in front of Jesus in a crowded house in Capernaum?",
    "choices": [
      "They lowered him through an opening in the roof",
      "They pushed through the front door",
      "They waited until the crowd left",
      "They sent him in on a donkey"
    ],
    "correctIndex": 0,
    "verse": "When Jesus saw their faith, he said unto the sick of the palsy, Son, thy sins be forgiven thee.",
    "explanation": {
      "who": "Four friends, a paralysed man on a mat, Jesus, and scribes watching critically.",
      "what": "The friends dig through the roof and lower the man; Jesus first forgives his sins, then heals him to prove his authority.",
      "when": "Early in Jesus' ministry, after returning to Capernaum.",
      "where": "Inside a house in Capernaum, so crowded there was no room at the door.",
      "why": "To show Jesus has authority on earth to forgive sins, not only to heal bodies.",
      "how": "Persistent faith found a way through the roof, and Jesus answered with forgiveness and healing.",
      "spiritualTruth": "Bringing people to Jesus in faith can change their lives forever.",
      "pointsToJesus": "The Son of Man claims God's own prerogative to forgive, pointing to his divine identity.",
      "cultureToday": "Creative, stubborn love for friends still opens roofs that polite distance never will."
    }
  },
  {
    "id": "nt-mark-03",
    "book": "Mark",
    "testament": "new",
    "reference": "Mark 4:35-41",
    "category": "Miracles",
    "difficulty": "disciple",
    "prompt": "During a fierce storm on the Sea of Galilee, what did Jesus do before rebuking the wind and waves?",
    "choices": [
      "He rowed with the disciples",
      "He walked on the water",
      "He slept in the stern on a cushion",
      "He cast out a demon"
    ],
    "correctIndex": 2,
    "verse": "Peace, be still. And the wind ceased, and there was a great calm.",
    "explanation": {
      "who": "Jesus and the Twelve, several of them experienced fishermen, crossing the lake at evening.",
      "what": "A storm swamps the boat while Jesus sleeps; the terrified disciples wake him, and he stills the sea with a word.",
      "when": "After a day of parable teaching beside the lake.",
      "where": "On the Sea of Galilee, crossing to the other side at nightfall.",
      "why": "To reveal Jesus' authority over nature and expose the disciples' little faith.",
      "how": "Jesus speaks to wind and sea as their Maker, and immediately there is a great calm.",
      "spiritualTruth": "The presence of Jesus in the boat is security even when circumstances feel out of control.",
      "pointsToJesus": "Only God commands the sea in the Old Testament; Jesus does what God does.",
      "cultureToday": "Anxiety in life's storms is answered not by denial but by turning to the one in the boat."
    }
  },
  {
    "id": "nt-mark-04",
    "book": "Mark",
    "testament": "new",
    "reference": "Mark 10:46-52",
    "category": "Miracles",
    "difficulty": "scholar",
    "prompt": "What did blind Bartimaeus cry out repeatedly as Jesus left Jericho, despite people telling him to be quiet?",
    "choices": [
      "Teacher, give me money",
      "Lord, send away this crowd",
      "Jesus, Son of David, have mercy on me",
      "Son of David, make me king"
    ],
    "correctIndex": 2,
    "verse": "And Jesus said unto him, Go thy way; thy faith hath made thee whole.",
    "explanation": {
      "who": "Bartimaeus, a blind beggar, the crowd, and Jesus on the road to Jerusalem.",
      "what": "Bartimaeus shouts for mercy, throws off his cloak, receives his sight, and follows Jesus on the way.",
      "when": "On Jesus' final journey to Jerusalem, shortly before the triumphal entry.",
      "where": "By the roadside outside Jericho, on the road up to Jerusalem.",
      "why": "To show persistent, humble faith receiving mercy while others try to silence it.",
      "how": "Jesus stops, calls him, asks what he wants, and heals him in response to his faith.",
      "spiritualTruth": "Crying out to Jesus for mercy is never a nuisance to him; he stops for the overlooked.",
      "pointsToJesus": "Bartimaeus names Jesus Son of David, recognising the Messiah others missed.",
      "cultureToday": "Churches today must make room for loud need instead of protecting comfortable order."
    }
  },
  {
    "id": "nt-mark-05",
    "book": "Mark",
    "testament": "new",
    "reference": "Mark 16:1-7",
    "category": "Resurrection",
    "difficulty": "champion",
    "prompt": "At the empty tomb, whom did the young man in white tell the women to go and tell, naming one disciple in particular?",
    "choices": [
      "His disciples and Peter",
      "The chief priests and Pilate",
      "Mary's family only",
      "The Roman soldiers"
    ],
    "correctIndex": 0,
    "verse": "He is risen; he is not here: behold the place where they laid him.",
    "explanation": {
      "who": "Mary Magdalene, Mary the mother of James, Salome, and a young man in a white robe at the tomb.",
      "what": "The women find the stone rolled away and hear that Jesus has risen and goes before them to Galilee.",
      "when": "Early on the first day of the week, after the Sabbath following the crucifixion.",
      "where": "At Jesus' rock tomb in a garden outside Jerusalem's walls.",
      "why": "To announce the resurrection and graciously include Peter, who had denied Jesus, in the restoration.",
      "how": "The messenger sends the women with specific words, singling out Peter for reassurance.",
      "spiritualTruth": "Failure is not final with Jesus; the risen Lord seeks out those who fell.",
      "pointsToJesus": "The resurrection vindicates Jesus as Lord and launches the church's witness.",
      "cultureToday": "Good news still travels through faithful witnesses whom society may overlook."
    }
  },
  // ----- Luke -----
  {
    "id": "nt-luke-01",
    "book": "Luke",
    "testament": "new",
    "reference": "Luke 1:26-38",
    "category": "Birth of Jesus",
    "difficulty": "foundation",
    "prompt": "Which angel told Mary she would conceive and bear a son named Jesus, who would be called Son of the Most High?",
    "choices": [
      "Michael",
      "Raphael",
      "Uriel",
      "Gabriel"
    ],
    "correctIndex": 3,
    "verse": "And, behold, thou shalt conceive in thy womb, and bring forth a son, and shalt call his name JESUS.",
    "explanation": {
      "who": "Mary, a young virgin betrothed to Joseph, and the angel Gabriel sent from God.",
      "what": "Gabriel announces a miraculous conception by the Holy Spirit; Mary responds with humble submission to God's word.",
      "when": "Six months after Elizabeth conceived John the Baptist, before Jesus' birth.",
      "where": "In Nazareth, a small town in Galilee.",
      "why": "To reveal that Jesus' origin is divine and his reign will never end, fulfilling promises to David.",
      "how": "The Holy Spirit would overshadow Mary, so the child would be holy, the Son of God.",
      "spiritualTruth": "God often begins his greatest work through humble, willing people in obscure places.",
      "pointsToJesus": "From conception Jesus is God's Son and David's heir, the promised king.",
      "cultureToday": "Saying yes to God without seeing the whole picture remains the shape of faith."
    }
  },
  {
    "id": "nt-luke-02",
    "book": "Luke",
    "testament": "new",
    "reference": "Luke 2:8-20",
    "category": "Birth of Jesus",
    "difficulty": "disciple",
    "prompt": "To whom did angels first announce Jesus' birth, sending them to find the baby lying in a manger?",
    "choices": [
      "The priests in the temple",
      "Shepherds watching their flocks at night",
      "King Herod's court",
      "The synagogue rulers in Nazareth"
    ],
    "correctIndex": 1,
    "verse": "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
    "explanation": {
      "who": "Shepherds in the fields, a multitude of angels, and Mary, Joseph, and the newborn Jesus.",
      "what": "Angels announce good news of great joy; the shepherds hurry to Bethlehem, see the child, and spread the word.",
      "when": "The night of Jesus' birth, during Caesar Augustus' census.",
      "where": "In fields near Bethlehem, then at the manger in the town.",
      "why": "To show the Saviour is for ordinary, lowly people, not only the powerful or religious elite.",
      "how": "God sent the announcement to night-shift shepherds, who believed, went, saw, and told others.",
      "spiritualTruth": "God's good news reaches people where they work, in the middle of ordinary nights.",
      "pointsToJesus": "The child in the manger is Christ the Lord, Saviour from his first breath.",
      "cultureToday": "Those who feel unseen by society are often first on God's invitation list."
    }
  },
  {
    "id": "nt-luke-03",
    "book": "Luke",
    "testament": "new",
    "reference": "Luke 10:25-37",
    "category": "Parables",
    "difficulty": "disciple",
    "prompt": "In the parable of the Good Samaritan, who stopped to help the man beaten and left half dead on the Jericho road?",
    "choices": [
      "A priest",
      "A Samaritan traveller",
      "A Levite",
      "A Roman soldier"
    ],
    "correctIndex": 1,
    "verse": "But a certain Samaritan, as he journeyed, came where he was: and when he saw him, he had compassion on him.",
    "explanation": {
      "who": "A lawyer testing Jesus, and in the parable a victim, a priest, a Levite, and a Samaritan.",
      "what": "Religious men pass by; the Samaritan binds wounds, transports the man, and pays the innkeeper for his care.",
      "when": "During Jesus' journey toward Jerusalem, in response to a lawyer's question about eternal life.",
      "where": "On the dangerous road from Jerusalem down to Jericho.",
      "why": "To redefine neighbour: not who qualifies for my love, but to whom I show mercy.",
      "how": "Compassion crosses ethnic and religious hostility and pays a real cost to help.",
      "spiritualTruth": "Loving our neighbour means costly mercy toward whoever is in front of us.",
      "pointsToJesus": "Jesus embodies this mercy, rescuing helpless people at his own expense.",
      "cultureToday": "In a divided culture, crossing the road to help an outsider is still radical witness."
    }
  },
  {
    "id": "nt-luke-04",
    "book": "Luke",
    "testament": "new",
    "reference": "Luke 15:11-32",
    "category": "Parables",
    "difficulty": "scholar",
    "prompt": "In the parable of the prodigal son, what did the father do when he saw his younger son returning from far away?",
    "choices": [
      "He waited at the gate with folded arms",
      "He sent servants to turn him away",
      "He demanded repayment first",
      "He ran to him, embraced him, and kissed him"
    ],
    "correctIndex": 3,
    "verse": "But when he was yet a great way off, his father saw him, and had compassion, and ran, and fell on his neck, and kissed him.",
    "explanation": {
      "who": "A father, a rebellious younger son who wasted his inheritance, and a resentful older brother.",
      "what": "The son squanders everything, comes to his senses in a pig field, returns confessing, and is restored with robe, ring, and feast.",
      "when": "Told while tax collectors and sinners drew near and Pharisees grumbled.",
      "where": "In the father's house and the far country where the son fell into famine.",
      "why": "To reveal God's joy over one repenting sinner and challenge self-righteous resentment.",
      "how": "The father runs, an undignified act for a patriarch, absorbing shame to restore his son.",
      "spiritualTruth": "No one is too far gone for the Father's welcome when they turn home.",
      "pointsToJesus": "Jesus tells this parable as the one who seeks and saves the lost.",
      "cultureToday": "Families and churches still wrestle with grace for returners and fairness for the faithful."
    }
  },
  {
    "id": "nt-luke-05",
    "book": "Luke",
    "testament": "new",
    "reference": "Luke 24:13-35",
    "category": "Resurrection",
    "difficulty": "champion",
    "prompt": "On the road to Emmaus, when did the two disciples finally recognise the risen Jesus?",
    "choices": [
      "When he broke bread at the table with them",
      "When he first joined them on the road",
      "When he quoted Moses to them",
      "When they reached Jerusalem"
    ],
    "correctIndex": 0,
    "verse": "And their eyes were opened, and they knew him; and he vanished out of their sight.",
    "explanation": {
      "who": "Cleopas and another disciple, walking with the unrecognised risen Jesus.",
      "what": "Jesus explains the Scriptures concerning himself, their hearts burn, and recognition comes in the breaking of bread.",
      "when": "On resurrection Sunday, the same day the women found the empty tomb.",
      "where": "On the road from Jerusalem to Emmaus, about seven miles, then at a village table.",
      "why": "To show the risen Jesus opens Scripture and is known in fellowship, turning despair into mission.",
      "how": "He interprets Moses and the prophets, then reveals himself in a familiar act of blessing and breaking bread.",
      "spiritualTruth": "Jesus meets disappointed followers on the road and rekindles hope through his word.",
      "pointsToJesus": "The crucified one is risen and present with his people, explaining his own story.",
      "cultureToday": "Table fellowship and Scripture together still open eyes to Christ's presence."
    }
  },
  // ----- John -----
  {
    "id": "nt-john-01",
    "book": "John",
    "testament": "new",
    "reference": "John 1:14",
    "category": "The Word Made Flesh",
    "difficulty": "foundation",
    "prompt": "John writes that the Word became flesh and dwelt among us. What did the witnesses see in him?",
    "choices": [
      "Only a prophet's power",
      "A king in royal robes",
      "Glory, full of grace and truth",
      "An angel in disguise"
    ],
    "correctIndex": 2,
    "verse": "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
    "explanation": {
      "who": "The eternal Word, the apostles who witnessed his life, and the Father who sent him.",
      "what": "The Word who was with God and was God takes true human nature and lives among people.",
      "when": "Announced at the opening of John's Gospel, describing the incarnation.",
      "where": "In the world he made, among Israel, in first-century Judea and Galilee.",
      "why": "To declare Jesus is fully God and fully human, revealing the Father perfectly.",
      "how": "God did not send a message only; he came himself in flesh, full of grace and truth.",
      "spiritualTruth": "Christianity rests on God entering our world, not on us climbing to him.",
      "pointsToJesus": "This verse is the incarnation in one line: Jesus is God with us.",
      "cultureToday": "A faith that values embodiment will serve real bodies and neighbourhoods, not ideas only."
    }
  },
  {
    "id": "nt-john-02",
    "book": "John",
    "testament": "new",
    "reference": "John 2:1-11",
    "category": "Signs of Jesus",
    "difficulty": "disciple",
    "prompt": "At the wedding in Cana, what was the first sign Jesus performed?",
    "choices": [
      "He healed a blind man",
      "He fed five thousand people",
      "He turned water into wine",
      "He walked on the sea"
    ],
    "correctIndex": 2,
    "verse": "This beginning of miracles did Jesus in Cana of Galilee, and manifested forth his glory; and his disciples believed on him.",
    "explanation": {
      "who": "Jesus, his mother Mary, his disciples, servants, and the master of the feast.",
      "what": "When the wine runs out, Jesus has six stone jars filled with water and it becomes excellent wine.",
      "when": "At the start of Jesus' public ministry, on the third day after calling disciples.",
      "where": "At a wedding feast in Cana of Galilee.",
      "why": "To manifest Jesus' glory and lead his disciples to believe in him.",
      "how": "At Mary's prompting and in quiet obedience by servants, Jesus transforms the ordinary into abundance.",
      "spiritualTruth": "Jesus cares about human joy and shame, not only emergencies of sickness and sin.",
      "pointsToJesus": "The sign points to Jesus as the bridegroom who brings the new wine of the kingdom.",
      "cultureToday": "Celebration and hospitality are arenas where Christ's generosity still shows."
    }
  },
  {
    "id": "nt-john-03",
    "book": "John",
    "testament": "new",
    "reference": "John 3:1-8",
    "category": "New Birth",
    "difficulty": "disciple",
    "prompt": "Jesus told Nicodemus that no one can see the kingdom of God unless what happens?",
    "choices": [
      "He is born again",
      "He keeps every tradition perfectly",
      "He becomes a Pharisee",
      "He is born in Jerusalem"
    ],
    "correctIndex": 0,
    "verse": "Except a man be born again, he cannot see the kingdom of God.",
    "explanation": {
      "who": "Nicodemus, a Pharisee and ruler of the Jews, visiting Jesus by night.",
      "what": "Jesus explains birth from above by water and the Spirit, comparing the Spirit to wind that blows where it wishes.",
      "when": "Early in Jesus' ministry, during a Passover visit to Jerusalem.",
      "where": "In Jerusalem, in a private night conversation.",
      "why": "To teach that entering God's kingdom requires new spiritual life, not religious status or effort.",
      "how": "The Holy Spirit regenerates a person, giving life that human ancestry and learning cannot.",
      "spiritualTruth": "Religion without regeneration cannot save; we need a new heart from God.",
      "pointsToJesus": "Jesus is the one who gives this new birth through his coming death and resurrection.",
      "cultureToday": "The phrase born again still challenges nominal faith to seek real transformation."
    }
  },
  {
    "id": "nt-john-04",
    "book": "John",
    "testament": "new",
    "reference": "John 4:7-26",
    "category": "Living Water",
    "difficulty": "scholar",
    "prompt": "At Jacob's well, what did Jesus offer the Samaritan woman?",
    "choices": [
      "A new husband",
      "Wealth from the well",
      "A place in the temple",
      "Living water that becomes a spring of eternal life"
    ],
    "correctIndex": 3,
    "verse": "Whosoever drinketh of the water that I shall give him shall never thirst.",
    "explanation": {
      "who": "Jesus, tired from travel, and a Samaritan woman drawing water at noon.",
      "what": "Jesus crosses ethnic and gender barriers, exposes her past gently, and reveals himself as Messiah.",
      "when": "During Jesus' journey from Judea back to Galilee through Samaria.",
      "where": "At Jacob's well near Sychar in Samaria.",
      "why": "To show salvation is offered to outsiders and true worship is in spirit and truth.",
      "how": "Conversation moves from physical water to spiritual thirst, and Jesus names himself the Christ.",
      "spiritualTruth": "Jesus satisfies the deepest thirst that relationships and religion alone cannot.",
      "pointsToJesus": "He is the Messiah who gives the Spirit, the living water promised by the prophets.",
      "cultureToday": "Honest conversation across social divides still opens doors for the gospel."
    }
  },
  {
    "id": "nt-john-05",
    "book": "John",
    "testament": "new",
    "reference": "John 21:15-19",
    "category": "Restoration of Peter",
    "difficulty": "champion",
    "prompt": "After the resurrection, how many times did Jesus ask Peter, 'Do you love me?' and commission him to feed his sheep?",
    "choices": [
      "Once",
      "Three times",
      "Seven times",
      "Twelve times"
    ],
    "correctIndex": 1,
    "verse": "Jesus saith unto him, Feed my sheep.",
    "explanation": {
      "who": "The risen Jesus and Simon Peter, who had denied him three times.",
      "what": "Over breakfast by the sea, Jesus restores Peter with three questions matching three denials and commissions him to shepherd the flock.",
      "when": "After the resurrection, during Jesus' appearances before the ascension.",
      "where": "On the shore of the Sea of Galilee, after a miraculous catch of fish.",
      "why": "To restore a fallen disciple to love and leadership rather than discard him.",
      "how": "Jesus meets Peter's failure with grace and a task, foretelling Peter's faithful death.",
      "spiritualTruth": "Grace does not merely forgive the past; it recommissions us for service.",
      "pointsToJesus": "The good shepherd entrusts his sheep to restored sinners who love him.",
      "cultureToday": "Leaders who have failed publicly can still be restored through honest love and accountability."
    }
  },
];

// ===== Exports =====
/** Alias matching the question-bank index import name. */
export const gospelsQuestions = NT_GOSPELS_QUESTIONS;
export default NT_GOSPELS_QUESTIONS;
