makeLesson("S399", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bắt đầu",
        0
      ],
      [
        "set",
        "Tuyến",
        "A"
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Chặng",
        0
      ],
      [
        "set",
        "Lỡ",
        0
      ],
      [
        "set",
        "Chờ",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -185,
        -45
      ]
    ],
    [
      5,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      6,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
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
            "nextCostume"
          ],
          [
            "either",
            [
              "=",
              [
                "costume",
                "number"
              ],
              1
            ],
            [
              [
                "set",
                "Bắt đầu",
                0
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "costume",
                    "number"
                  ],
                  2
                ],
                [
                  [
                    "set",
                    "Bắt đầu",
                    3
                  ]
                ],
                [
                  [
                    "set",
                    "Bắt đầu",
                    7
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      6,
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
            "nextCostume"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Tuyến"
              ],
              "A"
            ],
            [
              [
                "set",
                "Tuyến",
                "B"
              ]
            ],
            [
              [
                "set",
                "Tuyến",
                "A"
              ]
            ]
          ]
        ]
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
            "set",
            "Đến",
            [
              "var",
              "Bắt đầu"
            ]
          ],
          [
            "set",
            "Chặng",
            0
          ],
          [
            "set",
            "Lỡ",
            0
          ],
          [
            "set",
            "Chờ",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "go",
            -185,
            -45
          ],
          [
            "send",
            "Đầu"
          ],
          [
            "repeat",
            3,
            [
              [
                "add",
                "Chặng",
                1
              ],
              [
                "send",
                "Lịch"
              ],
              [
                "send",
                "Đi"
              ],
              [
                "glide",
                0.3,
                [
                  "item",
                  [
                    "var",
                    "Chặng"
                  ],
                  "XX"
                ],
                -45
              ]
            ]
          ],
          [
            "say",
            [
              "join",
              "Đến phút ",
              [
                "var",
                "Đến"
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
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
        "set",
        "Xuất phát",
        [
          "item",
          [
            "var",
            "Chặng"
          ],
          "Giờ"
        ]
      ],
      [
        "until",
        [
          "not",
          [
            "<",
            [
              "var",
              "Xuất phát"
            ],
            [
              "var",
              "Đến"
            ]
          ]
        ],
        [
          [
            "add",
            "Xuất phát",
            [
              "item",
              [
                "var",
                "Chặng"
              ],
              "Chu"
            ]
          ],
          [
            "add",
            "Lỡ",
            1
          ]
        ]
      ],
      [
        "add",
        "Chờ",
        [
          "-",
          [
            "var",
            "Xuất phát"
          ],
          [
            "var",
            "Đến"
          ]
        ]
      ],
      [
        "set",
        "Kế",
        [
          "item",
          [
            "var",
            "Chặng"
          ],
          "Dài"
        ]
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Chặng"
            ],
            2
          ],
          [
            "=",
            [
              "var",
              "Tuyến"
            ],
            "B"
          ]
        ],
        [
          [
            "set",
            "Kế",
            7
          ]
        ]
      ],
      [
        "set",
        "Đến",
        [
          "+",
          [
            "var",
            "Xuất phát"
          ],
          [
            "var",
            "Kế"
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
              "Xuất phát"
            ],
            ">"
          ],
          [
            "var",
            "Đến"
          ]
        ],
        "Dãy"
      ]
    ],
    [
      1,
      [
        "receive",
        "Đầu"
      ],
      [
        "go",
        -185,
        10
      ]
    ],
    [
      1,
      [
        "receive",
        "Đi"
      ],
      [
        "glide",
        0.35,
        [
          "item",
          [
            "var",
            "Chặng"
          ],
          "XX"
        ],
        10
      ]
    ]
  ],
  "vars": [
    "Bắt đầu",
    "Tuyến",
    "Đến",
    "Chặng",
    "Chờ",
    "Lỡ",
    "Xuất phát",
    "i",
    "Bận",
    "Kế"
  ],
  "lists": {
    "Dãy": [],
    "Giờ": [
      1,
      5,
      12
    ],
    "Chu": [
      5,
      6,
      8
    ],
    "Dài": [
      3,
      4,
      4
    ],
    "XX": [
      -75,
      40,
      155
    ]
  },
  "hiddenVars": [
    "i",
    "Bận",
    "Kế"
  ],
  "bugs": [
    {
      "path": [
        6,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Xuất phát"
        ],
        [
          "var",
          "Đến"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tuyến": "B",
    "Chặng": 3,
    "Đến": 16,
    "Chờ": 2,
    "Lỡ": 0,
    "list": "1>4,5>12,12>16",
    "x": 155,
    "other": 155
  },
  "hint": "Tuyến đêm:Thử chặng cuối cách nhau 10 phút.",
  "positions": [
    [
      -185,
      -45
    ],
    [
      -185,
      10
    ],
    [
      -75,
      20
    ],
    [
      40,
      20
    ],
    [
      155,
      20
    ],
    [
      -125,
      -125
    ],
    [
      10,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    23,
    72,
    72,
    72,
    100,
    100
  ],
  "layers": [
    5,
    4,
    1,
    1,
    1,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thẻ giờ chọn bắt đầu phút 0/3/7. Chọn tuyến A (chặng giữa 4 phút) hoặc B (7 phút). Bấm Bạn nhỏ: 3 chặng có chuyến đầu 1/5/12, lặp lại 5/6/8 phút; nếu đến sau giờ khởi hành thì cộng chu kỳ tới chuyến kế. Nhật ký ghi giờ đi→đến từng chặng, Lỡ đếm số chuyến đã qua. Xe và bạn tới từng trạm.",
    "call": "In hành trình thực đi và số lần lỡ xe",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 6
          },
          {
            "actor": 0
          },
          {
            "delay": 3.4
          }
        ],
        "expect": {
          "Tuyến": "B",
          "Chặng": 3,
          "Đến": 16,
          "Chờ": 2,
          "Lỡ": 0,
          "list": "1>4,5>12,12>16",
          "x": 155,
          "other": 155
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 5
          },
          {
            "actor": 0
          },
          {
            "delay": 3.4
          }
        ],
        "expect": {
          "Bắt đầu": 3,
          "Tuyến": "A",
          "Đến": 24,
          "Chờ": 10,
          "Lỡ": 3,
          "list": "6>9,11>15,20>24"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 5
          },
          {
            "actor": 5
          },
          {
            "actor": 6
          },
          {
            "actor": 0
          },
          {
            "delay": 3.4
          }
        ],
        "expect": {
          "Bắt đầu": 7,
          "Tuyến": "B",
          "Đến": 32,
          "Chờ": 11,
          "Lỡ": 6,
          "list": "11>14,17>24,28>32"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 3.4
          }
        ],
        "expect": {
          "Đến": 16,
          "Lỡ": 0,
          "Chờ": 5,
          "list": "1>4,5>9,12>16"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      138,
      116
    ]
  },
  "varPositions": {
    "Bắt đầu": [
      155,
      6
    ],
    "Tuyến": [
      155,
      34
    ],
    "Đến": [
      285,
      6
    ],
    "Chặng": [
      285,
      34
    ],
    "Chờ": [
      155,
      62
    ],
    "Lỡ": [
      285,
      62
    ],
    "Xuất phát": [
      155,
      90
    ]
  },
  "printCompact": true
});
