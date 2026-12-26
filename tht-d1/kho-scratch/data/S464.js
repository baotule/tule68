makeLesson("S464", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Cân",
        0
      ],
      [
        "set",
        "Quả",
        0
      ],
      [
        "set",
        "Vượt",
        0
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
          "<",
          [
            "var",
            "Cân"
          ],
          8
        ],
        [
          [
            "add",
            "Cân",
            3
          ],
          [
            "add",
            "Quả",
            1
          ],
          [
            "if",
            [
              "not",
              [
                "<",
                [
                  "var",
                  "Cân"
                ],
                8
              ]
            ],
            [
              [
                "set",
                "Vượt",
                [
                  "-",
                  [
                    "var",
                    "Cân"
                  ],
                  8
                ]
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Cân",
    "Quả",
    "Vượt"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Cân",
        4
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cân": 9,
    "Quả": 3,
    "Vượt": 1
  },
  "hint": "Cân mười:Đổi yêu cầu thành 10 lạng, đo số quả cần.",
  "positions": [
    [
      140,
      -55
    ],
    [
      -170,
      -95
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    25,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Mỗi quả nặng 3 lạng. Bấm Quả để cho vào giỏ đến khi đủ ít nhất 8 lạng. Khi đã đủ thì không thêm được nữa, giỏ báo phần vượt. Bấm cờ xanh thử lại.",
    "call": "Ghi số quả và phần vượt cân",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cân": 9,
          "Quả": 3,
          "Vượt": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cân": 3,
          "Quả": 1,
          "Vượt": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cân": 6,
          "Quả": 2,
          "Vượt": 0
        }
      }
    ]
  }
});
