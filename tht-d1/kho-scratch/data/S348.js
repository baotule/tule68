makeLesson("S348", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Nặng",
        1
      ],
      [
        "set",
        "Tuyến",
        1
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "send",
        "Xóa"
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
            "Nặng",
            [
              "-",
              4,
              [
                "var",
                "Nặng"
              ]
            ]
          ],
          [
            "nextCostume"
          ],
          [
            "send",
            "Xóa"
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
            "Tuyến",
            1
          ]
        ]
      ]
    ],
    [
      5,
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
            "Tuyến",
            2
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Xóa"
      ],
      [
        "set",
        "A còn",
        "—"
      ],
      [
        "set",
        "B còn",
        "—"
      ],
      [
        "set",
        "A xong",
        0
      ],
      [
        "set",
        "B xong",
        0
      ],
      [
        "set",
        "Còn",
        18
      ],
      [
        "set",
        "Đã giao",
        0
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -175,
        -77
      ],
      [
        "send",
        "Mang"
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
            "Đi"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đi"
      ],
      [
        "set",
        "Còn",
        18
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "set",
        "Đã giao",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -175,
        -77
      ],
      [
        "send",
        "Mang"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Mốc",
        3
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Tuyến"
          ],
          2
        ],
        [
          [
            "set",
            "Mốc",
            5
          ]
        ]
      ],
      [
        "repeat",
        [
          "var",
          "Mốc"
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Tuyến"
              ],
              1
            ],
            [
              [
                "set",
                "Phí",
                [
                  "+",
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "CA"
                  ],
                  [
                    "var",
                    "Nặng"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Phí",
                [
                  "+",
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "CB"
                  ],
                  [
                    "var",
                    "Nặng"
                  ]
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                "<",
                [
                  "var",
                  "Còn"
                ],
                [
                  "var",
                  "Phí"
                ]
              ]
            ],
            [
              [
                "add",
                "Còn",
                [
                  "-",
                  0,
                  [
                    "var",
                    "Phí"
                  ]
                ]
              ],
              [
                "add",
                "Bước",
                1
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Tuyến"
                  ],
                  1
                ],
                [
                  [
                    "glide",
                    0.25,
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "XA"
                    ],
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "YA"
                    ]
                  ]
                ],
                [
                  [
                    "glide",
                    0.25,
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "XB"
                    ],
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "YB"
                    ]
                  ]
                ]
              ],
              [
                "send",
                "Mang"
              ],
              [
                "push",
                [
                  "var",
                  "Còn"
                ],
                "Dãy"
              ],
              [
                "add",
                "i",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bước"
          ],
          [
            "var",
            "Mốc"
          ]
        ],
        [
          [
            "set",
            "Đã giao",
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
            "Tuyến"
          ],
          1
        ],
        [
          [
            "set",
            "A còn",
            [
              "var",
              "Còn"
            ]
          ],
          [
            "set",
            "A xong",
            [
              "var",
              "Đã giao"
            ]
          ]
        ],
        [
          [
            "set",
            "B còn",
            [
              "var",
              "Còn"
            ]
          ],
          [
            "set",
            "B xong",
            [
              "var",
              "Đã giao"
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đã giao"
          ],
          1
        ],
        [
          [
            "say",
            "Đã tới"
          ]
        ],
        [
          [
            "say",
            "Hết sức trước bước"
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
        "Mang"
      ],
      [
        "go",
        [
          "ofX",
          "x position",
          "Bạn nhỏ"
        ],
        [
          "+",
          [
            "ofY",
            "y position",
            "Bạn nhỏ"
          ],
          42
        ]
      ]
    ]
  ],
  "vars": [
    "Nặng",
    "Tuyến",
    "Bước",
    "Còn",
    "A còn",
    "B còn",
    "Đã giao",
    "A xong",
    "B xong",
    "Bận",
    "i",
    "Phí",
    "Mốc"
  ],
  "lists": {
    "XA": [
      -55,
      65,
      175
    ],
    "YA": [
      0,
      30,
      -77
    ],
    "CA": [
      4,
      2,
      4
    ],
    "XB": [
      -100,
      -35,
      35,
      105,
      175
    ],
    "YB": [
      -65,
      -30,
      -65,
      -30,
      -77
    ],
    "CB": [
      1,
      1,
      1,
      1,
      1
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Phí",
    "Mốc",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        7,
        11,
        2,
        0,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Phí",
        [
          "item",
          [
            "var",
            "i"
          ],
          "CA"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nặng": 1,
    "Tuyến": 2,
    "Bước": 5,
    "Còn": 8,
    "A còn": 5,
    "B còn": 8,
    "Đã giao": 1,
    "A xong": 1,
    "B xong": 1,
    "list": "16,14,12,10,8",
    "x": 175,
    "y": -77,
    "thirdX": 175,
    "thirdY": -35
  },
  "hint": "Pin 24:Thử 24 năng lượng và phân tích tuyến nào tới.",
  "positions": [
    [
      -175,
      -77
    ],
    [
      -135,
      45
    ],
    [
      -175,
      -32
    ],
    [
      -155,
      -148
    ],
    [
      0,
      -148
    ],
    [
      155,
      -148
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    24,
    55,
    94,
    94,
    94
  ],
  "layers": [
    4,
    3,
    5,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Nặng chọn thư 1/3, chọn A ba bước dốc (4,2,4 phí nền) hoặc B năm bước phẳng (mỗi bước 1). Bấm Bạn nhỏ giao với 18 năng lượng, mỗi bước trả phí nền + trọng lượng. Thiếu năng lượng thì dừng trước bước, thư vẫn chưa tới đích. Đi cả hai tuyến cùng trọng lượng để so.",
    "call": "So năng lượng còn lại của hai tuyến đã đi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          },
          {
            "actor": 5
          },
          {
            "actor": 0
          },
          {
            "delay": 2.8
          }
        ],
        "expect": {
          "Nặng": 1,
          "Tuyến": 2,
          "Bước": 5,
          "Còn": 8,
          "A còn": 5,
          "B còn": 8,
          "Đã giao": 1,
          "A xong": 1,
          "B xong": 1,
          "list": "16,14,12,10,8",
          "x": 175,
          "y": -77,
          "thirdX": 175,
          "thirdY": -35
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
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Nặng": 3,
          "Tuyến": 1,
          "Bước": 2,
          "Còn": 6,
          "A còn": 6,
          "Đã giao": 0,
          "x": 65,
          "y": 30,
          "list": "11,6"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 5
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Nặng": 3,
          "Tuyến": 2,
          "Bước": 4,
          "Còn": 2,
          "B còn": 2,
          "Đã giao": 0,
          "x": 105,
          "y": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Nặng": 3,
          "A còn": "—",
          "B còn": "—",
          "Bước": 0,
          "Còn": 18,
          "x": -175
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      326,
      65,
      146,
      124
    ]
  },
  "varPositions": {
    "Nặng": [
      6,
      6
    ],
    "Tuyến": [
      145,
      6
    ],
    "Bước": [
      280,
      6
    ],
    "Còn": [
      6,
      34
    ],
    "A còn": [
      145,
      34
    ],
    "B còn": [
      280,
      34
    ],
    "Đã giao": [
      6,
      62
    ],
    "A xong": [
      6,
      90
    ],
    "B xong": [
      145,
      90
    ]
  },
  "printCompact": true,
  "printSplit": 8,
  "printBreak": {
    "7": 10
  }
});
