makeLesson("S170", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Góc",
        30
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
        60,
        -115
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
                  ">",
                  [
                    "mx"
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
                    "Góc",
                    [
                      "/",
                      [
                        "pos"
                      ],
                      2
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
        "Mở"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mở"
      ],
      [
        "clear"
      ],
      [
        "dir",
        0
      ],
      [
        "repeat",
        4,
        [
          [
            "go",
            -70,
            -80
          ],
          [
            "down"
          ],
          [
            "move",
            85
          ],
          [
            "up"
          ],
          [
            "turn",
            [
              "/",
              [
                "var",
                "Góc"
              ],
              3
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Góc"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        4,
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "turn",
        [
          "var",
          "Góc"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Góc": 60,
    "thirdX": 120,
    "lines": 4,
    "dir": 80
  },
  "hint": "Sáu nan:Chia Góc thành 5 khoảng.",
  "positions": [
    [
      -70,
      -80
    ],
    [
      -160,
      70
    ],
    [
      45,
      -115
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    30,
    25
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Rèm (tay quạt) ngang bên phải; số Góc bằng nửa x của tay. Bấm Bạn nhỏ để vẽ 4 nan từ gốc (-70,-80), từ hướng 0 đến đúng góc tay chia đều 3 khoảng. Cờ xanh xóa.",
    "call": "Nan cuối chỉ đúng hướng tay",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                60,
                -115
              ],
              [
                90,
                -115
              ],
              [
                120,
                -115
              ]
            ]
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Góc": 60,
          "thirdX": 120,
          "lines": 4,
          "dir": 80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                60,
                -115
              ],
              [
                40,
                -115
              ],
              [
                30,
                -115
              ]
            ]
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Góc": 15,
          "lines": 4,
          "dir": 20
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
          "Góc": 30,
          "lines": 4,
          "dir": 40
        }
      }
    ]
  },
  "pen": true
});
