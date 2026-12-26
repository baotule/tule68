makeLesson("S299", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Giờ",
        6
      ],
      [
        "set",
        "Hao",
        1
      ],
      [
        "set",
        "Dự báo",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Dùng",
        0
      ],
      [
        "set",
        "Hoãn",
        0
      ],
      [
        "set",
        "Ngày",
        0
      ],
      [
        "set",
        "Lịch đều",
        25
      ],
      [
        "set",
        "Tiết kiệm",
        0
      ],
      [
        "wipe",
        "Dãy"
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
            "i",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "i"
                ],
                3
              ]
            ]
          ],
          [
            "set",
            "Giờ",
            [
              "item",
              [
                "var",
                "i"
              ],
              "GioL"
            ]
          ],
          [
            "set",
            "Hao",
            [
              "item",
              [
                "var",
                "i"
              ],
              "HaoL"
            ]
          ]
        ]
      ]
    ],
    [
      3,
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
            "Dự báo",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Dự báo"
                ],
                1
              ],
              3
            ]
          ],
          [
            "nextCostume"
          ]
        ]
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
            "Bận",
            1
          ],
          [
            "together",
            "Lịch"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Lịch"
      ],
      [
        "size",
        30
      ],
      [
        "set",
        "Dùng",
        0
      ],
      [
        "set",
        "Hoãn",
        0
      ],
      [
        "set",
        "Ngày",
        0
      ],
      [
        "set",
        "Lịch đều",
        [
          "×",
          5,
          [
            "+",
            4,
            [
              "var",
              "Hao"
            ]
          ]
        ]
      ],
      [
        "set",
        "Tiết kiệm",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        5,
        [
          [
            "add",
            "Ngày",
            1
          ],
          [
            "set",
            "R",
            [
              "item",
              [
                "+",
                [
                  "×",
                  5,
                  [
                    "var",
                    "Dự báo"
                  ]
                ],
                [
                  "var",
                  "Ngày"
                ]
              ],
              "MuaL"
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "R"
              ],
              1
            ],
            [
              [
                "add",
                "Hoãn",
                1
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
                  "hoãn"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "add",
                "Dùng",
                [
                  "+",
                  4,
                  [
                    "var",
                    "Hao"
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
                    ": tưới "
                  ],
                  [
                    "+",
                    4,
                    [
                      "var",
                      "Hao"
                    ]
                  ]
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "send",
            "Nước"
          ],
          [
            "grow",
            5
          ],
          [
            "wait",
            0.2
          ]
        ]
      ],
      [
        "set",
        "Tiết kiệm",
        [
          "-",
          [
            "var",
            "Lịch đều"
          ],
          [
            "var",
            "Dùng"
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
        "receive",
        "Nước"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "R"
          ],
          1
        ],
        [
          [
            "hide"
          ]
        ],
        [
          [
            "show"
          ],
          [
            "size",
            [
              "×",
              10,
              [
                "+",
                4,
                [
                  "var",
                  "Hao"
                ]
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
            "say",
            [
              "join",
              "Tiết kiệm ",
              [
                "var",
                "Tiết kiệm"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ",
    "Hao",
    "Dự báo",
    "Ngày",
    "Dùng",
    "Hoãn",
    "Lịch đều",
    "Tiết kiệm",
    "i",
    "R",
    "Bận"
  ],
  "lists": {
    "GioL": [
      6,
      12,
      17
    ],
    "HaoL": [
      1,
      3,
      2
    ],
    "MuaL": [
      0,
      1,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      1,
      0,
      1
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "R",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        9,
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "R"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 6,
    "Hao": 1,
    "Dự báo": 0,
    "Ngày": 5,
    "Dùng": 15,
    "Hoãn": 2,
    "Lịch đều": 25,
    "Tiết kiệm": 10,
    "list": "1: tưới 5,2: hoãn,3: tưới 5,4: hoãn,5: tưới 5",
    "size": 55,
    "thirdVisible": 1,
    "thirdSize": 50,
    "say": "Tiết kiệm 10"
  },
  "hint": "Tuần bảy ngày:Thêm hai ngày và so lại lịch tưới.",
  "positions": [
    [
      -120,
      -60
    ],
    [
      48,
      105
    ],
    [
      50,
      -67
    ],
    [
      150,
      -125
    ],
    [
      -155,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    22,
    30,
    90,
    90
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mặt Trời chọn giờ 6/12/17, hao tương ứng 1/3/2. Bấm Dự báo chọn A=0 (2 ngày sắp mưa), B=1 (khô cả 5 ngày), C=2 (3 ngày sắp mưa). Cây cần 4 đơn vị ròng/ngày: nếu sắp mưa đủ thì hoãn, nếu không tưới 4+Hao. Bấm Mầm chạy 5 ngày; giọt đổi kích cỡ khi tưới hoặc ẩn khi hoãn. So Dùng với lịch đều (tưới đủ 5 ngày cùng giờ). Lịch đều cho biết chênh lệch.",
    "call": "So lượng nước dùng với lịch tưới đều",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2.5
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 6,
          "Hao": 1,
          "Dự báo": 0,
          "Ngày": 5,
          "Dùng": 15,
          "Hoãn": 2,
          "Lịch đều": 25,
          "Tiết kiệm": 10,
          "list": "1: tưới 5,2: hoãn,3: tưới 5,4: hoãn,5: tưới 5",
          "size": 55,
          "thirdVisible": 1,
          "thirdSize": 50,
          "say": "Tiết kiệm 10"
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
            "delay": 2.5
          }
        ],
        "expect": {
          "Giờ": 12,
          "Hao": 3,
          "Dùng": 21,
          "Hoãn": 2,
          "Lịch đều": 35,
          "Tiết kiệm": 14,
          "thirdSize": 70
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
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Giờ": 17,
          "Hao": 2,
          "Dự báo": 1,
          "Dùng": 30,
          "Hoãn": 0,
          "Lịch đều": 30,
          "Tiết kiệm": 0,
          "thirdSize": 60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Dự báo": 2,
          "Dùng": 10,
          "Hoãn": 3,
          "Lịch đều": 25,
          "Tiết kiệm": 15,
          "thirdVisible": 0,
          "list": "1: hoãn,2: tưới 5,3: hoãn,4: tưới 5,5: hoãn"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      335,
      54,
      135,
      152
    ]
  },
  "varPositions": {
    "Giờ": [
      6,
      6
    ],
    "Hao": [
      6,
      34
    ],
    "Dự báo": [
      130,
      6
    ],
    "Ngày": [
      130,
      34
    ],
    "Dùng": [
      6,
      62
    ],
    "Hoãn": [
      130,
      62
    ],
    "Lịch đều": [
      6,
      90
    ],
    "Tiết kiệm": [
      130,
      90
    ]
  },
  "printCompact": true
});
