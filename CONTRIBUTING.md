# Help improve the standard

If a rule led to a useful discussion in a code review, bring that discussion here.
You can ask a question, suggest clearer wording, translate an example or review a pull request.
We welcome contributions in English and Swedish.

## Propose a change

Open an [issue](https://github.com/East-Garden/ReadableCodeStandard/issues/new) or a pull request.
For a typo or broken link, a small pull request is enough. For a rule change, include the following.

1. Name the rule ID and describe the decision a reader has to make.
2. Show a short, fictional example and explain where the current wording falls short.
3. Suggest wording and give a counterexample where the rule should still work as written.

For example, if two reviewers interpret MET-04 differently, show the call they disagree about
and explain which part of the rule would settle the question. Leave customer data and private code out.

The [Swedish edition](sv/Standard.md) governs interpretation. Under
[ARB-24](SPECIFICATION.md#arb-24), permanent changes need explicit maintainer approval.
Keep project-specific exceptions local. You can adapt the standard for your own team
without asking us to merge your changes.

## Prepare a pull request

- Keep each proposal focused. Tell us which editions, examples or checklists it affects.
  If you only write one language, say where you need help with the other.
- For an approved rule change, keep the Swedish text, [English guide](en/Standard.md) and
  [formal specification](SPECIFICATION.md) consistent. Preserve existing rule IDs.
- If you change the reader's inputs or template, follow the [build instructions](web/README.md)
  and include the regenerated `index.html`. Mention what you checked.
- If a diagnostic disagrees with the rule, report it in
  [EastGuard](https://github.com/East-Garden/EastGuard/issues/new) with a small example and the rule ID.

## License your contribution

You keep your copyright. By submitting material for inclusion, you offer it under
[CC BY-SA 4.0](LICENSE), including contributions to examples, templates and the web reader.
Only submit material you have the right to share on those terms. Credit sources and describe
your changes. [See the attribution example](README.md#use-and-adapt-the-standard).
