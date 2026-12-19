![EastGarden Readable Code Standard](assets/banner.svg)

# EastGarden Readable Code Standard

A C# and .NET standard for keeping business decisions easy to follow, making state changes explicit
and testing the behavior that matters to callers.

## Version 1.0

[Open the web reader](https://east.garden/standard/) to search the practical guide
and formal specification by rule ID or keyword.

[Check your code](https://east.garden/standard/check/) with EastGuard. Paste C# or open a single
`.cs` file. The checks run in your browser and cover a subset of the standard.

Read the [formal specification](SPECIFICATION.md) for requirements and exceptions.
Use the [one-page review sheet](assets/review-sheet.pdf) for a quick pass through a change.

To read offline, download the repository and open `index.html`. See the [build instructions](web/README.md)
to regenerate the reader.

| Resource | English | Svenska |
|---|---|---|
| Practical guide | [38 chapters](en/Standard.md) | [Fullständig standard](sv/Standard.md) |
| Code review | [Checklist](en/Review.md) | [Checklista](sv/Kodgranskningschecklista.md) |
| Coding agents | [Working guide](en/AgentGuide.md) | [Arbetsinstruktioner](sv/AGENTS.md) |
| API example | [Client walkthrough](en/ApiClientExample.md) | [Klientkod](sv/ApiKlientExempel.cs) |
| New projects | [EditorConfig](en/.editorconfig) | [EditorConfig](sv/.editorconfig) |

The Swedish edition governs interpretation. The English guide condenses examples and retains all 271 rule IDs.
Version 1.0 includes the 18 December 2026 amendment to MET-04.

## Applying a rule

MET-04 asks you to name the result of a business operation before passing it on.
This makes each step visible when reviewing a change.

```csharp
var customer = LoadCustomer(id);
var invoice = CreateInvoice(customer);
await SendInvoiceAsync(invoice, cancellationToken);
```

[EastGuard](https://github.com/East-Garden/EastGuard) checks a subset of the rules locally and in the IDE.
Run `eastguard explain MET-04` to see what the check covers. Use the guide to review exceptions.

## Origins

The [original documents](https://github.com/East-Garden/EastGuard/tree/22d42395152981bad2f42ef4497bcf638b83e3cd/docs/sources)
moved here from EastGuard. The [banner](assets/banner.svg) pairs the [book logo](assets/logo.svg)
with Space Grotesk lettering and the [East Garden](https://github.com/East-Garden) wave.
