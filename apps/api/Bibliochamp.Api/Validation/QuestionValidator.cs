// ============================================================================
// Purpose: Question-bank validation for admin create/update/import. A valid
//          question has a canonical book, matching testament, exactly four
//          distinct choices, an in-range correct index, and a complete
//          nine-part explanation. Import validation reuses this per item so
//          the full frontend bank can be loaded through the import endpoint.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Dtos;

// ===== Core Logic =====
namespace Bibliochamp.Api.Validation;

/// <summary>Validates question write payloads; returns human-readable errors.</summary>
public static class QuestionValidator
{
    public static List<string> Validate(QuestionWriteRequest request)
    {
        var errors = new List<string>();
        if (request is null) { errors.Add("Question payload is required."); return errors; }

        var book = BibleBooks.Find(request.Book);
        if (book is null) errors.Add($"book '{request.Book}' is not one of the 66 canonical books.");
        else if (!string.IsNullOrWhiteSpace(request.Testament) &&
                 !string.Equals(request.Testament, book.Testament, StringComparison.OrdinalIgnoreCase))
            errors.Add($"testament '{request.Testament}' does not match {book.Name} ({book.Testament}).");

        if (string.IsNullOrWhiteSpace(request.Reference)) errors.Add("reference is required.");
        if (string.IsNullOrWhiteSpace(request.Prompt)) errors.Add("prompt is required.");
        if (string.IsNullOrWhiteSpace(request.Verse)) errors.Add("verse is required.");
        if (Array.IndexOf(DomainValues.Difficulties, request.Difficulty) < 0)
            errors.Add($"difficulty must be one of: {string.Join(", ", DomainValues.Difficulties)}.");
        if (!string.IsNullOrWhiteSpace(request.Category) &&
            Array.IndexOf(DomainValues.Categories, request.Category) < 0)
            errors.Add($"category must be one of: {string.Join(", ", DomainValues.Categories)}.");

        if (request.Choices is null || request.Choices.Count != 4)
            errors.Add("choices must contain exactly four options.");
        else
        {
            if (request.Choices.Any(string.IsNullOrWhiteSpace))
                errors.Add("every choice must be non-empty.");
            if (request.Choices.Select(c => c.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).Count() != 4)
                errors.Add("choices must be distinct.");
        }
        if (request.CorrectIndex < 0 || request.CorrectIndex > 3)
            errors.Add("correctIndex must be between 0 and 3.");

        var e = request.Explanation;
        if (e is null) errors.Add("explanation is required.");
        else
        {
            if (string.IsNullOrWhiteSpace(e.Who)) errors.Add("explanation.who is required.");
            if (string.IsNullOrWhiteSpace(e.What)) errors.Add("explanation.what is required.");
            if (string.IsNullOrWhiteSpace(e.When)) errors.Add("explanation.when is required.");
            if (string.IsNullOrWhiteSpace(e.Where)) errors.Add("explanation.where is required.");
            if (string.IsNullOrWhiteSpace(e.Why)) errors.Add("explanation.why is required.");
            if (string.IsNullOrWhiteSpace(e.How)) errors.Add("explanation.how is required.");
            if (string.IsNullOrWhiteSpace(e.SpiritualTruth)) errors.Add("explanation.spiritualTruth is required.");
            if (string.IsNullOrWhiteSpace(e.PointsToJesus)) errors.Add("explanation.pointsToJesus is required.");
            if (string.IsNullOrWhiteSpace(e.CultureToday)) errors.Add("explanation.cultureToday is required.");
        }
        return errors;
    }

    /// <summary>Validates an already-materialised entity (seed/import integrity checks).</summary>
    public static List<string> Validate(Question question)
        => Validate(new QuestionWriteRequest
        {
            Id = question.Id,
            Book = question.Book,
            Testament = question.Testament,
            Reference = question.Reference,
            Category = question.Category,
            Difficulty = question.Difficulty,
            Prompt = question.Prompt,
            Choices = question.Choices,
            CorrectIndex = question.CorrectIndex,
            Verse = question.Verse,
            Explanation = question.Explanation,
        });
}
