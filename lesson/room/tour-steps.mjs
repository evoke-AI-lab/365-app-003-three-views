// Each step lists the preferred control and alternatives for this view.
const tracks = {
  "practice": {
    "id": "practice",
    "steps": [
      [
        [
          "read",
          ".primaryCue"
        ],
        [
          "question",
          ".pqPractice .pqTitle"
        ]
      ],
      [
        [
          "study",
          "#solid"
        ],
        [
          "study",
          "#projections"
        ]
      ],
      [
        [
          "answer",
          ".pqPractice"
        ]
      ],
      [
        [
          "hint",
          "[data-w=pqHint]"
        ],
        [
          "again",
          ".pqPages"
        ]
      ],
      [
        [
          "check",
          "[data-w=pqCheck]"
        ],
        [
          "question",
          ".pqPractice .pqTitle"
        ]
      ],
      [
        [
          "more",
          "[data-w=pqNext]"
        ],
        [
          "again",
          ".pqPages"
        ],
        [
          "answer",
          ".pqPractice"
        ]
      ]
    ],
    "keep": false
  },
  "twist": {
    "id": "twist",
    "steps": [
      [
        [
          "star",
          "#solid"
        ],
        [
          "star",
          ".blockstage"
        ]
      ],
      [
        [
          "pick",
          "[data-twist=ready] #projections"
        ],
        [
          "look",
          "#projections"
        ]
      ],
      [
        [
          "twist",
          "[data-twist=ready] [data-w=twistTurn]"
        ],
        [
          "undo",
          "[data-w=twistTurn]"
        ]
      ],
      [
        [
          "compare",
          "#result"
        ],
        [
          "look",
          "#projections"
        ]
      ],
      [
        [
          "size",
          ".twistSizes"
        ],
        [
          "shadow",
          "[data-w=twistView]"
        ]
      ],
      [
        [
          "next",
          "[data-do=next]:not(:disabled)"
        ],
        [
          "choose",
          "@d:levels"
        ],
        [
          "save",
          "$files"
        ]
      ]
    ],
    "keep": false
  },
  "make": {
    "id": "make",
    "steps": [
      [
        [
          "grid",
          "#matrix .matrix-grid"
        ],
        [
          "select",
          "#solid"
        ]
      ],
      [
        [
          "digits",
          "#matrix .line"
        ],
        [
          "adjust",
          ".board-bottom .line:last-child"
        ]
      ],
      [
        [
          "preview",
          "#projections"
        ]
      ],
      [
        [
          "tools",
          ".board-tools .segments"
        ],
        [
          "position",
          "#gesture"
        ]
      ],
      [
        [
          "start",
          "[data-do=publish]"
        ]
      ]
    ],
    "keep": false
  },
  "build": {
    "id": "build",
    "steps": [
      [
        [
          "target",
          "#projections"
        ],
        [
          "goal",
          "#task"
        ]
      ],
      [
        [
          "grid",
          "#matrix .matrix-grid"
        ],
        [
          "select",
          "#solid"
        ]
      ],
      [
        [
          "digits",
          "#matrix .line"
        ],
        [
          "adjust",
          ".board-bottom .line:last-child"
        ]
      ],
      [
        [
          "tools",
          ".board-tools .segments"
        ],
        [
          "position",
          "#gesture"
        ]
      ],
      [
        [
          "result",
          "#result"
        ],
        [
          "matched",
          "#matches"
        ]
      ],
      [
        [
          "review",
          "[data-do=compare]:not(:disabled)"
        ],
        [
          "next",
          "[data-do=next]:not(:disabled)"
        ],
        [
          "choose",
          "@d:levels"
        ],
        [
          "save",
          "$files"
        ]
      ]
    ],
    "keep": false
  }
}
export function chooseTrack() {
  if (document.querySelector(".pqPractice:not([hidden])")) return tracks.practice
  if (document.querySelector("[data-twist]")) return tracks.twist
  if (document.querySelector("[data-do=publish]")) return tracks.make
  return tracks.build
}
