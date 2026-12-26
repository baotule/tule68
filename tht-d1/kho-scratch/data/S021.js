makeLesson("S021", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Chiều",
        30
      ],
      [
        "set",
        "Góc",
        90
      ],
      [
        "set",
        "Bận",
        0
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
            "Chiều",
            [
              "×",
              -1,
              [
                "var",
                "Chiều"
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
            "Bắt đầu"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Bắt đầu"
      ],
      [
        "effect",
        "brightness",
        0
      ],
      [
        "send",
        "Vòng"
      ],
      [
        "effect",
        "brightness",
        35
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
        "Vòng"
      ],
      [
        "repeat",
        12,
        [
          [
            "add",
            "Góc",
            [
              "var",
              "Chiều"
            ]
          ],
          [
            "go",
            [
              "×",
              80,
              [
                "math",
                "sin",
                [
                  "var",
                  "Góc"
                ]
              ]
            ],
            [
              "×",
              80,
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
            "wait",
            0.12
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chiều",
    "Góc",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        4,
        2
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        11,
        [
          [
            "add",
            "Góc",
            [
              "var",
              "Chiều"
            ]
          ],
          [
            "go",
            [
              "×",
              80,
              [
                "math",
                "sin",
                [
                  "var",
                  "Góc"
                ]
              ]
            ],
            [
              "×",
              80,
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
            "wait",
            0.12
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chiều": 30,
    "Góc": 450,
    "x": 80,
    "y": 0
  },
  "hint": "Đổi bán kính:Thử 60 bước và giữ đủ 12 nhịp.",
  "positions": [
    [
      80,
      0
    ],
    [
      -170,
      -115
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    28,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ chọn chiều (+30 hay -30). Bấm Hoa, Ong bay 12 nhịp quanh tâm, bán kính 80 không đổi. Hoa sáng khi đủ vòng. Cờ xanh đặt lại.",
    "call": "Đủ một vòng cánh hoa sáng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Chiều": 30,
          "Góc": 450,
          "x": 80,
          "y": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Chiều": -30,
          "Góc": -270,
          "x": 80,
          "y": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.3
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Chiều": -30,
          "Góc": 90,
          "x": 80,
          "y": 0
        }
      }
    ]
  }
});
