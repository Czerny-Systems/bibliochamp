// ============================================================================
// Purpose: Deterministic daily content. The same UTC date always yields the
//          same verse, topic, reflection, reading and challenge question on
//          every server and after every restart (SHA-256 of the date key,
//          no stored state, no randomness). Catalog entries are demo sample
//          content, labelled demo in responses.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;
using Bibliochamp.Api.Domain;

// ===== Core Logic =====
namespace Bibliochamp.Api.Services;

/// <summary>Builds the daily verse/topic/reflection/challenge for a date key.</summary>
public static class DailyService
{
    // Short, widely quoted verses with references (demo sample catalog).
    private static readonly (string Reference, string Text)[] Verses =
    {
        ("Psalm 118:24", "This is the day which the LORD hath made; we will rejoice and be glad in it."),
        ("Proverbs 3:5", "Trust in the LORD with all thine heart; and lean not unto thine own understanding."),
        ("Isaiah 40:31", "They that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles."),
        ("John 1:1", "In the beginning was the Word, and the Word was with God, and the Word was God."),
        ("Romans 8:28", "All things work together for good to them that love God."),
        ("Philippians 4:13", "I can do all things through Christ which strengtheneth me."),
        ("Joshua 1:9", "Be strong and of a good courage; be not afraid, neither be thou dismayed."),
        ("Psalm 19:14", "Let the words of my mouth, and the meditation of my heart, be acceptable in thy sight, O LORD."),
        ("Micah 6:8", "Do justly, and to love mercy, and to walk humbly with thy God."),
        ("John 15:5", "I am the vine, ye are the branches: he that abideth in me, and I in him, the same bringeth forth much fruit."),
        ("Hebrews 11:1", "Faith is the substance of things hoped for, the evidence of things not seen."),
        ("Genesis 1:1", "In the beginning God created the heaven and the earth."),
        ("Psalm 46:1", "God is our refuge and strength, a very present help in trouble."),
        ("Galatians 5:22", "The fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith."),
    };

    private static readonly (string Topic, string Summary)[] Topics =
    {
        ("Faith under pressure", "How God's people trusted Him when the outcome was not yet visible."),
        ("Covenant promises", "The promises God made, kept, and fulfilled across both testaments."),
        ("Prayer that persists", "Persistent prayer in the Psalms, the prophets, and the teaching of Jesus."),
        ("Wisdom for daily work", "Proverbs and Ecclesiastes on diligence, speech, and the fear of the LORD."),
        ("The kingdom of God", "Jesus' parables and what they reveal about the kingdom's growth and cost."),
        ("Grace and law", "How the law exposes need and grace supplies what the law could not."),
        ("Courage in exile", "Daniel, Esther, and Nehemiah: faithfulness far from home."),
        ("The good shepherd", "Shepherd imagery from Psalm 23 to John 10 and beyond."),
        ("Repentance and return", "Prophets calling God's people back, and the Father running to meet them."),
        ("The Holy Spirit", "The Spirit's work from creation to Pentecost to the church today."),
        ("Justice and mercy", "Micah, Amos, and Jesus on what God requires of His people."),
        ("Hope in suffering", "Job, Lamentations, and Romans 8 on hope that does not disappoint."),
        ("The Lamb of God", "Passover, Isaiah's servant, and the Lamb in Revelation."),
        ("Walking in the light", "John's letters on fellowship, confession, and love for one another."),
    };

    private static readonly string[] Reflections =
    {
        "Where have you seen God's faithfulness in a season that felt uncertain?",
        "What would trusting God with your whole heart change about today?",
        "Which promise of God do you need to rehearse out loud this morning?",
        "Who could you encourage with today's verse before the day ends?",
        "What is one small obedience you have been postponing?",
        "How does today's reading reshape the way you see your current trial?",
        "What would walking humbly with God look like in your next conversation?",
        "Where is God inviting you to abide rather than strive?",
        "What fruit of the Spirit is God growing in you right now?",
        "How can you make room today to listen before you speak?",
        "What does this passage teach you about who Jesus is?",
        "Which fear shrinks when you remember who God is?",
        "What would rejoicing in this day, as it is, actually require of you?",
        "How might God use your ordinary work as worship today?",
    };

    private static readonly string[] PrayerPrompts =
    {
        "Thank God for one specific mercy from the last twenty-four hours.",
        "Ask God for wisdom about the decision you keep circling.",
        "Pray today's verse back to God in your own words.",
        "Intercede by name for one person who is carrying a heavy load.",
        "Confess one place you have leaned on your own understanding.",
        "Ask the Holy Spirit to produce His fruit in a hard relationship.",
        "Praise God for who He is before asking Him for anything.",
        "Ask for courage to obey in the small thing in front of you.",
        "Pray for your church, its leaders, and its witness in your town.",
        "Thank Jesus for the cross, slowly, naming what He carried.",
        "Ask God to open your eyes to someone overlooked today.",
        "Rest in silence for two minutes, receiving God's love.",
        "Pray for strength to wait on the LORD without complaining.",
        "Ask God to make your words acceptable in His sight today.",
    };

    private static readonly string[] Readings =
    {
        "Genesis 1", "Psalm 23", "Proverbs 3", "Isaiah 40", "Micah 6",
        "Matthew 5", "Mark 1", "Luke 15", "John 1", "John 15",
        "Acts 2", "Romans 8", "Galatians 5", "Hebrews 11",
    };

    /// <summary>Normalises/validates a yyyy-MM-dd date key; null when invalid.</summary>
    public static string? NormaliseDateKey(string? value)
        => DateTime.TryParseExact(value, "yyyy-MM-dd", null,
               System.Globalization.DateTimeStyles.None, out var parsed)
            ? parsed.ToString("yyyy-MM-dd")
            : null;

    public static string TodayKey() => DateTime.UtcNow.ToString("yyyy-MM-dd");

    /// <summary>
    /// Daily content for a date. Each element is picked by an independent
    /// salted hash so verse/topic/reflection do not move in lockstep, and the
    /// challenge question is picked deterministically from the supplied pool.
    /// </summary>
    public static DailyContent ForDate(string dateKey, IReadOnlyList<Question> questionPool)
    {
        var verse = Verses[DeterministicHash.Index($"bibliochamp:daily:verse:{dateKey}", Verses.Length)];
        var topic = Topics[DeterministicHash.Index($"bibliochamp:daily:topic:{dateKey}", Topics.Length)];
        var reflection = Reflections[DeterministicHash.Index($"bibliochamp:daily:reflection:{dateKey}", Reflections.Length)];
        var prayer = PrayerPrompts[DeterministicHash.Index($"bibliochamp:daily:prayer:{dateKey}", PrayerPrompts.Length)];
        var reading = Readings[DeterministicHash.Index($"bibliochamp:daily:reading:{dateKey}", Readings.Length)];
        var challengeId = questionPool.Count == 0
            ? ""
            : questionPool[DeterministicHash.Index($"bibliochamp:daily:challenge:{dateKey}", questionPool.Count)].Id;
        return new DailyContent
        {
            DateKey = dateKey,
            VerseReference = verse.Reference,
            VerseText = verse.Text,
            Topic = topic.Topic,
            TopicSummary = topic.Summary,
            ReflectionQuestion = reflection,
            PrayerPrompt = prayer,
            ReadingReference = reading,
            ChallengeQuestionId = challengeId,
            IsDemo = true,
        };
    }
}
