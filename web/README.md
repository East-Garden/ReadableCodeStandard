# Web reader

The reader uses the English chapters and [formal specification](../SPECIFICATION.md) as its sources.
Run `python3 web/build.py` from the repository root with Python 3.9+ and Pandoc 3 installed.
Commit the regenerated `index.html` with any content or template changes.

The [live reader](https://east.garden/standard/) is a static export served by East Garden.
To publish a revision, follow `STANDARD.md` in the website repository. The reader needs
`index.html`, `web/reader.css`, `web/reader.js` and the referenced files in `assets/`.
The [Space Grotesk license](../assets/OFL.txt) accompanies the local font.

Check both editions, a grouped heading such as KF-05, the MET-04 exceptions, search with no results
and the mobile chapter selector. Use `?edition=formal#MET-04` to link directly to a requirement.
