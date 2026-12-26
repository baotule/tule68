makeLesson("S082", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Rõ",
        0
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "set",
        "Gần",
        0
      ],
      [
        "set",
        "Xa",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "effect",
        "ghost",
        100
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "effect",
        "ghost",
        100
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
          "hoặc",
          [
            "not",
            [
              "pressed"
            ]
          ],
          [
            "=",
            [
              "var",
              "Bước"
            ],
            4
          ]
        ],
        [
          [
            "wait",
            0.7
          ],
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "add",
                "Bước",
                1
              ],
              [
                "set",
                "Rõ",
                [
                  "×",
                  25,
                  [
                    "var",
                    "Bước"
                  ]
                ]
              ],
              [
                "send",
                "Tan"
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
        "Tan"
      ],
      [
        "effect",
        "ghost",
        [
          "-",
          100,
          [
            "×",
            50,
            [
              "var",
              "Bước"
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bước"
          ],
          2
        ],
        [
          [
            "set",
            "Gần",
            1
          ],
          [
            "push",
            "Chim",
            "Dãy"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Tan"
      ],
      [
        "effect",
        "ghost",
        [
          "-",
          100,
          [
            "×",
            25,
            [
              "var",
              "Bước"
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bước"
          ],
          4
        ],
        [
          [
            "set",
            "Xa",
            1
          ],
          [
            "push",
            "Bướm",
            "Dãy"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Rõ",
    "Bước",
    "Gần",
    "Xa"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2
      ],
      "kind": "variable",
      "wrong": [
        "effect",
        "ghost",
        [
          "-",
          100,
          [
            "×",
            25,
            [
              "var",
              "Bước"
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 2,
    "Rõ": 50,
    "Gần": 1,
    "Xa": 0,
    "list": "Chim",
    "ghost": 0,
    "otherGhost": 50
  },
  "hint": "Sương dày:Thử 6 bước, bạn gần rõ sau 3.",
  "positions": [
    [
      -95,
      -15
    ],
    [
      100,
      40
    ],
    [
      0,
      -120
    ]
  ],
  "upright": true,
  "sizes": [
    35,
    25,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ Mốc để tan sương từng bước. Bạn gần (Chim) hiện rõ sau bước 2, bạn xa (Bướm) hiện sau bước 4. Thả tay giữa chừng, trạng thái được giữ; giữ tiếp tới đủ 4. Cờ xanh làm sương trở lại.",
    "call": "Đọc đúng thứ tự bạn xuất hiện",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "actor": 2,
              "x": 0,
              "y": -120,
              "until": {
                "Bước": 2
              }
            }
          }
        ],
        "expect": {
          "Bước": 2,
          "Rõ": 50,
          "Gần": 1,
          "Xa": 0,
          "list": "Chim",
          "ghost": 0,
          "otherGhost": 50
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "actor": 2,
              "x": 0,
              "y": -120,
              "until": {
                "Bước": 4
              }
            }
          }
        ],
        "expect": {
          "Bước": 4,
          "Rõ": 100,
          "Gần": 1,
          "Xa": 1,
          "list": "Chim,Bướm",
          "ghost": 0,
          "otherGhost": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "actor": 2,
              "x": 0,
              "y": -120,
              "until": {
                "Bước": 1
              }
            }
          }
        ],
        "expect": {
          "Bước": 1,
          "Gần": 0,
          "Xa": 0,
          "list": "",
          "ghost": 50,
          "otherGhost": 75
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "actor": 2,
              "x": 0,
              "y": -120,
              "until": {
                "Bước": 2
              }
            }
          },
          {
            "hold": {
              "actor": 2,
              "x": 0,
              "y": -120,
              "until": {
                "Bước": 4
              }
            }
          }
        ],
        "expect": {
          "Bước": 4,
          "list": "Chim,Bướm"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      330,
      6,
      140,
      90
    ]
  }
});
