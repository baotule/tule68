makeLesson("S113", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mức",
        0
      ],
      [
        "go",
        -100,
        -50
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "mx"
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
                        "Mức"
                      ],
                      3
                    ],
                    [
                      [
                        "add",
                        "Mức",
                        1
                      ],
                      [
                        "dy",
                        30
                      ],
                      [
                        "wait",
                        0.4
                      ]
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
  "vars": [
    "Mức"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        4,
        1,
        0,
        2,
        0,
        2,
        0,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "dy",
        -30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mức": 3,
    "y": 40
  },
  "hint": "Mức thấp:Thử giảm bước 30 còn 20.",
  "positions": [
    [
      -100,
      -50
    ],
    [
      100,
      80
    ],
    [
      100,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    35,
    60
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ chuột tại Ong ở gốc trái: Ong bay lên theo từng mức, biến Mức hiện cao dần (không cần loa). Thả chuột, Ong dừng; bấm cờ xanh để hạ xuống và bắt đầu lại.",
    "call": "Ong hạ giọng lúc đậu hoa",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": -100,
              "y": -50,
              "until": {
                "Mức": 3
              }
            }
          }
        ],
        "expect": {
          "Mức": 3,
          "y": 40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          }
        ],
        "expect": {
          "Mức": 0,
          "y": -50
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": -100,
              "y": -50,
              "until": {
                "Mức": 1
              }
            }
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Mức": 1,
          "y": -20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                100,
                -50
              ],
              [
                110,
                0
              ],
              [
                120,
                50
              ]
            ]
          }
        ],
        "expect": {
          "Mức": 0,
          "y": -50
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": -100,
              "y": -50,
              "until": {
                "Mức": 3
              }
            }
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Mức": 3,
          "y": 40
        }
      }
    ]
  }
});
