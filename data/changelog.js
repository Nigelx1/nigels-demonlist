"use strict";
// -----------------------------------------------------------------------------
// LIST CHANGELOG - newest entry first.
//
// Add an entry whenever the list changes: a demon added / moved / removed, a
// scoring or tier tweak, anything worth a note. Rendered on /changelog/ and
// teased in the demonlist sidebar.
//
//   { date: "YYYY-MM-DD", items: [ ...one or more of the below... ] }
//
//   { kind: "add",    demon: "Name", demonId: 12345, at: 4,   text?: "why" }
//   { kind: "move",   demon: "Name", demonId: 12345, from: 6, to: 3 }
//   { kind: "remove", demon: "Name",                 from: 40, text?: "why" }
//   { kind: "note",   text: "free-form note" }
//
// demonId is optional (links to the demon page when it's present and the demon
// is still on the list). text is an optional extra clause on any kind.
//
// This file also drives each demon page's "Position History" table
// (DL.positionHistoryFor): the initial order is reconstructed by undoing every
// add/move/remove logged here, so ALWAYS log a position change as an `add`
// (with `at`), `move` (with `from` + `to`) or `remove` (with `from`) - an
// unlogged reorder would desync the history. `text` on a `move` becomes that
// row's reason verbatim.
// -----------------------------------------------------------------------------

// Notes on the entries below (moved here when the file became the JSON layout
// the mod page writes, 2026-10-12):
//   newest first: the rating refresh came after Zafari went in
//   high position -> low so the position-history replay inserts low -> high
//   ordered high position number -> low so the position-history replay
//   (which reverses items within an entry) inserts them low -> high

window.CHANGELOG = [
  {
    "date": "2026-12-17",
    "items": [
      {
        "kind": "move",
        "demon": "Space Invaders",
        "demonId": 102343052,
        "from": 30,
        "to": 29,
        "text": "GD Demon Ladder rating refresh - Tidal Line 10.2 → 10.12"
      },
      {
        "kind": "add",
        "demon": "Living Open",
        "demonId": 96716452,
        "at": 44,
        "text": "Nigel's clear"
      },
      {
        "kind": "add",
        "demon": "Future Funk II",
        "demonId": 59626284,
        "at": 11,
        "text": "Nigel's clear"
      }
    ]
  },
  {
    "date": "2026-12-15",
    "items": [
      {
        "kind": "move",
        "demon": "Tidal Line",
        "demonId": 104968496,
        "from": 30,
        "to": 28,
        "text": "GD Demon Ladder rating refresh - Tidal Line 10.1 → 10.2"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "items": [
      {
        "kind": "add",
        "demon": "Super Mario Wave",
        "demonId": 72240540,
        "at": 17,
        "text": "Nigel's clear"
      }
    ]
  },
  {
    "date": "2026-12-13",
    "items": [
      {
        "kind": "add",
        "demon": "Inane Demon",
        "demonId": 89743050,
        "at": 21,
        "text": "Nigel's clear"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "items": [
      {
        "kind": "move",
        "demon": "Space Circles",
        "demonId": 9864147,
        "from": 54,
        "to": 53,
        "text": "GD Demon Ladder rating refresh - White Space 2.89 → 2.88"
      },
      {
        "kind": "move",
        "demon": "Retro Circles",
        "demonId": 14000484,
        "from": 53,
        "to": 52,
        "text": "GD Demon Ladder rating refresh - White Space 2.89 → 2.88"
      },
      {
        "kind": "move",
        "demon": "tower descent",
        "demonId": 92742742,
        "from": 28,
        "to": 27,
        "text": "GD Demon Ladder rating refresh - Tidal Line 10.19 → 10.1"
      },
      {
        "kind": "move",
        "demon": "Space Invaders",
        "demonId": 102343052,
        "from": 27,
        "to": 26,
        "text": "GD Demon Ladder rating refresh - Tidal Line 10.19 → 10.1"
      }
    ]
  },
  {
    "date": "2026-11-21",
    "items": [
      {
        "kind": "add",
        "demon": "PXTTXRN SXXKXR",
        "demonId": 81391957,
        "at": 59,
        "text": "Nigel's clear"
      }
    ]
  },
  {
    "date": "2026-10-26",
    "items": [
      {
        "kind": "note",
        "text": "Jack also cleared red alert."
      }
    ]
  },
  {
    "date": "2026-10-25",
    "items": [
      {
        "kind": "note",
        "text": "Jack also cleared CraZy II."
      },
      {
        "kind": "add",
        "demon": "Sakupen Egg",
        "demonId": 58002670,
        "at": 33,
        "text": "Jack's clear"
      }
    ]
  },
  {
    "date": "2026-10-18",
    "items": [
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 2 levels drifted (Nilscapes 17.03 → 17.04, Poltergeist 15.94 → 15.95)."
      },
      {
        "kind": "add",
        "demon": "Blue Hell",
        "demonId": 11317271,
        "at": 60,
        "text": "Nigel's clear"
      }
    ]
  },
  {
    "date": "2026-10-12",
    "items": [
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 18 levels drifted (Bloodbath 23.97 → 23.98, Steel Terrors 21.52 → 21.5, Bad Trip 17.92 → 17.93, BuTiTi II 17.8 → 17.79, Nilscapes 17.04 → 17.03, Dream Travel 16.78 → 16.79, CraZy II 15.3 → 15.31, Stalemate 15.2 → 15.21, Game Time 15.06 → 15.08, Future Funk 12.96 → 12.95, Tidal Line 10.22 → 10.24, Space Invaders 10.18 → 10.17, Entropic Dreams 9.93 → 9.94, Biru 9.85 → 9.86, penguin industries 5.31 → 5.3, Zafari 4.92 → 4.91, Change of Scene 3.04 → 3.05, Horizon 2.89 → 2.9)."
      },
      {
        "kind": "move",
        "demon": "Horizon",
        "demonId": 14850167,
        "from": 51,
        "to": 50,
        "text": "GD Demon Ladder rating refresh - Horizon 2.89 → 2.9"
      }
    ]
  },
  {
    "date": "2026-10-06",
    "items": [
      {
        "kind": "note",
        "text": "The list follows the AREDL now: extremes are ordered and scored by their AREDL placement, and everything else by its GD Demon Ladder rating on the same scale (a curve fit to the whole AREDL turns a placement into a rating). Points shift for everyone."
      },
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 4 levels drifted (Game Time 15.05 → 15.06, Future Funk 12.95 → 12.96, Tidal Line 10.15 → 10.22, well being spot 3.61 → 3.62)."
      },
      {
        "kind": "move",
        "demon": "Tidal Line",
        "demonId": 104968496,
        "from": 27,
        "to": 26,
        "text": "GD Demon Ladder rating refresh - Tidal Line 10.15 → 10.22"
      }
    ]
  },
  {
    "date": "2026-10-04",
    "items": [
      {
        "kind": "note",
        "text": "GDDL ratings refreshed - 29 levels had drifted since they were added, so everyone's points shift a little."
      },
      {
        "kind": "move",
        "demon": "Theory of Everything 2",
        "demonId": 2,
        "from": 49,
        "to": 48,
        "text": "GDDL rating refresh - Theory of Everything 2 3.04 → 3.05, Change of Scene 3.04"
      },
      {
        "kind": "move",
        "demon": "Space Invaders",
        "demonId": 102343052,
        "from": 27,
        "to": 26,
        "text": "GDDL rating refresh - Space Invaders 10.21 → 10.18, Tidal Line 10.23 → 10.15"
      },
      {
        "kind": "add",
        "demon": "Zafari",
        "demonId": 29619645,
        "at": 40,
        "text": "Nigel's clear - Rustam's first 2.1 level, an Easy Demon"
      }
    ]
  },
  {
    "date": "2026-09-06",
    "items": [
      {
        "kind": "add",
        "demon": "Lit Fuse",
        "demonId": 15122517,
        "at": 16,
        "text": "ufplayer's clear - KrmaL's first solo, an Insane Demon"
      },
      {
        "kind": "add",
        "demon": "Bad Trip",
        "demonId": 59948178,
        "at": 10,
        "text": "ufplayer's clear - Loltad's one-man megacollab"
      },
      {
        "kind": "add",
        "demon": "HyperSonic",
        "demonId": 30219145,
        "at": 7,
        "text": "ufplayer's clear - the ViPriN Sonic megacollab"
      },
      {
        "kind": "add",
        "demon": "Steel Terrors",
        "demonId": 119653522,
        "at": 6,
        "text": "ufplayer's clear - a DreamZoneGD Extreme Demon"
      },
      {
        "kind": "note",
        "text": "ufplayer also cleared Supersonic (already #14). They move to #2 on the leaderboard, past Juice."
      }
    ]
  },
  {
    "date": "2026-09-04",
    "items": [
      {
        "kind": "add",
        "demon": "tower descent",
        "demonId": 92742742,
        "at": 24,
        "text": "ufplayer's clear - a pocke Hard Demon"
      },
      {
        "kind": "add",
        "demon": "CraZy II",
        "demonId": 47620786,
        "at": 16,
        "text": "ufplayer's clear - DavJT's Insane Demon"
      },
      {
        "kind": "add",
        "demon": "Fool Moon Paranoid",
        "demonId": 87932531,
        "at": 13,
        "text": "ufplayer's clear - an unne Insane Demon"
      },
      {
        "kind": "add",
        "demon": "Worse Trip",
        "demonId": 78248443,
        "at": 2,
        "text": "ufplayer's clear - Loltad's Extreme Demon, straight in at #2"
      },
      {
        "kind": "note",
        "text": "New member: ufplayer, from Mexico. Trying to beat LIMBO."
      }
    ]
  },
  {
    "date": "2026-09-01",
    "items": [
      {
        "kind": "add",
        "demon": "HeLL",
        "demonId": 25706351,
        "at": 23,
        "text": "jd's clear - a Serponge Medium Demon"
      },
      {
        "kind": "note",
        "text": "Jack (now listed from California) logged clears on Future Funk, Nine Circles, Skeletal Shenanigans, DeCode, Deadlocked, ToE2 and Clubstep."
      },
      {
        "kind": "note",
        "text": "List created - 65 demons imported from our gdladder.com profiles (every non-platformer completion), ranked hardest-first by GD Demon Ladder's difficulty rating."
      },
      {
        "kind": "note",
        "text": "Tiers set: the top 20 are the Main List and everything after that is the Extended List. No Legacy tier."
      },
      {
        "kind": "note",
        "text": "Every demon now has its GD Demon Ladder showcase video and thumbnail."
      }
    ]
  }
];
