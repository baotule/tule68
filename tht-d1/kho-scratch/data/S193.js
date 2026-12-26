makeLesson("S193", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Trong",
        0
      ],
      [
        "set",
        "Ngoài",
        0
      ],
      [
        "set",
        "Biên",
        0
      ],
      [
        "set",
        "R",
        12
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        0
      ],
      [
        "say",
        "Kéo biên"
      ]
    ],
    [
      3,
      [
        "receive",
        "Đếm"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Trong"
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Đếm"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Trong"
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        145,
        -95
      ]
    ],
    [
      1,
      [
        "receive",
        "Đếm"
      ],
      [
        "say",
        "Trong tổ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Ô"
      ],
      [
        "set",
        "Bụng",
        [
          "+",
          [
            "math",
            "abs",
            [
              "var",
              "X"
            ]
          ],
          [
            "var",
            "R"
          ]
        ]
      ],
      [
        "set",
        "Cao",
        [
          "+",
          [
            "math",
            "abs",
            [
              "var",
              "Y"
            ]
          ],
          [
            "var",
            "R"
          ]
        ]
      ],
      [
        "either",
        [
          "hoặc",
          [
            ">",
            [
              "var",
              "Bụng"
            ],
            [
              "var",
              "Biên"
            ]
          ],
          [
            ">",
            [
              "var",
              "Cao"
            ],
            [
              "var",
              "Biên"
            ]
          ]
        ],
        [
          [
            "add",
            "Ngoài",
            1
          ]
        ],
        [
          [
            "add",
            "Trong",
            1
          ],
          [
            "go",
            [
              "var",
              "X"
            ],
            [
              "var",
              "Y"
            ]
          ],
          [
            "dir",
            0
          ],
          [
            "down"
          ],
          [
            "move",
            8
          ],
          [
            "up"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "go",
        -130,
        -30
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "either",
                [
                  "pressed"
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
                  ],
                  [
                    "set",
                    "Giữ",
                    1
                  ]
                ],
                [
                  [
                    "if",
                    [
                      "=",
                      [
                        "var",
                        "Giữ"
                      ],
                      1
                    ],
                    [
                      [
                        "set",
                        "Khóa",
                        1
                      ],
                      [
                        "set",
                        "Biên",
                        [
                          "pos"
                        ]
                      ],
                      [
                        "send",
                        "Xếp"
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Đếm"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xếp"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        5,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "X",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Cột"
            ]
          ],
          [
            "set",
            "Y",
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
            "send",
            "Ô"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Trong"
          ],
          3
        ],
        [
          [
            "say",
            "Ba ô kín"
          ],
          [
            "send",
            "Đếm"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Trong"
              ],
              1
            ],
            [
              [
                "say",
                "Một ô"
              ]
            ],
            [
              [
                "say",
                "Trống"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "X",
    "Y",
    "R",
    "Biên",
    "Bụng",
    "Cao",
    "Trong",
    "Ngoài",
    "Số",
    "Giờ",
    "Giữ",
    "i"
  ],
  "lists": {
    "Cột": [
      -36,
      0,
      36,
      -18,
      18
    ],
    "Hàng": [
      0,
      0,
      0,
      24,
      24
    ]
  },
  "hiddenVars": [
    "Khóa",
    "X",
    "Y",
    "Bụng",
    "Cao",
    "Giữ",
    "i"
  ],
  "bugs": [
    {
      "path": [
        0,
        6
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "R",
        20
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trong": 3,
    "Ngoài": 2,
    "Biên": 40,
    "R": 12,
    "lines": 3,
    "x": 18,
    "y": 32,
    "say": "Trong tổ",
    "Số": 3,
    "Giờ": 3,
    "Khóa": 1
  },
  "hint": "Thu hẹp biên:Đổi bán kính ô từ 12 thành 20.",
  "positions": [
    [
      0,
      0
    ],
    [
      145,
      -95
    ],
    [
      -130,
      -30
    ],
    [
      -150,
      100
    ],
    [
      150,
      100
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    70,
    36,
    36
  ],
  "layers": [
    5,
    4,
    1,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 2,
    "taps": 1,
    "guide": "Kéo Hoa để đặt biên tổ. Thả ở x 40 thì ba ô kín. Thả ở x 28 thì còn một ô. Thả ở x 8 thì tổ trống.",
    "call": "Đếm các ô kín nằm trọn trong tổ",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            -130,
            -30
          ],
          [
            -40,
            -30
          ],
          [
            40,
            -30
          ]
        ],
        "expect": {
          "Trong": 3,
          "Ngoài": 2,
          "Biên": 40,
          "R": 12,
          "lines": 3,
          "x": 18,
          "y": 32,
          "say": "Trong tổ",
          "Số": 3,
          "Giờ": 3,
          "Khóa": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -130,
            -30
          ],
          [
            -50,
            -30
          ],
          [
            28,
            -30
          ]
        ],
        "expect": {
          "Trong": 1,
          "Ngoài": 4,
          "Biên": 28,
          "R": 12,
          "lines": 1,
          "x": 0,
          "y": 8,
          "say": "Một ô",
          "Số": 0,
          "Giờ": 0,
          "Khóa": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -130,
            -30
          ],
          [
            -60,
            -30
          ],
          [
            8,
            -30
          ]
        ],
        "expect": {
          "Trong": 0,
          "Ngoài": 5,
          "Biên": 8,
          "R": 12,
          "lines": 0,
          "x": 0,
          "y": 0,
          "say": "Trống",
          "Số": 0,
          "Giờ": 0,
          "Khóa": 1
        }
      }
    ]
  },
  "printBreak": {
    "8": 3
  },
  "pen": true
});
