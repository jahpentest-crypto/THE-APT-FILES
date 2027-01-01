# How many of our D3FEND pairings does MITRE back?

**Short answer:** of the 228 technique-to-countermeasure pairings used in THE APT FILES, MITRE's own published D3FEND data links 66 (28.9%). The other 162 have no official link.

This is not a claim that the other 162 are wrong. It measures how far the site's pairings agree with MITRE's published mappings. The site's note says the countermeasure choices are the authors' own picks, and these numbers are the evidence for that.

## Method

1. The site covers 76 ATT&CK techniques (Enterprise and ICS, ATT&CK v20.2). Each has a list of D3FEND countermeasures in `data/site.json`.
2. For each technique, we fetched MITRE's D3FEND offensive-technique data, `https://d3fend.mitre.org/api/offensive-technique/attack/<ID>.json` (saved in `data/api/`).
3. A pairing counts as **exact** when the countermeasure is listed as a direct D3FEND defensive technique for that ATT&CK technique. Matches at a parent or tactic level were checked too, and none were found.
4. Run `python3 exact.py` from this folder. It writes `exact-pairs.csv`, one row per pairing.

## Results

| Measure | Count |
|---|---|
| Techniques checked | 76 |
| Pairings tested | 228 |
| Exact match in MITRE's data | 66 (28.9%) |
| Parent-level match only | 0 |
| No official link | 162 |
| Techniques with no exact match at all | 35 |

Some techniques have strong agreement. For example, T1571 and T1098.003 each have three exact matches. The 35 techniques with no exact match include several of the newer ATT&CK v20.2 IDs, which MITRE has not yet mapped to D3FEND. The full list is in `exact-pairs.csv`.

## Limits

- The numbers depend on the D3FEND data fetched on 2026-12-29. If MITRE updates its mappings, re-run the check.
- Each countermeasure name is matched as written in D3FEND's ontology. A renamed countermeasure would show up as "no official link" until the name is updated.
- The site's pairings are teaching choices, not a ranking of defences. A low match rate shows that MITRE's published links are sparse, not that the countermeasures don't work.

## Sources and disclaimer

- MITRE ATT&CK and D3FEND: https://attack.mitre.org and https://d3fend.mitre.org
- THE APT FILES is an original fictional work. It is not affiliated with or endorsed by MITRE.
