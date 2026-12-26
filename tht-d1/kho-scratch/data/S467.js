makeLesson("S467", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Bước",
        20
      ],
      [
        "set",
        "Chờ",
        0
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Bước",
        [
          "-",
          60,
          [
            "var",
            "Bước"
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
        "go",
        0,
        -60
      ],
      [
        "set",
        "Chờ",
        0
      ],
      [
        "until",
        [
          ">",
          [
            "height"
          ],
          0
        ],
        [
          [
            "wait",
            0.4
          ],
          [
            "dy",
            [
              "var",
              "Bước"
            ]
          ],
          [
            "add",
            "Chờ",
            1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bước",
    "Chờ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        4,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          "<",
          [
            "height"
          ],
          0
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 20,
    "Chờ": 4,
    "thirdY": 20
  },
  "hint": "Vạch cao:Thử y=20 và so số nhịp.",
  "positions": [
    [
      -165,
      -110
    ],
    [
      165,
      -110
    ],
    [
      0,
      -60
    ],
    [
      0,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    26,
    55,
    100
  ],
  "layers": [
    3,
    3,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cá đổi bước sóng 20/40. Bấm Phao thả từ y=-60, cứ 0,4 giây lên một bước. Chỉ ghi lần đầu đi cao hơn vạch y=0; số nhịp Chờ không tăng tiếp. Bấm cờ xanh làm lại.",
    "call": "Đọc thời gian chờ sóng đầu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Bước": 20,
          "Chờ": 4,
          "thirdY": 20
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
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Bước": 40,
          "Chờ": 2,
          "thirdY": 20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "waitVar": {
              "Chờ": 1
            }
          }
        ],
        "expect": {
          "Chờ": 1,
          "thirdY": -40
        }
      }
    ]
  }
});
