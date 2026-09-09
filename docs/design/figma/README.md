# Figma reference (local + live connector)

## Live connector (already set up)

Cursor **Figma MCP** is authenticated as Pankaj Hadole (`user-figma` → `https://mcp.figma.com/mcp`).

**Limits:** Starter/View seat ≈ **6 tool calls / month**. Prefer local PDF rasters + assets instead of re-fetching.

## What’s stored here

| Path | What |
|------|------|
| [`../pdfs/`](../pdfs/) | Full-page PDF exports |
| [`../ref/`](../ref/) | Rasterized PDF pages at 72dpi (1920-wide, 1:1 with Figma) |
| [`NODE-MAP.md`](NODE-MAP.md) | Frame node IDs → routes → PDF filenames |
| [`page-FINAL-structure.xml`](page-FINAL-structure.xml) | Layer tree dump of page `FINAL` |

Exported page assets: `public/images/{home,about,services,membership,contact,book}/`

## File

- **Key:** `dUicbJIkqRy1K4ooAMgfT9`
- **URL:** https://www.figma.com/design/dUicbJIkqRy1K4ooAMgfT9/TLWC
- **FINAL:** PDFs in `../pdfs/` (exported from Figma) — copy + layout truth
- **Figma:** only the frame that matches that PDF; ignore splash / drafts / Duplicate Final
- **Known drift:** Home XML may still say `2000+` while `Home.pdf` shows `81,000+` → use PDF
