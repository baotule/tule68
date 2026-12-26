makeLesson("S171", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Lõm",
        30
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Lõm",
        [
          "-",
          90,
          [
            "var",
            "Lõm"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -100,
        -30
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -100,
        -30
      ],
      [
        "width",
        4
      ],
      [
        "penColor",
        "#ce7651"
      ],
      [
        "down"
      ],
      [
        "go",
        -100,
        60
      ],
      [
        "go",
        100,
        60
      ],
      [
        "go",
        [
          "-",
          100,
          [
            "var",
            "Lõm"
          ]
        ],
        15
      ],
      [
        "go",
        100,
        -30
      ],
      [
        "go",
        -100,
        -30
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Lõm"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        10
      ],
      "kind": "variable",
      "wrong": [
        "go",
        100,
        15
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lõm": 30,
    "lines": 5,
    "penLength": 598.1665382639,
    "x": -100,
    "y": -30
  },
  "hint": "Cờ dài:Thay hai điểm trái bằng x=-140, giữ đuôi V.",
  "positions": [
    [
      -100,
      -30
    ],
    [
      -170,
      -125
    ],
    [
      170,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    27,
    75
  ],
  "layers": [
    4,
    2,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thỏ đổi độ lõm 30 hoặc 60. Bấm Cờ để Bút vẽ đường biên từ (-100,-30) lên (-100,60), qua (100,60), lõm vào giữa tại (100−Lõm,15), ra (100,-30), trở về đầu. Thay nét cũ khi chọn lại.",
    "call": "Lá cờ có đuôi chữ V",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lõm": 30,
          "lines": 5,
          "penLength": 598.1665382639,
          "x": -100,
          "y": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lõm": 60,
          "lines": 5,
          "penLength": 640,
          "x": -100,
          "y": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lõm": 30,
          "lines": 5,
          "penLength": 598.1665382639
        }
      }
    ]
  },
  "pen": true
});
