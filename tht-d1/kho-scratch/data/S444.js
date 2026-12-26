makeLesson("S444", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Rộng",
        60
      ],
      [
        "set",
        "Kẹt",
        0
      ],
      [
        "set",
        "Ghế",
        0
      ],
      [
        "set",
        "BX",
        0
      ],
      [
        "set",
        "BY",
        105
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        0,
        105
      ],
      [
        "size",
        50
      ],
      [
        "loop",
        [
          [
            "waitFor",
            [
              "pressed"
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "math",
                "abs",
                [
                  "-",
                  [
                    "mx"
                  ],
                  [
                    "pos"
                  ]
                ]
              ],
              35
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "math",
                    "abs",
                    [
                      "-",
                      [
                        "my"
                      ],
                      [
                        "height"
                      ]
                    ]
                  ],
                  24
                ],
                [
                  [
                    "until",
                    [
                      "not",
                      [
                        "pressed"
                      ]
                    ],
                    [
                      [
                        "go",
                        [
                          "mx"
                        ],
                        [
                          "my"
                        ]
                      ]
                    ]
                  ],
                  [
                    "if",
                    [
                      "<",
                      [
                        "pos"
                      ],
                      -20
                    ],
                    [
                      [
                        "x",
                        -20
                      ]
                    ]
                  ],
                  [
                    "if",
                    [
                      ">",
                      [
                        "pos"
                      ],
                      40
                    ],
                    [
                      [
                        "x",
                        40
                      ]
                    ]
                  ],
                  [
                    "set",
                    "BX",
                    [
                      "pos"
                    ]
                  ],
                  [
                    "set",
                    "BY",
                    [
                      "height"
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "waitFor",
            [
              "not",
              [
                "pressed"
              ]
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
        "set",
        "Rộng",
        [
          "-",
          180,
          [
            "var",
            "Rộng"
          ]
        ]
      ],
      [
        "send",
        "Cỡ"
      ]
    ],
    [
      4,
      [
        "receive",
        "Cỡ"
      ],
      [
        "size",
        [
          "/",
          [
            "var",
            "Rộng"
          ],
          1.2
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Bán",
        [
          "/",
          [
            "var",
            "Rộng"
          ],
          2
        ]
      ],
      [
        "set",
        "Kẹt",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Kiểm"
      ],
      [
        "set",
        "Ghế",
        [
          "×",
          [
            "var",
            "Kẹt"
          ],
          3
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Kiểm"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "width",
        4
      ],
      [
        "go",
        -125,
        -10
      ],
      [
        "down"
      ],
      [
        "go",
        -100,
        -10
      ],
      [
        "go",
        -100,
        -60
      ],
      [
        "go",
        -100,
        60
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
        3,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Hàng",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Hàng"
            ]
          ],
          [
            "set",
            "Chặn",
            0
          ],
          [
            "if",
            [
              "<",
              [
                "math",
                "abs",
                [
                  "-",
                  [
                    "var",
                    "BY"
                  ],
                  [
                    "var",
                    "Hàng"
                  ]
                ]
              ],
              [
                "×",
                [
                  "var",
                  "Rộng"
                ],
                [
                  "/",
                  32,
                  120
                ]
              ]
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "math",
                    "abs",
                    [
                      "var",
                      "BX"
                    ]
                  ],
                  [
                    "+",
                    100,
                    [
                      "var",
                      "Bán"
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "Chặn",
                    1
                  ]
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
                "Chặn"
              ],
              1
            ],
            [
              [
                "add",
                "Kẹt",
                1
              ],
              [
                "push",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "go",
                -100,
                [
                  "var",
                  "Hàng"
                ]
              ],
              [
                "down"
              ],
              [
                "go",
                100,
                [
                  "var",
                  "Hàng"
                ]
              ],
              [
                "up"
              ]
            ]
          ]
        ]
      ],
      [
        "go",
        -110,
        -100
      ]
    ]
  ],
  "vars": [
    "Rộng",
    "Kẹt",
    "Ghế",
    "i",
    "Hàng",
    "BX",
    "BY",
    "Bán",
    "Chặn"
  ],
  "lists": {
    "Dãy": [],
    "Hàng": [
      -60,
      0,
      60
    ]
  },
  "hiddenVars": [
    "i",
    "Hàng",
    "BX",
    "BY",
    "Bán",
    "Chặn"
  ],
  "bugs": [
    {
      "path": [
        5,
        12,
        2,
        3,
        2,
        0,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Chặn",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Rộng": 60,
    "BX": 0,
    "BY": 0,
    "Kẹt": 1,
    "Ghế": 3,
    "list": "2",
    "lines": 5
  },
  "hint": "Bỏ chặn:Đổi Chặn 1 thành 0.",
  "positions": [
    [
      160,
      -120
    ],
    [
      -110,
      -100
    ],
    [
      -125,
      -10
    ],
    [
      145,
      125
    ],
    [
      0,
      105
    ]
  ],
  "upright": true,
  "sizes": [
    34,
    36,
    40,
    45,
    50
  ],
  "layers": [
    5,
    4,
    1,
    3,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba dãy ghế có lối ngang từ cửa bên trái, tại y=-60,0,60. Kéo Bàn đến vị trí muốn thử (giới hạn x từ -20 đến 40 để chừa hành lang dọc), bấm Thước đổi ngang 60/120 pixel. Bấm Bạn nhỏ kiểm sơ đồ: bàn chắn lối nếu chạm đường ngang (x từ -100 đến 100). Rô-bốt vẽ các lối còn thông; bảng Dãy chỉ số dãy bị chặn và mỗi dãy 3 ghế. Kéo/đổi cỡ rồi kiểm lại.",
    "call": "Đánh dấu chỗ ngồi chưa có lối ra",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                105
              ],
              [
                0,
                30
              ],
              [
                0,
                0
              ]
            ]
          },
          {
            "actor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Rộng": 60,
          "BX": 0,
          "BY": 0,
          "Kẹt": 1,
          "Ghế": 3,
          "list": "2",
          "lines": 5
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "drag": [
              [
                0,
                105
              ],
              [
                -10,
                70
              ],
              [
                0,
                30
              ]
            ]
          },
          {
            "actor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Rộng": 120,
          "Kẹt": 2,
          "Ghế": 6,
          "list": "2,3",
          "lines": 4
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                105
              ],
              [
                20,
                110
              ],
              [
                35,
                120
              ]
            ]
          },
          {
            "actor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Rộng": 60,
          "BX": 35,
          "BY": 120,
          "Kẹt": 0,
          "Ghế": 0,
          "list": "",
          "lines": 6
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      344,
      70,
      130,
      130
    ]
  },
  "printCompact": true,
  "pen": true
});
