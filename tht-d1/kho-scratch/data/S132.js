makeLesson("S132", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Số phách",
        4
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Phách",
        0
      ],
      [
        "set",
        "Nhảy",
        0
      ],
      [
        "set",
        "Xoay",
        0
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "sety",
        -40
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "dir",
        90
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Số phách",
            [
              "-",
              10,
              [
                "var",
                "Số phách"
              ]
            ]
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
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "together",
            "Điệu"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Điệu"
      ],
      [
        "set",
        "Phách",
        0
      ],
      [
        "set",
        "Nhảy",
        0
      ],
      [
        "set",
        "Xoay",
        0
      ],
      [
        "repeat",
        [
          "var",
          "Số phách"
        ],
        [
          [
            "add",
            "Phách",
            1
          ],
          [
            "either",
            [
              "=",
              [
                "mod",
                [
                  "var",
                  "Phách"
                ],
                2
              ],
              1
            ],
            [
              [
                "send",
                "Lẻ"
              ]
            ],
            [
              [
                "send",
                "Chẵn"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Chào"
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Lẻ"
      ],
      [
        "add",
        "Nhảy",
        1
      ],
      [
        "sety",
        -10
      ],
      [
        "wait",
        0.35
      ],
      [
        "sety",
        -40
      ]
    ],
    [
      1,
      [
        "receive",
        "Chẵn"
      ],
      [
        "add",
        "Xoay",
        1
      ],
      [
        "turn",
        90
      ]
    ],
    [
      0,
      [
        "receive",
        "Chào"
      ],
      [
        "say",
        "Chào!"
      ]
    ],
    [
      1,
      [
        "receive",
        "Chào"
      ],
      [
        "say",
        "Chào!"
      ]
    ]
  ],
  "vars": [
    "Số phách",
    "Phách",
    "Nhảy",
    "Xoay",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        5,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "mod",
          [
            "var",
            "Phách"
          ],
          2
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Số phách": 4,
    "Phách": 4,
    "Nhảy": 2,
    "Xoay": 2,
    "y": -40,
    "otherDir": -90,
    "Bận": 0,
    "say": "Chào!"
  },
  "hint": "Điệu tám:Cài 8 phách và dự đoán góc Rùa.",
  "positions": [
    [
      -115,
      -40
    ],
    [
      115,
      -40
    ],
    [
      0,
      -125
    ]
  ],
  "upright": false,
  "sizes": [
    33,
    33,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thỏ chọn vòng 4 hoặc 6 phách. Bấm Trống chạy vòng tín hiệu thị giác. Thỏ nhảy lên xuống ở phách lẻ, Rùa xoay 90° ở phách chẵn. Hết vòng cả hai cùng chào. Không cần loa.",
    "call": "Hai bạn chào chung ở phách cuối",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Số phách": 4,
          "Phách": 4,
          "Nhảy": 2,
          "Xoay": 2,
          "y": -40,
          "otherDir": -90,
          "Bận": 0,
          "say": "Chào!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 4
          }
        ],
        "expect": {
          "Số phách": 6,
          "Phách": 6,
          "Nhảy": 3,
          "Xoay": 3,
          "y": -40,
          "otherDir": 0,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.15
          },
          {
            "actor": 2
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Phách": 4,
          "Nhảy": 2,
          "Xoay": 2,
          "Bận": 0
        }
      }
    ]
  },
  "printCompact": true
});
