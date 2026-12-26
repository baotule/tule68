makeLesson("S394", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Ngã",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Thu",
        0
      ],
      [
        "set",
        "Về",
        0
      ],
      [
        "set",
        "Cờ",
        0
      ],
      [
        "wipe",
        "Lối"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -130,
        10
      ],
      [
        "say",
        "Chọn lối"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        1
      ],
      [
        "send",
        "Đi"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        2
      ],
      [
        "send",
        "Đi"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đi"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Về"
          ],
          0
        ],
        [
          [
            "if",
            [
              "<",
              [
                "var",
                "Ngã"
              ],
              5
            ],
            [
              [
                "add",
                "Ngã",
                1
              ],
              [
                "push",
                [
                  "var",
                  "Chọn"
                ],
                "Lối"
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "Ngã"
                    ],
                    "Đường"
                  ]
                ],
                [
                  [
                    "add",
                    "Đúng",
                    1
                  ]
                ],
                [
                  [
                    "add",
                    "Sai",
                    1
                  ],
                  [
                    "push",
                    [
                      "var",
                      "Ngã"
                    ],
                    "Dãy"
                  ]
                ]
              ],
              [
                "go",
                [
                  "-",
                  [
                    "×",
                    50,
                    [
                      "var",
                      "Ngã"
                    ]
                  ],
                  130
                ],
                [
                  "×",
                  35,
                  [
                    "-",
                    [
                      "×",
                      2,
                      [
                        "var",
                        "Chọn"
                      ]
                    ],
                    3
                  ]
                ]
              ],
              [
                "say",
                [
                  "join",
                  "Ngã ",
                  [
                    "var",
                    "Ngã"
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
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Về"
          ],
          0
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Ngã"
              ],
              5
            ],
            [
              [
                "set",
                "Về",
                1
              ],
              [
                "set",
                "Ngã",
                6
              ],
              [
                "send",
                "Lùi"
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
            "Về"
          ],
          1
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Cờ"
              ],
              1
            ],
            [
              [
                "say",
                "Nhặt cờ"
              ]
            ],
            [
              [
                "send",
                "Lùi"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Lùi"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Ngã"
          ],
          0
        ],
        [
          [
            "add",
            "Ngã",
            -1
          ],
          [
            "go",
            [
              "-",
              [
                "×",
                50,
                [
                  "var",
                  "Ngã"
                ]
              ],
              130
            ],
            10
          ],
          [
            "set",
            "Cờ",
            0
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Ngã"
              ],
              0
            ],
            [
              [
                "if",
                [
                  "not",
                  [
                    "=",
                    [
                      "item",
                      [
                        "var",
                        "Ngã"
                      ],
                      "Lối"
                    ],
                    [
                      "item",
                      [
                        "var",
                        "Ngã"
                      ],
                      "Đường"
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "Cờ",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "send",
            "Hiện"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Ngã"
              ],
              0
            ],
            [
              [
                "set",
                "Về",
                2
              ],
              [
                "say",
                [
                  "join",
                  "Cờ ",
                  [
                    "var",
                    "Thu"
                  ]
                ]
              ]
            ],
            [
              [
                "say",
                [
                  "join",
                  "Về ",
                  [
                    "var",
                    "Ngã"
                  ]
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
        "flag"
      ],
      [
        "hide"
      ]
    ],
    [
      4,
      [
        "receive",
        "Hiện"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Cờ"
          ],
          1
        ],
        [
          [
            "go",
            [
              "-",
              [
                "×",
                50,
                [
                  "var",
                  "Ngã"
                ]
              ],
              130
            ],
            95
          ],
          [
            "show"
          ]
        ],
        [
          [
            "hide"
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
            "Cờ"
          ],
          1
        ],
        [
          [
            "add",
            "Thu",
            1
          ],
          [
            "set",
            "Cờ",
            0
          ],
          [
            "hide"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ngã",
    "Sai",
    "Đúng",
    "Về",
    "Cờ",
    "Thu",
    "Chọn"
  ],
  "lists": {
    "Đường": [
      1,
      2,
      1,
      2,
      1
    ],
    "Lối": [],
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        9,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Thu",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ngã": 0,
    "Sai": 2,
    "Đúng": 3,
    "Về": 2,
    "Cờ": 0,
    "Thu": 2,
    "list": "2,4",
    "x": -130,
    "say": "Cờ 2",
    "fifthVisible": 0
  },
  "hint": "Quên đếm cờ:Đổi Thu cộng 1 thành 0.",
  "positions": [
    [
      -130,
      10
    ],
    [
      70,
      -120
    ],
    [
      -180,
      -115
    ],
    [
      175,
      -115
    ],
    [
      0,
      95
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    30,
    30,
    36
  ],
  "layers": [
    5,
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thẻ số là rẽ trái (1), Đồng hồ là rẽ phải (2). Thỏ đi năm ngã; đường đúng 1,2,1,2,1. Mỗi lần rẽ sai ghi số ngã vào Dãy. Bấm Rùa để quay về khi đi đủ năm ngã. Bấm Thỏ để lùi từng ngã. Cờ chỉ hiện ở ngã đã sai, phải bấm Cờ trước khi lùi tiếp; hết đường thì đếm số cờ đã thu.",
    "call": "Thu đủ cờ sửa sai trên đường về",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 4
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
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Ngã": 0,
          "Sai": 2,
          "Đúng": 3,
          "Về": 2,
          "Cờ": 0,
          "Thu": 2,
          "list": "2,4",
          "x": -130,
          "say": "Cờ 2",
          "fifthVisible": 0
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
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
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Ngã": 0,
          "Sai": 0,
          "Đúng": 5,
          "Về": 2,
          "Cờ": 0,
          "Thu": 0,
          "list": "",
          "x": -130,
          "say": "Cờ 0",
          "fifthVisible": 0
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Ngã": 4,
          "Sai": 2,
          "Đúng": 3,
          "Về": 1,
          "Cờ": 1,
          "Thu": 0,
          "list": "2,4",
          "x": 70,
          "say": "Nhặt cờ",
          "fifthVisible": 1
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      385,
      5,
      90,
      178
    ]
  },
  "printCompact": true,
  "varPositions": {
    "Ngã": [
      6,
      6
    ],
    "Sai": [
      125,
      6
    ],
    "Đúng": [
      245,
      6
    ],
    "Về": [
      6,
      34
    ],
    "Cờ": [
      125,
      34
    ],
    "Thu": [
      245,
      34
    ]
  }
});
