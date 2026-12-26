makeLesson("S020", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        120,
        0
      ],
      [
        "dir",
        90
      ],
      [
        "set",
        "Lượt",
        0
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -120,
        0
      ],
      [
        "dir",
        -90
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lượt"
          ],
          0
        ],
        [
          [
            "set",
            "Lượt",
            1
          ],
          [
            "send",
            "Lùi"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Lùi"
      ],
      [
        "repeat",
        4,
        [
          [
            "move",
            -20
          ],
          [
            "wait",
            0.15
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Lùi"
      ],
      [
        "repeat",
        4,
        [
          [
            "move",
            -20
          ],
          [
            "wait",
            0.15
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Lượt"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "move",
        20
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 1,
    "x": 40,
    "other": -40,
    "dir": 90
  },
  "hint": "Đổi nhịp:Thử 5 lần lùi 16 bước.",
  "positions": [
    [
      120,
      0
    ],
    [
      -120,
      0
    ],
    [
      0,
      -115
    ]
  ],
  "upright": false,
  "sizes": [
    32,
    30,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cờ đỉnh cho Bướm và Chim sẻ bay lùi về giữa; Bướm vẫn hướng phải, Chim sẻ vẫn hướng trái, không quay đầu. Cờ xanh đặt lại. Bấm cờ lần nữa sau khi gặp thì không chạy tiếp.",
    "call": "Hai bạn chạm đuôi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.2
          }
        ],
        "expect": {
          "Lượt": 1,
          "x": 40,
          "other": -40,
          "dir": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Lượt": 0,
          "x": 120,
          "other": -120,
          "dir": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.2
          },
          {
            "actor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Lượt": 1,
          "x": 40,
          "other": -40
        }
      }
    ]
  },
  "rotationStyle": "left-right"
});
