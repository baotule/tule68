makeLesson("S449", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      1,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        0
      ],
      [
        "set",
        "C",
        0
      ],
      [
        "set",
        "Đạt",
        0
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "-",
          1,
          [
            "var",
            "A"
          ]
        ]
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "B",
        [
          "-",
          1,
          [
            "var",
            "B"
          ]
        ]
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "C",
        [
          "-",
          1,
          [
            "var",
            "C"
          ]
        ]
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      1,
      [
        "receive",
        "Tính"
      ],
      [
        "set",
        "Giờ",
        [
          "+",
          [
            "+",
            [
              "×",
              3,
              [
                "var",
                "A"
              ]
            ],
            [
              "×",
              2,
              [
                "var",
                "B"
              ]
            ]
          ],
          [
            "×",
            2,
            [
              "var",
              "C"
            ]
          ]
        ]
      ],
      [
        "set",
        "Nước",
        [
          "+",
          [
            "×",
            4,
            [
              "var",
              "A"
            ]
          ],
          [
            "×",
            2,
            [
              "var",
              "C"
            ]
          ]
        ]
      ],
      [
        "set",
        "Giấy",
        [
          "+",
          [
            "×",
            5,
            [
              "var",
              "B"
            ]
          ],
          [
            "×",
            2,
            [
              "var",
              "C"
            ]
          ]
        ]
      ],
      [
        "set",
        "Đạt",
        0
      ],
      [
        "if",
        [
          "và",
          [
            "not",
            [
              ">",
              [
                "var",
                "Giờ"
              ],
              6
            ]
          ],
          [
            "và",
            [
              "not",
              [
                "<",
                [
                  "var",
                  "Nước"
                ],
                4
              ]
            ],
            [
              "not",
              [
                "<",
                [
                  "var",
                  "Giấy"
                ],
                5
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Đạt",
            1
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đạt"
          ],
          1
        ],
        [
          [
            "say",
            "Đạt cả hai"
          ]
        ],
        [
          [
            "say",
            "Chưa đạt"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Tính"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          [
            "×",
            45,
            [
              "var",
              "A"
            ]
          ],
          20
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Tính"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          [
            "×",
            45,
            [
              "var",
              "B"
            ]
          ],
          20
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Tính"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          [
            "×",
            45,
            [
              "var",
              "C"
            ]
          ],
          20
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ",
    "Nước",
    "Giấy",
    "A",
    "B",
    "C",
    "Đạt"
  ],
  "lists": {},
  "hiddenVars": [
    "A",
    "B",
    "C"
  ],
  "bugs": [
    {
      "path": [
        6,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Nước",
        [
          "×",
          2,
          [
            "var",
            "A"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 5,
    "Nước": 4,
    "Giấy": 5,
    "Đạt": 1
  },
  "hint": "Quỹ nhỏ:Giảm quỹ giờ còn 4, tìm có phương án đạt không.",
  "positions": [
    [
      -175,
      -115
    ],
    [
      175,
      -115
    ],
    [
      -115,
      20
    ],
    [
      0,
      20
    ],
    [
      115,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    55,
    55,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Quỹ 6 giờ: A tiết kiệm 4 nước mất 3 giờ, B tiết kiệm 5 giấy mất 2 giờ, C tiết kiệm 2 nước và 2 giấy mất 2 giờ. Bấm mỗi việc để chọn/bỏ. Rô-bốt kiểm mục tiêu ít nhất 4 nước, 5 giấy, không quá 6 giờ. Bạn nhỏ đặt lại. Việc đã chọn sáng lên.",
    "call": "Đề xuất bộ việc vừa quỹ giờ đạt hai mục tiêu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Giờ": 5,
          "Nước": 4,
          "Giấy": 5,
          "Đạt": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 7,
          "Nước": 6,
          "Giấy": 7,
          "Đạt": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 4,
          "Nước": 2,
          "Giấy": 7,
          "Đạt": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Giờ": 2,
          "Nước": 0,
          "Giấy": 5,
          "Đạt": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ": 0,
          "Nước": 0,
          "Giấy": 0,
          "Đạt": 0
        }
      }
    ]
  },
  "printCompact": true
});
