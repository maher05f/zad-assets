# clip-v1: nature sounds for the clip maker

Six files, each 60 s of mono AAC at 96 kb/s with 1.5 s fades at both ends, cut from the original and
loudness-normalised (ffmpeg loudnorm); nothing else changed. Downloaded 2026-12-03. Each original was matched to
its Commons page by SHA-1. Each page was saved as a screenshot in `pages/` (and in the app repo, `docs/licenses/clip-sounds/`).

| id | page | author | uploader | licence on the page |
|---|---|---|---|---|
| `clip-nature-wind` | [Killiney Hill Storm Floris 20250804 1537.ogg](https://commons.wikimedia.org/wiki/File:Killiney_Hill_Storm_Floris_20250804_1537.ogg) | Karlunun | Karlunun | CC0 1.0 |
| `clip-nature-birds` | [Waidachswald Oberschefflenz Abend 20250616 2005.ogg](https://commons.wikimedia.org/wiki/File:Waidachswald_Oberschefflenz_Abend_20250616_2005.ogg) | Karlunun | Karlunun | CC0 1.0 |
| `clip-nature-night` | [Spring Peeper Frogs … North Pittston PA.ogg](https://commons.wikimedia.org/wiki/File:Spring_Peeper_Frogs_(Pseudacris_crucifer)_singing_on_night_of_April_21_of_2019_in_North_Pittston_PA.ogg) | JohnDziak | JohnDziak | CC0 1.0 |
| `clip-nature-rain` | [Rain (1).ogg](https://commons.wikimedia.org/wiki/File:Rain_(1).ogg) (pdsounds 682) | ezwa | Fæ | Public domain |
| `clip-nature-waves` | [On a pebble beach.ogg](https://commons.wikimedia.org/wiki/File:On_a_pebble_beach.ogg) | earthcalling | Fæ | Public domain |
| `clip-nature-fire` | [Dry grass burning in open fireplace.ogg](https://commons.wikimedia.org/wiki/File:Dry_grass_burning_in_open_fireplace.ogg) (pdsounds 303) | ezwa | Fæ | Public domain |

Public domain was allowed by the owner (the app's D-355); the three pdsounds pages say explicitly "released into
the public domain by its author". Licence texts: `licenses/CC0-1.0.txt` and `licenses/PUBLIC-DOMAIN-pdsounds.txt`.

Heard to the end by machine (the app's D-356, `tools/sound-check.py`): Whisper forced to English and Arabic, Silero
VAD, and a check for notes and a beat. Controls first (rain with speech, wind with a tune): both rejected.
All six passed: no speech, no music (note share 0.00–0.15 against the tune's 0.75).
