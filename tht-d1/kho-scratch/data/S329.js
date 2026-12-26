makeLesson("S329", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Thành",
        0
      ],
      [
        "set",
        "Về",
        0
      ],
      [
        "say",
        "Vuốt bóng"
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
        -90
      ],
      [
        "waitFor",
        [
          "pressed"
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
      ],
      [
        "set",
        "Bước",
        [
          "/",
          [
            "mx"
          ],
          2
        ]
      ],
      [
        "repeat",
        8,
        [
          [
            "dx",
            [
              "var",
              "Bước"
            ]
          ],
          [
            "dy",
            20
          ],
          [
            "if",
            [
              "not",
              [
                "<",
                [
                  "math",
                  "abs",
                  [
                    "pos"
                  ]
                ],
                120
              ]
            ],
            [
              [
                "x",
                [
                  "-",
                  [
                    "×",
                    240,
                    [
                      "/",
                      [
                        "var",
                        "Bước"
                      ],
                      [
                        "math",
                        "abs",
                        [
                          "var",
                          "Bước"
                        ]
                      ]
                    ]
                  ],
                  [
                    "pos"
                  ]
                ]
              ],
              [
                "set",
                "Bước",
                [
                  "-",
                  0,
                  [
                    "var",
                    "Bước"
                  ]
                ]
              ],
              [
                "add",
                "Thành",
                1
              ]
            ]
          ],
          [
            "wait",
            0.15
          ]
        ]
      ],
      [
        "send",
        "Xét"
      ]
    ],
    [
      2,
      [
        "receive",
        "Xét"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Thành"
          ],
          1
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
                  "pos"
                ]
              ],
              20
            ],
            [
              [
                "set",
                "Về",
                1
              ],
              [
                "send",
                "Đúng"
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
        "Đúng"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        "Về ô"
      ]
    ]
  ],
  "vars": [
    "Bước",
    "Thành",
    "Về"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        6,
        2,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bước",
        [
          "var",
          "Bước"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Thành": 1,
    "Về": 1,
    "thirdX": 0,
    "thirdY": 70,
    "otherWear": 2,
    "say": "Về ô"
  },
  "hint": "Không đảo chiều:Giữ nguyên Bước.",
  "positions": [
    [
      -150,
      -55
    ],
    [
      155,
      -40
    ],
    [
      0,
      -90
    ],
    [
      0,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    48,
    40
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ chuột từ Bóng ở (0,-90), vuốt ngang rồi thả. Độ vuốt quyết định bước ngang bằng x chuột/2. Bóng chạy lên 8 nhịp; chạm thành x=±120 thì đảo chiều. Chỉ khi chạm đúng một thành và về gần mốc x=0 mới đạt.",
    "call": "Ô ghi số lần bóng chạm thành",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -90
              ],
              [
                30,
                -90
              ],
              [
                60,
                -90
              ]
            ]
          },
          {
            "waitVar": {
              "Về": 1
            }
          }
        ],
        "expect": {
          "Thành": 1,
          "Về": 1,
          "thirdX": 0,
          "thirdY": 70,
          "otherWear": 2,
          "say": "Về ô"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -90
              ],
              [
                60,
                -90
              ],
              [
                120,
                -90
              ]
            ]
          },
          {
            "waitVar": {
              "Thành": 2
            }
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Thành": 2,
          "Về": 0,
          "thirdX": 0,
          "thirdY": 70
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -90
              ],
              [
                15,
                -90
              ],
              [
                30,
                -90
              ]
            ]
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Thành": 1,
          "Về": 0,
          "thirdX": 120,
          "thirdY": 70
        }
      }
    ]
  }
});
