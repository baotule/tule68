makeLesson("S147", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Đã có",
        5
      ],
      [
        "set",
        "Thiếu",
        3
      ],
      [
        "set",
        "Báo",
        "Chọn thẻ"
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Khung"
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
            "Đã có",
            [
              "+",
              5,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Đã có"
                  ],
                  4
                ],
                3
              ]
            ]
          ],
          [
            "set",
            "Thiếu",
            [
              "-",
              8,
              [
                "var",
                "Đã có"
              ]
            ]
          ],
          [
            "set",
            "Chọn",
            0
          ],
          [
            "set",
            "Báo",
            "Chọn thẻ"
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "send",
            "Khung"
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
            "Chọn",
            1
          ],
          [
            "send",
            "Thử"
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
            "Chọn",
            2
          ],
          [
            "send",
            "Thử"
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
            "Chọn",
            3
          ],
          [
            "send",
            "Thử"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Thử"
      ],
      [
        "if",
        [
          "not",
          [
            "=",
            [
              "var",
              "Báo"
            ],
            "Đủ"
          ]
        ],
        [
          [
            "push",
            [
              "var",
              "Chọn"
            ],
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "+",
                [
                  "var",
                  "Đã có"
                ],
                [
                  "var",
                  "Chọn"
                ]
              ],
              8
            ],
            [
              [
                "set",
                "Báo",
                "Đủ"
              ],
              [
                "send",
                "Nối"
              ]
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "var",
                    "Chọn"
                  ],
                  [
                    "var",
                    "Thiếu"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Thừa"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Thiếu"
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Khung"
      ],
      [
        "set",
        "Bận",
        1
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -140,
        35
      ],
      [
        "width",
        2
      ],
      [
        "penColor",
        "#667789"
      ],
      [
        "down"
      ],
      [
        "go",
        140,
        35
      ],
      [
        "up"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        9,
        [
          [
            "go",
            [
              "+",
              -140,
              [
                "×",
                35,
                [
                  "var",
                  "i"
                ]
              ]
            ],
            27
          ],
          [
            "down"
          ],
          [
            "go",
            [
              "pos"
            ],
            43
          ],
          [
            "up"
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "go",
        -140,
        0
      ],
      [
        "penColor",
        "#347ba1"
      ],
      [
        "width",
        6
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "+",
          -140,
          [
            "×",
            35,
            [
              "var",
              "Đã có"
            ]
          ]
        ],
        0
      ],
      [
        "up"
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
        "Nối"
      ],
      [
        "penColor",
        "#2c9a71"
      ],
      [
        "down"
      ],
      [
        "dx",
        [
          "×",
          35,
          [
            "var",
            "Chọn"
          ]
        ]
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Đã có",
    "Thiếu",
    "Chọn",
    "Báo",
    "i",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "Mốc": [
      5,
      6,
      7
    ]
  },
  "hiddenVars": [
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "+",
          [
            "var",
            "Đã có"
          ],
          [
            "var",
            "Chọn"
          ]
        ],
        7
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đã có": 5,
    "Thiếu": 3,
    "Báo": "Đủ",
    "list": "1,3",
    "x": 140,
    "penLength": 704
  },
  "hint": "Khung dài:Thử 10 đơn vị và thẻ 4.",
  "positions": [
    [
      -160,
      0
    ],
    [
      -170,
      -105
    ],
    [
      -55,
      -100
    ],
    [
      55,
      -100
    ],
    [
      165,
      -100
    ]
  ],
  "upright": true,
  "sizes": [
    15,
    27,
    80,
    80,
    80
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bạn nhỏ đổi phần đường đã có 5,6 hoặc 7 đơn vị trong khung 8. Bút vẽ vạch mỗi đơn vị 35 bước. Bấm một thẻ 1/2/3 để điền; chỉ khi tổng bằng 8 mới nối vào, đủ đến đầu khung. Bấm Bạn nhỏ để thử lại, bảng ghi các lần chọn.",
    "call": "Đường tiến đủ 8 đơn vị",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Đã có": 5,
          "Thiếu": 3,
          "Báo": "Đủ",
          "list": "1,3",
          "x": 140,
          "penLength": 704
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "actor": 1
          },
          {
            "delay": 1
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Đã có": 6,
          "Thiếu": 2,
          "Báo": "Đủ",
          "list": "3,2",
          "x": 140,
          "penLength": 704
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "actor": 1
          },
          {
            "delay": 1
          },
          {
            "actor": 1
          },
          {
            "delay": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Đã có": 7,
          "Thiếu": 1,
          "Báo": "Thừa",
          "list": "2",
          "x": 105,
          "penLength": 669
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Báo": "Đủ",
          "list": "3",
          "x": 140
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      320,
      5,
      150,
      118
    ]
  },
  "printCompact": true,
  "pen": true
});
