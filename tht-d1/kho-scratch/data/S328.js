makeLesson("S328", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -40,
        60
      ]
    ],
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
        "Giữ",
        0
      ],
      [
        "set",
        "Gió",
        10
      ],
      [
        "set",
        "Chỗ",
        -40
      ],
      [
        "set",
        "Bước",
        3
      ],
      [
        "set",
        "Hụt",
        0
      ],
      [
        "go",
        20,
        -30
      ],
      [
        "say",
        "Đặt giỏ"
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
                    -30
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
                        "Giỏ",
                        [
                          "pos"
                        ]
                      ],
                      [
                        "send",
                        "Rơi"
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
      0,
      [
        "receive",
        "Rơi"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "var",
          "Bước"
        ],
        [
          [
            "add",
            "Chỗ",
            [
              "var",
              "Gió"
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
        "Hụt",
        [
          "math",
          "abs",
          [
            "-",
            [
              "var",
              "Giỏ"
            ],
            [
              "var",
              "Chỗ"
            ]
          ]
        ]
      ],
      [
        "send",
        "Đến"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Hụt"
          ],
          0
        ],
        [
          [
            "say",
            "Đỡ được"
          ]
        ],
        [
          [
            "send",
            "Hụt"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đến"
      ],
      [
        "go",
        [
          "var",
          "Chỗ"
        ],
        60
      ]
    ],
    [
      2,
      [
        "receive",
        "Hụt"
      ],
      [
        "say",
        [
          "join",
          "Hụt ",
          [
            "var",
            "Hụt"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Gió",
    "Giỏ",
    "Chỗ",
    "Bước",
    "Hụt",
    "Giữ",
    "i"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa",
    "Giữ",
    "i"
  ],
  "bugs": [
    {
      "path": [
        1,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Gió",
        20
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -10,
    "y": -30,
    "startX": 20,
    "Gió": 10,
    "Giỏ": -10,
    "Chỗ": -10,
    "Bước": 3,
    "Hụt": 0,
    "Giữ": 1,
    "Khóa": 1,
    "say": "Đỡ được",
    "other": -10
  },
  "hint": "Gió mạnh hơn:Đổi gió từ 10 thành 20.",
  "positions": [
    [
      20,
      -30
    ],
    [
      -40,
      60
    ],
    [
      110,
      30
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    50,
    36
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo giỏ rồi thả. Quả đi từ -40, mỗi bước cộng gió 10, ba bước thì dừng ở -10. Thả giỏ ở -10 thì đỡ được. Thả ở 20 thì hụt 30. Thả ở 50 thì hụt 60.",
    "call": "Vẽ khoảng hụt từ giỏ tới quả",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            20,
            -30
          ],
          [
            0,
            -30
          ],
          [
            -10,
            -30
          ]
        ],
        "expect": {
          "x": -10,
          "y": -30,
          "startX": 20,
          "Gió": 10,
          "Giỏ": -10,
          "Chỗ": -10,
          "Bước": 3,
          "Hụt": 0,
          "Giữ": 1,
          "Khóa": 1,
          "say": "Đỡ được",
          "other": -10
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            20,
            -30
          ],
          [
            0,
            -30
          ],
          [
            20,
            -30
          ]
        ],
        "expect": {
          "x": 20,
          "y": -30,
          "startX": 20,
          "Gió": 10,
          "Giỏ": 20,
          "Chỗ": -10,
          "Bước": 3,
          "Hụt": 30,
          "Giữ": 1,
          "Khóa": 1,
          "say": "Hụt 30",
          "other": -10
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            20,
            -30
          ],
          [
            30,
            -30
          ],
          [
            50,
            -30
          ]
        ],
        "expect": {
          "x": 50,
          "y": -30,
          "startX": 20,
          "Gió": 10,
          "Giỏ": 50,
          "Chỗ": -10,
          "Bước": 3,
          "Hụt": 60,
          "Giữ": 1,
          "Khóa": 1,
          "say": "Hụt 60",
          "other": -10
        }
      }
    ]
  }
});
