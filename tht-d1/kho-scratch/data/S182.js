makeLesson("S182", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Cỡ",
        60
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Cỡ",
        [
          "+",
          60,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Cỡ"
              ],
              30
            ],
            90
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
        "send",
        "Nhà"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ],
      [
        "up"
      ]
    ],
    [
      0,
      [
        "receive",
        "Nhà"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        [
          "×",
          -0.5,
          [
            "var",
            "Cỡ"
          ]
        ],
        -60
      ],
      [
        "width",
        4
      ],
      [
        "penColor",
        "#926f49"
      ],
      [
        "down"
      ],
      [
        "dir",
        0
      ],
      [
        "call",
        "Tường"
      ],
      [
        "up"
      ],
      [
        "go",
        [
          "×",
          -0.5,
          [
            "var",
            "Cỡ"
          ]
        ],
        [
          "+",
          -60,
          [
            "var",
            "Cỡ"
          ]
        ]
      ],
      [
        "penColor",
        "#bc6953"
      ],
      [
        "down"
      ],
      [
        "go",
        0,
        [
          "+",
          -60,
          [
            "×",
            1.5,
            [
              "var",
              "Cỡ"
            ]
          ]
        ]
      ],
      [
        "go",
        [
          "×",
          0.5,
          [
            "var",
            "Cỡ"
          ]
        ],
        [
          "+",
          -60,
          [
            "var",
            "Cỡ"
          ]
        ]
      ],
      [
        "up"
      ]
    ],
    [
      0,
      [
        "define",
        "Tường"
      ],
      [
        "repeat",
        4,
        [
          [
            "move",
            [
              "var",
              "Cỡ"
            ]
          ],
          [
            "turn",
            90
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Cỡ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        15
      ],
      "kind": "variable",
      "wrong": [
        "go",
        60,
        [
          "+",
          -60,
          [
            "var",
            "Cỡ"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cỡ": 60,
    "lines": 6,
    "penLength": 324.8528137424,
    "x": 30,
    "y": 0
  },
  "hint": "Nhà rộng:Thử khối Tường nhận chiều rộng và cao riêng.",
  "positions": [
    [
      -60,
      -60
    ],
    [
      178,
      -125
    ],
    [
      150,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    11,
    27,
    60
  ],
  "layers": [
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ chọn cỡ 60/90/120. Bấm Trường học để Bút gọi khối riêng Tường, vẽ hình vuông cạnh Cỡ từ (-Cỡ/2,-60). Chân mái là hai góc trên tường; đỉnh mái cao hơn Cỡ/2. Thay cỡ nhà vẫn liền mái.",
    "call": "Nhà liền mái dù đổi cỡ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cỡ": 60,
          "lines": 6,
          "penLength": 324.8528137424,
          "x": 30,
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
          }
        ],
        "expect": {
          "Cỡ": 90,
          "lines": 6,
          "penLength": 487.2792206136,
          "x": 45,
          "y": 30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cỡ": 120,
          "lines": 6,
          "penLength": 649.7056274848,
          "x": 60,
          "y": 60
        }
      }
    ]
  },
  "pen": true
});
