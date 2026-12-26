makeLesson("S246", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Mục tiêu",
        12
      ],
      [
        "set",
        "Thu",
        5
      ],
      [
        "set",
        "Dùng",
        1
      ],
      [
        "set",
        "Mật",
        0
      ],
      [
        "set",
        "Ngày",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn"
      ],
      [
        "set",
        "Bận",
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
            "Thu",
            [
              "+",
              3,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Thu"
                  ],
                  1
                ],
                6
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
            "Dùng",
            [
              "+",
              1,
              [
                "mod",
                [
                  "+",
                  [
                    "var",
                    "Dùng"
                  ],
                  1
                ],
                6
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
            "Mục tiêu",
            [
              "+",
              12,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Mục tiêu"
                  ],
                  6
                ],
                18
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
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
            "Chạy lượt"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Chạy lượt"
      ],
      [
        "set",
        "Ròng",
        [
          "-",
          [
            "var",
            "Thu"
          ],
          [
            "var",
            "Dùng"
          ]
        ]
      ],
      [
        "set",
        "Mật",
        0
      ],
      [
        "set",
        "Ngày",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Ròng"
          ],
          0
        ],
        [
          [
            "set",
            "Báo",
            "Đang thu"
          ],
          [
            "until",
            [
              "not",
              [
                "<",
                [
                  "var",
                  "Mật"
                ],
                [
                  "var",
                  "Mục tiêu"
                ]
              ]
            ],
            [
              [
                "add",
                "Ngày",
                1
              ],
              [
                "add",
                "Mật",
                [
                  "var",
                  "Thu"
                ]
              ],
              [
                "add",
                "Mật",
                [
                  "×",
                  -1,
                  [
                    "var",
                    "Dùng"
                  ]
                ]
              ],
              [
                "push",
                [
                  "join",
                  [
                    "join",
                    [
                      "var",
                      "Ngày"
                    ],
                    ": "
                  ],
                  [
                    "var",
                    "Mật"
                  ]
                ],
                "Dãy"
              ],
              [
                "wear",
                "Hai"
              ],
              [
                "wait",
                0.22
              ]
            ]
          ],
          [
            "set",
            "Báo",
            "Đủ"
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Thu quá thấp"
          ],
          [
            "wear",
            "Một"
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "send",
        "Kết"
      ]
    ],
    [
      3,
      [
        "receive",
        "Kết"
      ],
      [
        "tell",
        [
          "join",
          [
            "var",
            "Báo"
          ],
          [
            "join",
            " · ngày ",
            [
              "var",
              "Ngày"
            ]
          ]
        ],
        1
      ]
    ]
  ],
  "vars": [
    "Mục tiêu",
    "Thu",
    "Dùng",
    "Mật",
    "Ngày",
    "Ròng",
    "Báo",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận",
    "Ròng"
  ],
  "bugs": [
    {
      "path": [
        5,
        6,
        2,
        1,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Mật",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mục tiêu": 12,
    "Thu": 5,
    "Dùng": 1,
    "Mật": 12,
    "Ngày": 3,
    "Báo": "Đủ",
    "list": "1: 4,2: 8,3: 12"
  },
  "hint": "Mục tiêu lẻ:Thử 18 khi thu ròng 4, xem ngày đủ đầu tiên.",
  "positions": [
    [
      -165,
      -80
    ],
    [
      165,
      -80
    ],
    [
      -105,
      -130
    ],
    [
      100,
      -130
    ],
    [
      0,
      25
    ]
  ],
  "upright": true,
  "sizes": [
    29,
    29,
    30,
    27,
    74
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thẻ số chọn mục tiêu 12,18,24. Ong chọn lượng thu mỗi ngày 3,5,7; Mầm cây chọn lượng dùng 1,3,5. Bấm Hoa, chạy từng ngày: cộng Thu rồi trừ Dùng, ghi số mật cuối ngày; dừng ngày đầu đủ mục tiêu. Nếu thu không vượt dùng, báo chưa khả thi; tránh lặp vô hạn.",
    "call": "Chỉ ngày đủ mật hoặc báo mức thu quá thấp",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "delay": 1.3
          }
        ],
        "expect": {
          "Mục tiêu": 12,
          "Thu": 5,
          "Dùng": 1,
          "Mật": 12,
          "Ngày": 3,
          "Báo": "Đủ",
          "list": "1: 4,2: 8,3: 12"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 4
          },
          {
            "delay": 1.6
          }
        ],
        "expect": {
          "Mục tiêu": 18,
          "Thu": 7,
          "Dùng": 1,
          "Mật": 18,
          "Ngày": 3,
          "list": "1: 6,2: 12,3: 18"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Mục tiêu": 18,
          "Thu": 5,
          "Dùng": 1,
          "Mật": 20,
          "Ngày": 5,
          "Báo": "Đủ",
          "list": "1: 4,2: 8,3: 12,4: 16,5: 20"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 4
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Thu": 5,
          "Dùng": 5,
          "Mật": 0,
          "Ngày": 0,
          "Báo": "Thu quá thấp",
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 4
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Thu": 3,
          "Dùng": 3,
          "Mật": 0,
          "Ngày": 0,
          "Báo": "Thu quá thấp"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      303,
      6,
      165,
      161
    ]
  },
  "printCompact": true
});
