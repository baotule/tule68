makeLesson("S124", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Phách",
        0
      ],
      [
        "set",
        "Nhẹ",
        0
      ],
      [
        "go",
        -90,
        -10
      ],
      [
        "say",
        "Chọn nhịp"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Phách"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "tempo",
                120
              ],
              [
                "send",
                "Nhịp"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Nhịp"
      ],
      [
        "repeat",
        [
          "var",
          "Phách"
        ],
        [
          [
            "note",
            60,
            0.25
          ],
          [
            "dx",
            30
          ],
          [
            "send",
            "Nhẹ"
          ]
        ]
      ],
      [
        "go",
        -90,
        -10
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Phách"
          ],
          2
        ],
        [
          [
            "send",
            "Khép"
          ],
          [
            "say",
            "Khép chân"
          ]
        ],
        [
          [
            "say",
            "Ô cụt"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        70,
        -10
      ]
    ],
    [
      1,
      [
        "receive",
        "Nhẹ"
      ],
      [
        "note",
        67,
        0.25
      ],
      [
        "dx",
        24
      ],
      [
        "add",
        "Nhẹ",
        1
      ]
    ],
    [
      1,
      [
        "receive",
        "Khép"
      ],
      [
        "go",
        70,
        -10
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        0,
        40
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "add",
        "Phách",
        1
      ]
    ],
    [
      2,
      [
        "receive",
        "Nhẹ"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "receive",
        "Khép"
      ],
      [
        "wear",
        "Một"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Phách",
    "Nhẹ"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        2,
        4,
        1
      ],
      "kind": "variable",
      "wrong": [
        "=",
        [
          "var",
          "Phách"
        ],
        3
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -90,
    "startX": -90,
    "other": 70,
    "Phách": 2,
    "Nhẹ": 2,
    "Khóa": 1,
    "notes": 4,
    "say": "Khép chân",
    "tempo": 120
  },
  "hint": "Bớt một phách:Đổi mốc khép chân từ 2 thành 3.",
  "positions": [
    [
      -90,
      -10
    ],
    [
      70,
      -10
    ],
    [
      0,
      40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    80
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
    "guide": "Bấm Trống để chọn số phách. Hai phách thì chân trái và chân phải bước rồi khép. Một phách thì ô cụt. Chưa chọn thì chưa bước.",
    "call": "Hai bạn khép chân cuối ô nhịp",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -90,
          "startX": -90,
          "other": 70,
          "Phách": 2,
          "Nhẹ": 2,
          "Khóa": 1,
          "notes": 4,
          "say": "Khép chân",
          "tempo": 120
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -90,
          "startX": -90,
          "other": 94,
          "Phách": 1,
          "Nhẹ": 1,
          "Khóa": 1,
          "notes": 2,
          "say": "Ô cụt",
          "tempo": 120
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
          "x": -90,
          "startX": -90,
          "other": 70,
          "Phách": 0,
          "Nhẹ": 0,
          "Khóa": 0,
          "notes": 0,
          "say": "Chưa chọn"
        }
      }
    ]
  },
  "music": true
});
