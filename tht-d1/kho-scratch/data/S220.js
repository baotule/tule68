makeLesson("S220", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Quả",
        7
      ],
      [
        "set",
        "Giỏ đầy",
        0
      ],
      [
        "set",
        "Rời",
        0
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Quả",
        [
          "+",
          7,
          [
            "mod",
            [
              "-",
              [
                "+",
                [
                  "var",
                  "Quả"
                ],
                1
              ],
              7
            ],
            3
          ]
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
        "Giỏ đầy",
        0
      ],
      [
        "set",
        "Rời",
        [
          "var",
          "Quả"
        ]
      ],
      [
        "until",
        [
          "<",
          [
            "var",
            "Rời"
          ],
          3
        ],
        [
          [
            "add",
            "Rời",
            -3
          ],
          [
            "add",
            "Giỏ đầy",
            1
          ]
        ]
      ],
      [
        "send",
        "Đầy"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đầy"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            [
              "var",
              "Giỏ đầy"
            ],
            " giỏ, rời "
          ],
          [
            "var",
            "Rời"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Quả",
    "Giỏ đầy",
    "Rời"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        4,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Rời",
        -2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Quả": 9,
    "Giỏ đầy": 3,
    "Rời": 0,
    "wear": 2
  },
  "hint": "Giỏ 4 quả:Đổi ngưỡng và số quả trừ mỗi lượt.",
  "positions": [
    [
      -100,
      -65
    ],
    [
      130,
      -65
    ],
    [
      0,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    45,
    32,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Quả để chọn số quả 7, 8, 9. Bấm Bạn nhỏ: xếp 3 quả mỗi giỏ, mỗi khi đủ 3 thì thêm một giỏ đầy; hiện số quả còn rời. Đổi số quả và tính lại.",
    "call": "Hiện giỏ đầy và quả rời",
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
            "actor": 1
          }
        ],
        "expect": {
          "Quả": 9,
          "Giỏ đầy": 3,
          "Rời": 0,
          "wear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Quả": 7,
          "Giỏ đầy": 2,
          "Rời": 1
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
          }
        ],
        "expect": {
          "Quả": 8,
          "Giỏ đầy": 2,
          "Rời": 2
        }
      }
    ]
  }
});
