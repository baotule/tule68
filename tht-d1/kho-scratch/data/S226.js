makeLesson("S226", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Phần",
        2
      ],
      [
        "set",
        "Trái",
        -120
      ],
      [
        "set",
        "Phải",
        120
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Phần",
        [
          "-",
          6,
          [
            "var",
            "Phần"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "x",
        -120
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
                    "distance",
                    "_mouse_"
                  ],
                  70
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
                    "Trái",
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
      4,
      [
        "flag"
      ],
      [
        "x",
        120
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
                    "distance",
                    "_mouse_"
                  ],
                  70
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
                    "Phải",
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
      2,
      [
        "click"
      ],
      [
        "clear"
      ],
      [
        "set",
        "Bước",
        [
          "/",
          [
            "-",
            [
              "var",
              "Phải"
            ],
            [
              "var",
              "Trái"
            ]
          ],
          [
            "var",
            "Phần"
          ]
        ]
      ],
      [
        "go",
        [
          "var",
          "Trái"
        ],
        -65
      ],
      [
        "repeat",
        [
          "+",
          [
            "var",
            "Phần"
          ],
          1
        ],
        [
          [
            "down"
          ],
          [
            "dy",
            35
          ],
          [
            "up"
          ],
          [
            "dy",
            -35
          ],
          [
            "dx",
            [
              "var",
              "Bước"
            ]
          ]
        ]
      ],
      [
        "go",
        -150,
        -25
      ]
    ]
  ],
  "vars": [
    "Phần",
    "Trái",
    "Phải",
    "Bước",
    "i"
  ],
  "lists": {},
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        4,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bước",
        [
          "/",
          [
            "-",
            [
              "var",
              "Phải"
            ],
            [
              "var",
              "Trái"
            ]
          ],
          [
            "+",
            [
              "var",
              "Phần"
            ],
            1
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trái": -90,
    "Phải": 120,
    "Bước": 105,
    "thirdX": -150,
    "lines": 3,
    "penLength": 105
  },
  "hint": "Chia 3 phần:Đổi quy tắc nút chọn.",
  "positions": [
    [
      20,
      85
    ],
    [
      150,
      85
    ],
    [
      -150,
      -25
    ],
    [
      -120,
      -105
    ],
    [
      120,
      -105
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    30,
    18,
    65,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo mốc trái và mốc phải theo hàng dưới (kéo từng mốc, giữ mốc trái trước mốc phải). Bấm Thẻ số đổi 2 hoặc 4 phần. Bấm Bút vẽ: Bút tính khoảng cách mỗi phần rồi kẻ vạch ở cả hai đầu và các điểm chia đều.",
    "call": "Cắm các thẻ cách đều hai đầu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -105
              ],
              [
                -100,
                -105
              ],
              [
                -90,
                -105
              ]
            ]
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Trái": -90,
          "Phải": 120,
          "Bước": 105,
          "thirdX": -150,
          "lines": 3,
          "penLength": 105
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                120,
                -105
              ],
              [
                90,
                -105
              ],
              [
                60,
                -105
              ]
            ]
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Trái": -120,
          "Phải": 60,
          "Bước": 45,
          "thirdX": -150,
          "lines": 5
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -105
              ],
              [
                -90,
                -105
              ],
              [
                -60,
                -105
              ]
            ]
          },
          {
            "drag": [
              [
                120,
                -105
              ],
              [
                135,
                -105
              ],
              [
                150,
                -105
              ]
            ]
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Phần": 2,
          "Trái": -60,
          "Phải": 150,
          "Bước": 105,
          "lines": 3,
          "thirdX": -150
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
