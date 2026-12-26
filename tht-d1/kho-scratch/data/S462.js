makeLesson("S462", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "set",
        "Vượt",
        0
      ],
      [
        "go",
        -100,
        -20
      ],
      [
        "wait",
        1.2
      ],
      [
        "repeat",
        4,
        [
          [
            "dx",
            35
          ],
          [
            "send",
            "Đếm"
          ],
          [
            "wait",
            0.6
          ]
        ]
      ],
      [
        "set",
        "Vượt",
        [
          "-",
          [
            "pos"
          ],
          20
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đếm"
      ],
      [
        "add",
        "Bước",
        1
      ]
    ],
    [
      2,
      [
        "flag"
      ]
    ]
  ],
  "vars": [
    "Bước",
    "Vượt"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        6,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "dx",
        30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 4,
    "Vượt": 20,
    "x": 40
  },
  "hint": "Bước ngắn:Đổi 35 thành 30.",
  "positions": [
    [
      -100,
      -20
    ],
    [
      105,
      85
    ],
    [
      20,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm cờ xanh. Thỏ từ x=-100 đi bốn bước, mỗi bước 35 pixel. Rùa đếm từng bước. Vạch ở x=20. Đọc độ vượt sau bước cuối. Cờ xanh bắt đầu lại.",
    "call": "Báo số bước và đoạn vượt quá",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 4.1
          }
        ],
        "expect": {
          "Bước": 4,
          "Vượt": 20,
          "x": 40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "waitVar": {
              "Bước": 2
            }
          }
        ],
        "expect": {
          "Bước": 2,
          "Vượt": 0,
          "x": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "waitVar": {
              "Bước": 1
            }
          }
        ],
        "expect": {
          "Bước": 1,
          "Vượt": 0,
          "x": -65
        }
      }
    ]
  }
});
