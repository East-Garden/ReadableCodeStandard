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

## Install EastGuard

### Global CLI

Use the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) and curl in PowerShell 7,
Bash or Zsh. In Windows PowerShell 5.1, replace `curl` with `curl.exe`.

**Run this in a trusted folder without a project file**, such as your home folder.
If the folder contains a `.csproj`, `dotnet run -` can start that project instead of the installer.

```sh
curl -fsSL https://raw.githubusercontent.com/East-Garden/EastGuard/1d098609c68c50776b2b1789277e5322fdfd5cc4/scripts/Install.cs | dotnet run -
```

The [pinned installer](https://github.com/East-Garden/EastGuard/blob/1d098609c68c50776b2b1789277e5322fdfd5cc4/scripts/Install.cs)
checks the latest stable package against its GitHub SHA-256 digest and installs EastGuard as a
global .NET tool for your account. Run `eastguard --version` to verify it. See
[installation options](https://github.com/East-Garden/EastGuard/blob/main/docs/Usage.md#installation-options)
for PATH help, the Windows x64 executable and offline installation.

### Agent skill

For Codex, send this prompt once per agent environment.

```text
Use $skill-installer to install https://github.com/East-Garden/EastGuard/tree/main/skills/eastguard
```

In the next turn, try `Use $eastguard to review the current diff against the coding standard.`
The skill includes all 271 rule IDs, the English specification and the review checklist.
It can use the global CLI for local scans. See the [skill instructions](https://github.com/East-Garden/EastGuard#install-the-agent-skill)
for other agents and the [offline ZIP](https://github.com/East-Garden/EastGuard/releases/latest).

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

## Use and adapt the standard

Anyone can follow the standard, including in commercial projects. Following its rules
does not change the license of independently written code.

[CC BY-SA 4.0](LICENSE) covers all original material in this repository, including both editions,
the specification, checklists, artwork, review sheet, code examples, EditorConfig templates
and web reader code. Third-party material keeps its own terms, including the
[Space Grotesk font](assets/OFL.txt). [EastGuard](https://github.com/East-Garden/EastGuard)
is licensed separately.

You may copy, translate, adapt and sell the material. When sharing it, credit East Garden
and contributors, link to the original where practicable, include the license or a link to it,
preserve existing notices and identify any changes. Share adaptations under CC BY-SA 4.0
or another license [permitted by the ShareAlike terms](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en#s3b).
This also applies when you share adaptations of the code examples or the reader.

For example, a team that shortens the checklist could use the following credit.

> Adapted from the [EastGarden Readable Code Standard](https://github.com/East-Garden/ReadableCodeStandard)
> by East Garden and contributors. We shortened the checklist for API reviews.
> Original and adaptation licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Help improve the standard

Which rule made you stop during a review? [Share an example](https://github.com/East-Garden/ReadableCodeStandard/issues/new)
with the rule ID and the wording you would change. We welcome proposals, translations and reviews
in English and Swedish. See [how to contribute](CONTRIBUTING.md).

## Origins

The [original documents](https://github.com/East-Garden/EastGuard/tree/22d42395152981bad2f42ef4497bcf638b83e3cd/docs/sources)
moved here from EastGuard. The [banner](assets/banner.svg) pairs the [book logo](assets/logo.svg)
with Space Grotesk lettering and the [East Garden](https://github.com/East-Garden) wave.
