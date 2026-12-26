makeLesson("S019", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mốc",
        0
      ],
      [
        "clear"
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
        -75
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
                    "my"
                  ],
                  0
                ],
                [
                  [
                    "x",
                    [
                      "mx"
                    ]
                  ],
                  [
                    "set",
                    "Mốc",
                    [
                      "pos"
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
      1,
      [
        "click"
      ],
      [
        "send",
        "Góc"
      ]
    ],
    [
      0,
      [
        "receive",
        "Góc"
      ],
      [
        "up"
      ],
      [
        "go",
        -140,
        -75
      ],
      [
        "clear"
      ],
      [
        "dir",
        90
      ],
      [
        "width",
        4
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "var",
          "Mốc"
        ],
        -75
      ],
      [
        "turn",
        -90
      ],
      [
        "move",
        80
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Mốc"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        9
      ],
      "kind": "variable",
      "wrong": [
        "turn",
        90
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mốc": 80,
    "x": 80,
    "y": 5,
    "dir": 0,
    "lines": 2
  },
  "hint": "Đường cao hơn:Đổi đoạn lên từ 80 thành 100.",
  "positions": [
    [
      -140,
      -75
    ],
    [
      130,
      100
    ],
    [
      0,
      -75
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Mốc vàng sang trái/phải dọc vùng dưới. Bấm Rùa: Thỏ xuất phát từ (-140,-75), vẽ ngang tới đúng cột Mốc, quay một góc 90° rồi đi lên 80 bước. Đặt mốc khác và thử lại.",
    "call": "Vệt đường hiện đúng một góc",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -75
              ],
              [
                40,
                -75
              ],
              [
                80,
                -75
              ]
            ]
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mốc": 80,
          "x": 80,
          "y": 5,
          "dir": 0,
          "lines": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -75
              ],
              [
                -20,
                -75
              ],
              [
                -60,
                -75
              ]
            ]
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mốc": -60,
          "x": -60,
          "y": 5,
          "lines": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mốc": 0,
          "x": 0,
          "y": 5,
          "lines": 2
        }
      }
    ]
  },
  "pen": true
});
