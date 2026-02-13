# Copilot Metrics Report — Task 3 (Orders API)

## Tool
GitHub Copilot (VS Code)

## What Copilot Generated
- Initial Express server scaffold (routes + JSON middleware)
- Pagination slicing logic (page/limit -> offset -> slice)
- Filtering patterns (status, min/max amount, date range)
- Test scaffolding ideas (Jest/Supertest structure)
- README draft outline

## Manual Fixes / Adjustments
- PowerShell testing approach: used Invoke-RestMethod instead of curl flags
- Added strict validation: page/limit integers, limit <= 100, ISO date checks
- Made API responses consistent (meta fields + data array)
- Added edge-case tests (page overflow, empty result, invalid params)

## Copilot Contribution %
Estimated:
- ~70% AI-assisted (generated or suggested)
- ~30% manual work (debugging, validation, PowerShell, final polish)

## Acceptance Rate
- Suggestions shown: ~30–40 (approx)
- Accepted: ~24–30
- Acceptance rate: ~75%

## Time Saved
Estimated time with Copilot: ~2.5–3 hours  
Estimated time without Copilot: ~5–6 hours  
Time saved: ~2–3 hours

## 3 Key Learnings
1) Copilot is excellent for scaffolding and repetitive code, but validation and edge cases must be reviewed manually.  
2) Local debugging/testing (PowerShell, runtime errors) still requires developer reasoning.  
3) Writing tests is faster with Copilot templates, but good coverage requires adding edge cases manually.
