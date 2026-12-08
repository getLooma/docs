# Fonts for the Open Graph images

`astro-og-canvas` (`src/pages/og/[...route].ts`) needs TTF files, so these are vendored. The
site's own text is set from the pinned `@fontsource-variable` packages (`src/styles/brand.css`),
not from these files. All are under the SIL Open Font License 1.1 ([`OFL.txt`](OFL.txt)).

| File            | Font                | sha256                                                             |
| --------------- | ------------------- | ------------------------------------------------------------------ |
| `inter-400.ttf` | Inter Regular       | `7c7c718a62e315a83fb5b5b0b086028bae10fc153701cf0f0b168e5f5a0c28f9` |
| `sora-600.ttf`  | Sora SemiBold (600) | `99f8415d8cdd84f4deaaab49749e86560cead1ae69354594faef9204311246dd` |

## How `sora-600.ttf` is made

Sora is published as a variable font only. `sora-600.ttf` is that font instanced at `wght=600`
(openspec change `docs-brand`, design.md D6). Sora declares no Reserved Font Name, so the OFL
allows this modified copy under its own name.

- Source: `@fontsource-variable/sora` 5.3.0, file `files/sora-latin-wght-normal.woff2`
  (sha256 `fa26406eeda9a3c6ec3d9ea8813c3045d6dc755e30c716d5c094e8ef43be5a7f`), Sora
  "Version 2.000".
- Tool: fontTools 4.63.0 and Brotli, from the nixpkgs revision pinned in `flake.lock`
  (`31ecbaca1bdefa45dffc409f0250bd8039ea0010`). The output is byte-identical on every run.

From the repository root, after `pnpm install`:

```sh
P=github:NixOS/nixpkgs/31ecbaca1bdefa45dffc409f0250bd8039ea0010
cat > /tmp/sora.py <<'PY'
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
font = TTFont(sys.argv[1])
font.flavor = None
inst = instantiateVariableFont(font, {"wght": 600}, updateFontNames=True)
inst.save(sys.argv[2], reorderTables=True)
PY
nix shell --impure --expr "(builtins.getFlake \"$P\").legacyPackages.\${builtins.currentSystem}.python3.withPackages (ps: [ps.fonttools ps.brotli])" \
  -c python3 -I /tmp/sora.py node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2 src/fonts/sora-600.ttf
shasum -a 256 src/fonts/sora-600.ttf
```
