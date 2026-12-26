makeLesson("S180", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -100,
        -100
      ],
      [
        "set",
        "Cua",
        90
      ],
      [
        "set",
        "Góc",
        15
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "clear"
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
            "Cua",
            [
              "-",
              135,
              [
                "var",
                "Cua"
              ]
            ]
          ],
          [
            "set",
            "Góc",
            [
              "/",
              [
                "var",
                "Cua"
              ],
              6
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
            "Chuyến"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Chuyến"
      ],
      [
        "send",
        "Vẽ"
      ],
      [
        "send",
        "Đi"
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
        "Vẽ"
      ],
      [
        "up"
      ],
      [
        "clear"
      ],
      [
        "go",
        -100,
        -55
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
        "repeat",
        6,
        [
          [
            "turn",
            [
              "-",
              0,
              [
                "var",
                "Góc"
              ]
            ]
          ],
          [
            "move",
            15
          ]
        ]
      ],
      [
        "up"
      ]
    ],
    [
      1,
      [
        "receive",
        "Đi"
      ],
      [
        "go",
        -100,
        -55
      ],
      [
        "dir",
        90
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "repeat",
        6,
        [
          [
            "turn",
            [
              "-",
              0,
              [
                "var",
                "Góc"
              ]
            ]
          ],
          [
            "move",
            15
          ],
          [
            "add",
            "Bước",
            1
          ],
          [
            "wait",
            0.15
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Cua",
    "Góc",
    "Bước",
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
        8,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "turn",
        -90
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cua": 90,
    "Góc": 15,
    "Bước": 6,
    "lines": 6,
    "penLength": 90,
    "x": -50.53184415456137,
    "other": -50.53184415456137
  },
  "hint": "Mịn hơn:Thử 12 bước dài 7,5.",
  "positions": [
    [
      -100,
      -55
    ],
    [
      -100,
      -100
    ],
    [
      150,
      -110
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    24,
    80
  ],
  "layers": [
    1,
    4,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mốc vàng chọn góc cua 45 hoặc 90 độ. Bấm Xe: Bút vẽ đường từ x=-100,y=-55, đi 6 bước bằng nhau, mỗi bước quay góc Cua/6 rồi đi 15. Xe sau đó đi chính đường đã vẽ theo 6 bước ngắn có thời gian chờ. Không chạy chồng lượt.",
    "call": "Xe men theo đoạn cua tròn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Cua": 90,
          "Góc": 15,
          "Bước": 6,
          "lines": 6,
          "penLength": 90,
          "x": -50.53184415456137,
          "other": -50.53184415456137
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Cua": 45,
          "Góc": 7.5,
          "Bước": 6,
          "lines": 6,
          "penLength": 90,
          "x": -21.283963818454197
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cua": 45,
          "Góc": 7.5,
          "Bước": 0,
          "lines": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.3
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Cua": 90,
          "Góc": 15,
          "Bước": 6,
          "Bận": 0,
          "lines": 6,
          "penLength": 90
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
