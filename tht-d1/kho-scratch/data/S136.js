makeLesson("S136", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Số phách",
        6
      ],
      [
        "set",
        "Phách",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Cùng",
        0
      ],
      [
        "set",
        "Trầm",
        0
      ],
      [
        "set",
        "Cao",
        0
      ],
      [
        "wipe",
        "Dãy"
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
              "+",
              6,
              [
                "mod",
                [
                  "-",
                  [
                    "+",
                    [
                      "var",
                      "Số phách"
                    ],
                    2
                  ],
                  6
                ],
                8
              ]
            ]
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
            "Nhịp"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Nhịp"
      ],
      [
        "set",
        "Phách",
        0
      ],
      [
        "set",
        "Trầm",
        0
      ],
      [
        "set",
        "Cao",
        0
      ],
      [
        "set",
        "Cùng",
        0
      ],
      [
        "wipe",
        "Dãy"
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
            "send",
            "Đèn"
          ],
          [
            "if",
            [
              "và",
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
                0
              ],
              [
                "=",
                [
                  "mod",
                  [
                    "var",
                    "Phách"
                  ],
                  3
                ],
                0
              ]
            ],
            [
              [
                "add",
                "Cùng",
                1
              ],
              [
                "push",
                [
                  "var",
                  "Phách"
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "wait",
            0.23
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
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
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đèn"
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
            3
          ],
          0
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "add",
            "Trầm",
            1
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đèn"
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
          0
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "add",
            "Cao",
            1
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Số phách",
    "Phách",
    "Trầm",
    "Cao",
    "Cùng",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        7,
        2,
        2,
        1,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "mod",
        [
          "var",
          "Phách"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Số phách": 6,
    "Phách": 6,
    "Trầm": 2,
    "Cao": 3,
    "Cùng": 1,
    "list": "6",
    "thirdWear": 2,
    "fourthWear": 2
  },
  "hint": "Chu kỳ mới:Đổi trống Trầm thành chu kỳ 4 và dự đoán lúc gặp.",
  "positions": [
    [
      -155,
      -110
    ],
    [
      155,
      -110
    ],
    [
      -80,
      -12
    ],
    [
      80,
      -12
    ]
  ],
  "upright": true,
  "sizes": [
    29,
    35,
    80,
    80
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bạn nhỏ chọn 6, 8, 10, 12 phách. Bấm Nốt nhạc chạy mô phỏng tín hiệu; trống Trầm sáng ở bội 3, trống Cao sáng ở bội 2. Phách cả hai cùng sáng được ghi vào Dãy. Không phát âm. Quan sát khi chỉ một trống sáng.",
    "call": "Hai trống sáng ở phách chung",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Số phách": 6,
          "Phách": 6,
          "Trầm": 2,
          "Cao": 3,
          "Cùng": 1,
          "list": "6",
          "thirdWear": 2,
          "fourthWear": 2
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
          },
          {
            "delay": 4
          }
        ],
        "expect": {
          "Số phách": 8,
          "Trầm": 2,
          "Cao": 4,
          "Cùng": 1,
          "thirdWear": 1,
          "fourthWear": 2,
          "list": "6"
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
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "Số phách": 12,
          "Phách": 12,
          "Trầm": 4,
          "Cao": 6,
          "Cùng": 2,
          "list": "6,12",
          "thirdWear": 2,
          "fourthWear": 2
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
            "actor": 1
          },
          {
            "delay": 4
          }
        ],
        "expect": {
          "Số phách": 10,
          "Trầm": 3,
          "Cao": 5,
          "Cùng": 1,
          "list": "6"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      345,
      8,
      125,
      100
    ]
  },
  "printCompact": true
});
