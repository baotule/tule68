makeLesson("S181", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -40,
        0
      ],
      [
        "set",
        "X",
        -40
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      2,
      [
        "click"
      ],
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
            "if",
            [
              "<",
              [
                "math",
                "abs",
                [
                  "mx"
                ]
              ],
              101
            ],
            [
              [
                "x",
                [
                  "mx"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "X",
        [
          "pos"
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      3,
      [
        "receive",
        "Vẽ"
      ],
      [
        "go",
        [
          "+",
          [
            "var",
            "X"
          ],
          60
        ],
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "set",
        "R",
        0
      ],
      [
        "width",
        2
      ],
      [
        "repeat",
        3,
        [
          [
            "add",
            "R",
            20
          ],
          [
            "set",
            "Góc",
            0
          ],
          [
            "go",
            [
              "+",
              [
                "var",
                "X"
              ],
              [
                "var",
                "R"
              ]
            ],
            0
          ],
          [
            "down"
          ],
          [
            "repeat",
            12,
            [
              [
                "add",
                "Góc",
                30
              ],
              [
                "go",
                [
                  "+",
                  [
                    "var",
                    "X"
                  ],
                  [
                    "×",
                    [
                      "var",
                      "R"
                    ],
                    [
                      "math",
                      "cos",
                      [
                        "var",
                        "Góc"
                      ]
                    ]
                  ]
                ],
                [
                  "×",
                  [
                    "var",
                    "R"
                  ],
                  [
                    "math",
                    "sin",
                    [
                      "var",
                      "Góc"
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "up"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "X",
    "R",
    "Góc"
  ],
  "lists": {},
  "hiddenVars": [
    "Góc"
  ],
  "bugs": [
    {
      "path": [
        4,
        6,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "R",
        15
      ]
    }
  ],
  "count": 1,
  "tests": {
    "X": 30,
    "R": 60,
    "lines": 36,
    "penLength": 745.3988498952597,
    "fourthX": 90,
    "fourthY": 0,
    "x": 90,
    "y": 0
  },
  "hint": "Vòng mịn:Thử 24 đoạn với góc 15 độ.",
  "positions": [
    [
      0,
      0
    ],
    [
      -170,
      -100
    ],
    [
      -40,
      0
    ],
    [
      20,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    8,
    25,
    60,
    50
  ],
  "layers": [
    1,
    4,
    3,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Giọt nước tới tâm mới theo hàng ngang y=0 trong khoảng x=-100..100. Khi thả, Bút vẽ 3 vòng 12 đoạn chung tâm, bán kính 20,40,60. Phao nằm ở mép phải vòng ngoài. Bấm Cá vẽ lại tại tâm đã chọn.",
    "call": "Vòng ngoài chạm phao giới hạn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 2
          },
          {
            "drag": [
              [
                -40,
                0
              ],
              [
                -20,
                0
              ],
              [
                30,
                0
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "X": 30,
          "R": 60,
          "lines": 36,
          "penLength": 745.3988498952597,
          "fourthX": 90,
          "fourthY": 0,
          "x": 90,
          "y": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 2
          },
          {
            "drag": [
              [
                -40,
                0
              ],
              [
                -60,
                0
              ],
              [
                -90,
                0
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "X": -90,
          "R": 60,
          "fourthX": -30,
          "fourthY": 0,
          "lines": 36
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "X": -40,
          "R": 60,
          "lines": 36
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
