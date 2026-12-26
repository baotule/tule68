makeLesson("S112", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -50,
        30
      ],
      [
        "say",
        "Gõ trống"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Chào"
      ]
    ],
    [
      0,
      [
        "receive",
        "Chào"
      ],
      [
        "go",
        -50,
        30
      ],
      [
        "volume",
        100
      ],
      [
        "note",
        48,
        0.5
      ],
      [
        "volume",
        35
      ],
      [
        "note",
        72,
        0.25
      ],
      [
        "dy",
        -28
      ],
      [
        "say",
        "Cúi đầu"
      ]
    ],
    [
      1,
      [
        "flag"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        7
      ],
      "kind": "variable",
      "wrong": [
        "dy",
        12
      ]
    }
  ],
  "count": 1,
  "tests": {
    "notes": 2,
    "x": -50,
    "y": 2,
    "say": "Cúi đầu"
  },
  "hint": "Quên cúi:Đổi -28 thành 12.",
  "positions": [
    [
      -50,
      30
    ],
    [
      80,
      40
    ],
    [
      0,
      -36
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    70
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
    "guide": "Bấm Trống để nghe đúng hai tiếng có sẵn: tiếng đầu mạnh, tiếng sau nhẹ. Bạn nhỏ trở về tư thế đứng trước khi gõ, chỉ cúi sau tiếng nhẹ. Bấm Nốt nhạc hay Bạn nhỏ không gõ trống.",
    "call": "Bạn cúi đầu ở tiếng nhẹ",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "notes": 2,
          "x": -50,
          "y": 2,
          "say": "Cúi đầu"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "notes": 0,
          "x": -50,
          "y": 30,
          "say": "Gõ trống"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "notes": 0,
          "x": -50,
          "y": 30,
          "say": "Gõ trống"
        }
      }
    ]
  },
  "music": true
});
