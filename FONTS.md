# Self-hosted font files

The site uses only local WOFF2 assets: Plus Jakarta Sans (400, 600, 800),
JetBrains Mono (500), and Anek Bangla (400, 600). Latin and Bengali Anek
Bangla subsets are separate files and are selected using CSS `unicode-range`.
No font is fetched from a third-party host at runtime.

All three families are distributed under the SIL Open Font License. The
corresponding licence texts are kept in `assets/fonts/` and copied alongside
the generated font files.

## Upstream source downloads

- [Plus Jakarta Sans variable TTF](https://raw.githubusercontent.com/google/fonts/main/ofl/plusjakartasans/PlusJakartaSans%5Bwght%5D.ttf)
- [JetBrains Mono variable TTF](https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf)
- [Anek Bangla variable TTF](https://raw.githubusercontent.com/google/fonts/main/ofl/anekbangla/AnekBangla%5Bwdth%2Cwght%5D.ttf)
- [Plus Jakarta Sans OFL](https://raw.githubusercontent.com/google/fonts/main/ofl/plusjakartasans/OFL.txt)
- [JetBrains Mono OFL](https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/OFL.txt)
- [Anek Bangla OFL](https://raw.githubusercontent.com/google/fonts/main/ofl/anekbangla/OFL.txt)

## Download and subset

Run from the project root. Install `fonttools` with WOFF2/Brotli support before
running `fonttools` and `pyftsubset`. Temporary variable sources are kept
outside the project; only the subset files and licence texts belong in the
repository.

```sh
mkdir -p /tmp/zunahr-font-work assets/fonts
curl -fL 'https://raw.githubusercontent.com/google/fonts/main/ofl/plusjakartasans/PlusJakartaSans%5Bwght%5D.ttf' -o '/tmp/zunahr-font-work/PlusJakartaSans[wght].ttf'
curl -fL 'https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf' -o '/tmp/zunahr-font-work/JetBrainsMono[wght].ttf'
curl -fL 'https://raw.githubusercontent.com/google/fonts/main/ofl/anekbangla/AnekBangla%5Bwdth%2Cwght%5D.ttf' -o '/tmp/zunahr-font-work/AnekBangla[wdth,wght].ttf'
curl -fL 'https://raw.githubusercontent.com/google/fonts/main/ofl/plusjakartasans/OFL.txt' -o assets/fonts/OFL-Plus-Jakarta-Sans.txt
curl -fL 'https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/OFL.txt' -o assets/fonts/OFL-JetBrains-Mono.txt
curl -fL 'https://raw.githubusercontent.com/google/fonts/main/ofl/anekbangla/OFL.txt' -o assets/fonts/OFL-Anek-Bangla.txt

fonttools varLib.instancer '/tmp/zunahr-font-work/PlusJakartaSans[wght].ttf' wght=400 -o /tmp/zunahr-font-work/PlusJakartaSans-400.ttf
pyftsubset /tmp/zunahr-font-work/PlusJakartaSans-400.ttf --output-file=assets/fonts/PlusJakartaSans-Latin-400.woff2 --flavor=woff2 --unicodes='U+0000-00FF,U+2000-206F' --layout-features='*'
fonttools varLib.instancer '/tmp/zunahr-font-work/PlusJakartaSans[wght].ttf' wght=600 -o /tmp/zunahr-font-work/PlusJakartaSans-600.ttf
pyftsubset /tmp/zunahr-font-work/PlusJakartaSans-600.ttf --output-file=assets/fonts/PlusJakartaSans-Latin-600.woff2 --flavor=woff2 --unicodes='U+0000-00FF,U+2000-206F' --layout-features='*'
fonttools varLib.instancer '/tmp/zunahr-font-work/PlusJakartaSans[wght].ttf' wght=800 -o /tmp/zunahr-font-work/PlusJakartaSans-800.ttf
pyftsubset /tmp/zunahr-font-work/PlusJakartaSans-800.ttf --output-file=assets/fonts/PlusJakartaSans-Latin-800.woff2 --flavor=woff2 --unicodes='U+0000-00FF,U+2000-206F' --layout-features='*'

fonttools varLib.instancer '/tmp/zunahr-font-work/JetBrainsMono[wght].ttf' wght=500 -o /tmp/zunahr-font-work/JetBrainsMono-500.ttf
pyftsubset /tmp/zunahr-font-work/JetBrainsMono-500.ttf --output-file=assets/fonts/JetBrainsMono-Latin-500.woff2 --flavor=woff2 --unicodes='U+0000-00FF,U+2000-206F' --layout-features='*'

fonttools varLib.instancer '/tmp/zunahr-font-work/AnekBangla[wdth,wght].ttf' wdth=100 wght=400 -o /tmp/zunahr-font-work/AnekBangla-400.ttf
pyftsubset /tmp/zunahr-font-work/AnekBangla-400.ttf --output-file=assets/fonts/AnekBangla-Latin-400.woff2 --flavor=woff2 --unicodes='U+0000-00FF,U+2000-206F' --layout-features='*'
pyftsubset /tmp/zunahr-font-work/AnekBangla-400.ttf --output-file=assets/fonts/AnekBangla-Bengali-400.woff2 --flavor=woff2 --unicodes='U+0980-09FF,U+200C-200D,U+25CC' --layout-features='*'
fonttools varLib.instancer '/tmp/zunahr-font-work/AnekBangla[wdth,wght].ttf' wdth=100 wght=600 -o /tmp/zunahr-font-work/AnekBangla-600.ttf
pyftsubset /tmp/zunahr-font-work/AnekBangla-600.ttf --output-file=assets/fonts/AnekBangla-Latin-600.woff2 --flavor=woff2 --unicodes='U+0000-00FF,U+2000-206F' --layout-features='*'
pyftsubset /tmp/zunahr-font-work/AnekBangla-600.ttf --output-file=assets/fonts/AnekBangla-Bengali-600.woff2 --flavor=woff2 --unicodes='U+0980-09FF,U+200C-200D,U+25CC' --layout-features='*'
```

The build emits one `@font-face` per file with its corresponding Unicode
range. No Source Sans, Source Serif, or Noto Bengali files are part of this
site.
