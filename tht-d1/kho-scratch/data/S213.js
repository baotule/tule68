makeLesson("S213", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        12
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Giờ",
        [
          "+",
          [
            "mod",
            [
              "+",
              [
                "var",
                "Giờ"
              ],
              2
            ],
            12
          ],
          1
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Giờ",
        [
          "+",
          [
            "mod",
            [
              "var",
              "Giờ"
            ],
            12
          ],
          1
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "dir",
            [
              "×",
              30,
              [
                "var",
                "Giờ"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Giờ",
        [
          "+",
          [
            "var",
            "Giờ"
          ],
          1
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 1,
    "thirdDir": 30
  },
  "hint": "Lùi một giờ:Thử phép chia dư cho giờ trước.",
  "positions": [
    [
      -145,
      -75
    ],
    [
      145,
      -75
    ],
    [
      0,
      45
    ],
    [
      0,
      45
    ]
  ],
  "upright": false,
  "sizes": [
    36,
    35,
    100,
    100
  ],
  "layers": [
    2,
    2,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ để chỉnh giờ thêm 3 (quay vòng 12). Bấm Bạn nhỏ để tiến đúng một giờ. Kim giờ ở giữa chỉ góc tương ứng; sau 12 là 1. Cờ xanh về giờ 12.",
    "call": "Kim chỉ giờ hẹn mới",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 1,
          "thirdDir": 30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 4,
          "thirdDir": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 10,
          "thirdDir": -60
        }
      }
    ]
  }
});
