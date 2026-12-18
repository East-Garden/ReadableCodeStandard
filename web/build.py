"""Build the static reader with Python 3 and Pandoc. Run from the repository root."""
import re
import subprocess
from pathlib import Path


def convert(markdown):
    return subprocess.run(
        ['pandoc', '-f', 'gfm', '-t', 'html5', '--wrap=none', '--no-highlight'],
        input=markdown, check=True, capture_output=True, encoding='utf-8'
    ).stdout


def split_headings(html, level):
    pattern = rf'<h{level}[^>]*>(.*?)</h{level}>\n'
    intro, *parts = re.split(pattern, html)
    return intro, list(zip(parts[::2], parts[1::2]))


def github_links(html):
    base = 'https://github.com/East-Garden/ReadableCodeStandard/blob/main/'
    return re.sub(r'href="(en|sv)/', rf'href="{base}\1/', html)


guide = '\n'.join(path.read_text() for path in sorted(Path('en').glob('Standard-*.md')))
guide = re.sub(r'^# .*?^## ', '## ', guide, flags=re.M | re.S)
_, chapters = split_headings(convert(guide), 2)
_, formal = split_headings(convert(Path('SPECIFICATION.md').read_text()), 2)
specification = dict(formal)
rules = []
contents = []
options = []
seen = []
for number, (heading, chapter) in enumerate(chapters, start=1):
    label = heading.split('. ', 1)[1]
    identifier = f'chapter-{number}'
    contents.append(f'<a href="#{identifier}"><span>{number:02}</span>{label}</a>')
    options.append(f'<option value="{identifier}">{heading}</option>')
    rules.append(f'<section id="{identifier}"><h2><small>Chapter {number:02}</small>{label}</h2>')
    intro, groups = split_headings(chapter, 3)
    note, clauses = split_headings(specification[heading], 3)
    if number == 38:
        rules.append(f'<div class="guide">{chapter}</div><div class="formal">{github_links(note)}</div>')
    else:
        rules.append(f'<div class="guide">{intro}</div>')
        texts = dict(clauses)
        for group, body in groups:
            codes, title = group.split(' · ', 1)
            ids = re.findall(r'[A-ZÖ]+-\d\d', codes.replace('KF-04 to KF-06', 'KF-04 KF-05 KF-06'))
            seen.extend(ids)
            rules.append('<article><div class="ids">')
            for code in ids:
                rules.append(f'<a id="{code}" href="#{code}">{code}</a>')
            rules.append(f'</div><h3>{title}</h3><div class="guide">{body}</div><div class="formal">')
            for code in ids:
                text = texts.pop(code)
                if len(ids) > 1:
                    text = f'<p><b>{code}</b> {text.removeprefix("<p>")}'
                rules.append(re.sub(r'\b(MUST NOT|MUST|SHOULD NOT|SHOULD|MAY)\b', r'<strong>\1</strong>', text))
            rules.append('</div></article>')
        if texts:
            raise ValueError(f'Unmatched requirements in {heading}')
    rules.append('</section>')

if len(chapters) != 38 or len(seen) != 271 or len(set(seen)) != 271:
    raise ValueError('Expected 38 chapters and 271 distinct rules')

template = Path('web/template.html').read_text()
for key, value in {
    'CONTENTS': contents, 'OPTIONS': options, 'RULES': rules,
    'CONFORMANCE': [github_links(specification['Scope and conformance'])],
    'SECURITY': [specification['Security considerations']],
    'REFERENCES': [github_links(specification['Normative references'])]
}.items():
    template = template.replace(f'<!--{key}-->', '\n'.join(value))
Path('index.html').write_text(template)
