makeLesson("S446", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "set",
        "Giờ đi",
        22
      ],
      [
        "set",
        "Dài",
        3
      ],
      [
        "set",
        "An toàn",
        0
      ],
      [
        "set",
        "Báo",
        "Chưa rà"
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
        "wipe",
        "Chuyến"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -155,
        -15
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
            "Giờ đi",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Giờ đi"
                ],
                1
              ],
              24
            ]
          ],
          [
            "send",
            "Chọn"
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
            "Giờ đi",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Giờ đi"
                ],
                23
              ],
              24
            ]
          ],
          [
            "send",
            "Chọn"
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
            "Dài",
            [
              "+",
              2,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Dài"
                  ],
                  1
                ],
                3
              ]
            ]
          ],
          [
            "send",
            "Chọn"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Chọn"
      ],
      [
        "set",
        "An toàn",
        0
      ],
      [
        "set",
        "Báo",
        "Chưa rà"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Chuyến"
      ],
      [
        "send",
        "Về"
      ]
    ],
    [
      0,
      [
        "receive",
        "Về"
      ],
      [
        "go",
        -155,
        -15
      ],
      [
        "say",
        ""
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
            "Rà"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Rà"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Chuyến"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        24,
        [
          [
            "set",
            "Đủ",
            1
          ],
          [
            "set",
            "j",
            0
          ],
          [
            "repeat",
            [
              "var",
              "Dài"
            ],
            [
              [
                "set",
                "Giờ",
                [
                  "mod",
                  [
                    "+",
                    [
                      "var",
                      "i"
                    ],
                    [
                      "var",
                      "j"
                    ]
                  ],
                  24
                ]
              ],
              [
                "set",
                "Mực",
                [
                  "item",
                  [
                    "+",
                    1,
                    [
                      "var",
                      "Giờ"
                    ]
                  ],
                  "Triều"
                ]
              ],
              [
                "if",
                [
                  "<",
                  [
                    "var",
                    "Mực"
                  ],
                  4
                ],
                [
                  [
                    "set",
                    "Đủ",
                    0
                  ]
                ]
              ],
              [
                "add",
                "j",
                1
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Đủ"
              ],
              1
            ],
            [
              [
                "push",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "set",
        "An toàn",
        0
      ],
      [
        "if",
        [
          "contains",
          [
            "var",
            "Giờ đi"
          ],
          "Dãy"
        ],
        [
          [
            "set",
            "An toàn",
            1
          ]
        ]
      ],
      [
        "set",
        "j",
        0
      ],
      [
        "repeat",
        [
          "var",
          "Dài"
        ],
        [
          [
            "set",
            "Giờ",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Giờ đi"
                ],
                [
                  "var",
                  "j"
                ]
              ],
              24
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
                  "Giờ"
                ],
                ": "
              ],
              [
                "item",
                [
                  "+",
                  1,
                  [
                    "var",
                    "Giờ"
                  ]
                ],
                "Triều"
              ]
            ],
            "Chuyến"
          ],
          [
            "add",
            "j",
            1
          ]
        ]
      ],
      [
        "send",
        "Tàu"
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
        "Tàu"
      ],
      [
        "go",
        -155,
        -15
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "An toàn"
          ],
          1
        ],
        [
          [
            "glide",
            0.65,
            140,
            -15
          ],
          [
            "set",
            "Báo",
            "Qua trọn"
          ],
          [
            "say",
            "Qua trọn"
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Chưa đủ"
          ],
          [
            "say",
            "Chưa đủ nước"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ đi",
    "Dài",
    "An toàn",
    "Báo",
    "i",
    "j",
    "Giờ",
    "Đủ",
    "Mực",
    "Bận"
  ],
  "lists": {
    "Triều": [
      5,
      4,
      3,
      2,
      2,
      3,
      4,
      5,
      6,
      5,
      4,
      3,
      5,
      4,
      3,
      2,
      2,
      3,
      4,
      5,
      6,
      5,
      4,
      5
    ],
    "Dãy": [],
    "Chuyến": []
  },
  "hiddenVars": [
    "i",
    "j",
    "Giờ",
    "Đủ",
    "Mực",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        8,
        5,
        2,
        2,
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Mực"
        ],
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ đi": 22,
    "Dài": 3,
    "An toàn": 1,
    "x": 140,
    "list": "6,7,8,18,19,20,21,22,23",
    "tripList": "22: 4,23: 5,0: 5",
    "Báo": "Qua trọn",
    "say": "Qua trọn"
  },
  "hint": "Chuyến dài:Thử 4 giờ và so cửa sổ qua nửa đêm.",
  "positions": [
    [
      -155,
      -15
    ],
    [
      175,
      -130
    ],
    [
      -150,
      -120
    ],
    [
      0,
      -125
    ],
    [
      0,
      -55
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    27,
    27,
    28,
    72
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Tàu cần mực nước ít nhất 4 trong từng giờ của chuyến. Thẻ số tăng giờ đi 0–23, Cá giảm giờ; Đồng hồ đổi độ dài 2/3/4 giờ. Bấm Phao: rà từng giờ của chuyến, kể cả qua nửa đêm; ghi Chuyến và chỉ tàu đi nếu tất cả đủ. Dãy là mọi giờ xuất phát an toàn trong ngày theo độ dài đã chọn.",
    "call": "Lịch giờ qua bến an toàn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Giờ đi": 22,
          "Dài": 3,
          "An toàn": 1,
          "x": 140,
          "list": "6,7,8,18,19,20,21,22,23",
          "tripList": "22: 4,23: 5,0: 5",
          "Báo": "Qua trọn",
          "say": "Qua trọn"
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
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Giờ đi": 23,
          "Dài": 4,
          "An toàn": 0,
          "x": -155,
          "list": "6,7,18,19,20,21,22",
          "tripList": "23: 5,0: 5,1: 4,2: 3",
          "Báo": "Chưa đủ",
          "say": "Chưa đủ nước"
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
            "actor": 4
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Giờ đi": 22,
          "Dài": 2,
          "An toàn": 1,
          "x": 140,
          "list": "0,6,7,8,9,12,18,19,20,21,22,23"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 4
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Giờ đi": 21,
          "Dài": 3,
          "An toàn": 1,
          "tripList": "21: 5,22: 4,23: 5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "delay": 2.5
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Giờ đi": 23,
          "An toàn": 0,
          "Báo": "Chưa rà",
          "list": "",
          "tripList": "",
          "x": -155
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      6,
      150,
      145
    ],
    "Chuyến": [
      155,
      5,
      145,
      145
    ]
  },
  "printCompact": true
});
