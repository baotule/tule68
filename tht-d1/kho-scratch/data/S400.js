makeLesson("S400", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      4,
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
        "clear"
      ],
      [
        "up"
      ],
      [
        "set",
        "Đội",
        1
      ],
      [
        "set",
        "A",
        3
      ],
      [
        "set",
        "B",
        3
      ],
      [
        "set",
        "Điểm A",
        0
      ],
      [
        "set",
        "Điểm B",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        170,
        -125
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Đội",
        [
          "-",
          3,
          [
            "var",
            "Đội"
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
        "either",
        [
          "=",
          [
            "var",
            "Đội"
          ],
          1
        ],
        [
          [
            "if",
            [
              ">",
              [
                "var",
                "A"
              ],
              0
            ],
            [
              [
                "add",
                "A",
                -1
              ],
              [
                "add",
                "B",
                1
              ]
            ]
          ]
        ],
        [
          [
            "if",
            [
              ">",
              [
                "var",
                "B"
              ],
              0
            ],
            [
              [
                "add",
                "B",
                -1
              ],
              [
                "add",
                "A",
                1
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
        "set",
        "r",
        [
          "+",
          1,
          [
            "math",
            "floor",
            [
              "/",
              [
                "-",
                100,
                [
                  "my"
                ]
              ],
              50
            ]
          ]
        ]
      ],
      [
        "set",
        "c",
        1
      ],
      [
        "if",
        [
          ">",
          [
            "mx"
          ],
          0
        ],
        [
          [
            "set",
            "c",
            2
          ]
        ]
      ],
      [
        "set",
        "Ô",
        [
          "+",
          [
            "×",
            2,
            [
              "-",
              [
                "var",
                "r"
              ],
              1
            ]
          ],
          [
            "var",
            "c"
          ]
        ]
      ],
      [
        "if",
        [
          "not",
          [
            "contains",
            [
              "var",
              "Ô"
            ],
            "Dãy"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Đội"
              ],
              1
            ],
            [
              [
                "if",
                [
                  "và",
                  [
                    "<",
                    [
                      "var",
                      "r"
                    ],
                    3
                  ],
                  [
                    ">",
                    [
                      "var",
                      "A"
                    ],
                    0
                  ]
                ],
                [
                  [
                    "add",
                    "A",
                    -1
                  ],
                  [
                    "send",
                    "Sáng"
                  ]
                ]
              ]
            ],
            [
              [
                "if",
                [
                  "và",
                  [
                    ">",
                    [
                      "var",
                      "r"
                    ],
                    2
                  ],
                  [
                    ">",
                    [
                      "var",
                      "B"
                    ],
                    0
                  ]
                ],
                [
                  [
                    "add",
                    "B",
                    -1
                  ],
                  [
                    "send",
                    "Sáng"
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Sáng"
      ],
      [
        "push",
        [
          "var",
          "Ô"
        ],
        "Dãy"
      ],
      [
        "set",
        "GX",
        [
          "-",
          [
            "×",
            [
              "var",
              "c"
            ],
            80
          ],
          120
        ]
      ],
      [
        "set",
        "GY",
        [
          "-",
          125,
          [
            "×",
            [
              "var",
              "r"
            ],
            50
          ]
        ]
      ],
      [
        "go",
        [
          "-",
          [
            "var",
            "GX"
          ],
          12
        ],
        [
          "var",
          "GY"
        ]
      ],
      [
        "width",
        30
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đội"
          ],
          1
        ],
        [
          [
            "penColor",
            "#4bd6db"
          ]
        ],
        [
          [
            "penColor",
            "#ffd35a"
          ]
        ]
      ],
      [
        "down"
      ],
      [
        "dx",
        24
      ],
      [
        "up"
      ],
      [
        "go",
        170,
        -125
      ],
      [
        "if",
        [
          "và",
          [
            "contains",
            [
              "-",
              [
                "×",
                2,
                [
                  "var",
                  "r"
                ]
              ],
              1
            ],
            "Dãy"
          ],
          [
            "contains",
            [
              "×",
              2,
              [
                "var",
                "r"
              ]
            ],
            "Dãy"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Đội"
              ],
              1
            ],
            [
              [
                "add",
                "Điểm A",
                1
              ]
            ],
            [
              [
                "add",
                "Điểm B",
                1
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
        "say",
        [
          "join",
          [
            "join",
            "A: ",
            [
              "var",
              "Điểm A"
            ]
          ],
          [
            "join",
            " / B: ",
            [
              "var",
              "Điểm B"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Đội",
    "A",
    "B",
    "Điểm A",
    "Điểm B",
    "r",
    "c",
    "Ô",
    "GX",
    "GY"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "r",
    "c",
    "Ô",
    "GX",
    "GY"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        2,
        0,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "B",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đội": 2,
    "A": 0,
    "B": 0,
    "Điểm A": 1,
    "Điểm B": 2,
    "list": "1,2,5,6,7,8",
    "lines": 6,
    "penLength": 144,
    "say": "A: 1 / B: 2"
  },
  "hint": "Lưới 3 cột:Thử tính điểm khi cả ba ô sáng.",
  "positions": [
    [
      -170,
      -125
    ],
    [
      170,
      -125
    ],
    [
      0,
      0
    ],
    [
      -90,
      -145
    ],
    [
      90,
      -145
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    20,
    100,
    100,
    100
  ],
  "layers": [
    5,
    5,
    1,
    4,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Lưới 4×2: 2 hàng trên của đội A (Đội=1) màu xanh, 2 hàng dưới của B (Đội=2) màu vàng. Mỗi đội 3 lượt. Bấm Bạn nhỏ đổi đội, chạm ô đúng đội chưa sáng để thắp đèn và trừ lượt; hai ô cùng hàng đều sáng được 1 điểm. Chuyển nhường 1 lượt còn lại sang đội kia. Đèn đọc tổng điểm; Xóa đặt lại.",
    "call": "Trao giải đồng đội theo số hàng đủ màu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -40,
              75
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              40,
              75
            ],
            "name": "Lưới đèn"
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "point": [
              -40,
              -25
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              40,
              -25
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              -40,
              -75
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              40,
              -75
            ],
            "name": "Lưới đèn"
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Đội": 2,
          "A": 0,
          "B": 0,
          "Điểm A": 1,
          "Điểm B": 2,
          "list": "1,2,5,6,7,8",
          "lines": 6,
          "penLength": 144,
          "say": "A: 1 / B: 2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -40,
              75
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              -40,
              75
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              40,
              -25
            ],
            "name": "Lưới đèn"
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": 2,
          "B": 3,
          "Điểm A": 0,
          "Điểm B": 0,
          "list": "1",
          "lines": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "point": [
              -40,
              -25
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              40,
              -25
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              -40,
              -75
            ],
            "name": "Lưới đèn"
          },
          {
            "point": [
              40,
              -75
            ],
            "name": "Lưới đèn"
          }
        ],
        "expect": {
          "A": 3,
          "B": 0,
          "Điểm A": 0,
          "Điểm B": 1,
          "list": "5,6,7",
          "lines": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -40,
              75
            ],
            "name": "Lưới đèn"
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "A": 3,
          "B": 3,
          "Điểm A": 0,
          "Điểm B": 0,
          "list": "",
          "lines": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      100,
      100
    ]
  },
  "varPositions": {
    "Đội": [
      125,
      6
    ],
    "A": [
      320,
      6
    ],
    "B": [
      320,
      34
    ],
    "Điểm A": [
      320,
      62
    ],
    "Điểm B": [
      320,
      90
    ]
  },
  "printCompact": true,
  "pen": true
});
