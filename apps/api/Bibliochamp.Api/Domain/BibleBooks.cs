// ============================================================================
// Purpose: The 66-book canon catalog (39 Old Testament, 27 New Testament)
//          with chapter counts. Single source of truth for book validation,
//          study progress, coverage reporting and question filtering.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;

// ===== Types / Interfaces =====
namespace Bibliochamp.Api.Domain;

/// <summary>One book of the Bible in canonical order.</summary>
public sealed record BibleBook(string Name, string Testament, int Chapters, int Order);

/// <summary>Canonical 66-book catalog.</summary>
public static class BibleBooks
{
    private static BibleBook Ot(string name, int chapters, int order) => new(name, DomainValues.OldTestament, chapters, order);
    private static BibleBook Nt(string name, int chapters, int order) => new(name, DomainValues.NewTestament, chapters, order);

    public static readonly IReadOnlyList<BibleBook> All = new List<BibleBook>
    {
        Ot("Genesis", 50, 1), Ot("Exodus", 40, 2), Ot("Leviticus", 27, 3), Ot("Numbers", 36, 4),
        Ot("Deuteronomy", 34, 5), Ot("Joshua", 24, 6), Ot("Judges", 21, 7), Ot("Ruth", 4, 8),
        Ot("1 Samuel", 31, 9), Ot("2 Samuel", 24, 10), Ot("1 Kings", 22, 11), Ot("2 Kings", 25, 12),
        Ot("1 Chronicles", 29, 13), Ot("2 Chronicles", 36, 14), Ot("Ezra", 10, 15), Ot("Nehemiah", 13, 16),
        Ot("Esther", 10, 17), Ot("Job", 42, 18), Ot("Psalms", 150, 19), Ot("Proverbs", 31, 20),
        Ot("Ecclesiastes", 12, 21), Ot("Song of Solomon", 8, 22), Ot("Isaiah", 66, 23), Ot("Jeremiah", 52, 24),
        Ot("Lamentations", 5, 25), Ot("Ezekiel", 48, 26), Ot("Daniel", 12, 27), Ot("Hosea", 14, 28),
        Ot("Joel", 3, 29), Ot("Amos", 9, 30), Ot("Obadiah", 1, 31), Ot("Jonah", 4, 32),
        Ot("Micah", 7, 33), Ot("Nahum", 3, 34), Ot("Habakkuk", 3, 35), Ot("Zephaniah", 3, 36),
        Ot("Haggai", 2, 37), Ot("Zechariah", 14, 38), Ot("Malachi", 4, 39),
        Nt("Matthew", 28, 40), Nt("Mark", 16, 41), Nt("Luke", 24, 42), Nt("John", 21, 43),
        Nt("Acts", 28, 44), Nt("Romans", 16, 45), Nt("1 Corinthians", 16, 46), Nt("2 Corinthians", 13, 47),
        Nt("Galatians", 6, 48), Nt("Ephesians", 6, 49), Nt("Philippians", 4, 50), Nt("Colossians", 4, 51),
        Nt("1 Thessalonians", 5, 52), Nt("2 Thessalonians", 3, 53), Nt("1 Timothy", 6, 54), Nt("2 Timothy", 4, 55),
        Nt("Titus", 3, 56), Nt("Philemon", 1, 57), Nt("Hebrews", 13, 58), Nt("James", 5, 59),
        Nt("1 Peter", 5, 60), Nt("2 Peter", 3, 61), Nt("1 John", 5, 62), Nt("2 John", 1, 63),
        Nt("3 John", 1, 64), Nt("Jude", 1, 65), Nt("Revelation", 22, 66),
    };

    /// <summary>Case-insensitive book lookup; null when the name is not a canonical book.</summary>
    public static BibleBook? Find(string? name)
        => string.IsNullOrWhiteSpace(name)
            ? null
            : All.FirstOrDefault(b => string.Equals(b.Name, name.Trim(), StringComparison.OrdinalIgnoreCase));

    public static bool IsBook(string? name) => Find(name) is not null;
}
