makeLesson("S025", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Hướng",
        0
      ],
      [
        "set",
        "Chạm",
        0
      ],
      [
        "say",
        "Chọn hướng"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Hướng",
        -80
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Hướng",
        80
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        -30
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Hướng"
          ],
          0
        ],
        [
          [
            "say",
            "Chọn hướng"
          ]
        ],
        [
          [
            "set",
            "Chạm",
            0
          ],
          [
            "go",
            0,
            -30
          ],
          [
            "repeat",
            3,
            [
              [
                "dx",
                [
                  "var",
                  "Hướng"
                ]
              ],
              [
                "dy",
                12
              ],
              [
                "if",
                [
                  ">",
                  [
                    "math",
                    "abs",
                    [
                      "pos"
                    ]
                  ],
                  100
                ],
                [
                  [
                    "x",
                    [
                      "×",
                      100,
                      [
                        "/",
                        [
                          "var",
                          "Hướng"
                        ],
                        80
                      ]
                    ]
                  ],
                  [
                    "set",
                    "Hướng",
                    [
                      "-",
                      0,
                      [
                        "var",
                        "Hướng"
                      ]
                    ]
                  ],
                  [
                    "add",
                    "Chạm",
                    1
                  ]
                ]
              ],
              [
                "wait",
                0.12
              ]
            ]
          ],
          [
            "set",
            "Chỗ",
            [
              "pos"
            ]
          ],
          [
            "set",
            "Cao",
            [
              "height"
            ]
          ],
          [
            "send",
            "Đón"
          ],
          [
            "say",
            [
              "join",
              "Bật ",
              [
                "var",
                "Chạm"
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
        "Đón"
      ],
      [
        "go",
        [
          "var",
          "Chỗ"
        ],
        [
          "var",
          "Cao"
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
        65,
        30
      ]
    ]
  ],
  "vars": [
    "Hướng",
    "Chạm",
    "Chỗ",
    "Cao"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        3,
        2,
        2,
        2,
        2,
        1,
        2
      ],
      "kind": "variable",
      "wrong": [
        "+",
        0,
        [
          "var",
          "Hướng"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Hướng": -80,
    "Chạm": 1,
    "Chỗ": 20,
    "Cao": 6,
    "other": 20,
    "otherY": 6,
    "thirdX": 20,
    "thirdY": 6,
    "say": "Bật 1"
  },
  "hint": "Không đảo chiều:Giữ nguyên Hướng sau va tường.",
  "positions": [
    [
      -40,
      0
    ],
    [
      65,
      30
    ],
    [
      0,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    28,
    48
  ],
  "layers": [
    2,
    1,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ để chọn trái, hoặc Bạn đồng hành để chọn phải. Bấm Bóng: bóng chạy chéo lên, tới tường x=100 hay -100 thì đảo riêng bước ngang, vẫn lên cao. Sau ba bước bạn đón tại vị trí bóng. Chưa chọn thì bóng nhắc.",
    "call": "Bạn đón sau một lần bật",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Hướng": -80,
          "Chạm": 1,
          "Chỗ": 20,
          "Cao": 6,
          "other": 20,
          "otherY": 6,
          "thirdX": 20,
          "thirdY": 6,
          "say": "Bật 1"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Hướng": 80,
          "Chạm": 1,
          "Chỗ": -20,
          "Cao": 6,
          "other": -20,
          "otherY": 6,
          "thirdX": -20,
          "thirdY": 6,
          "say": "Bật 1"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Hướng": 0,
          "Chạm": 0,
          "say": "Chọn hướng",
          "thirdX": 0,
          "thirdY": -30
        }
      }
    ]
  }
});
