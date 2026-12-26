makeLesson("S036", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "X",
        -100
      ],
      [
        "set",
        "Y",
        40
      ],
      [
        "set",
        "Trục",
        1
      ],
      [
        "set",
        "Kéo",
        0
      ],
      [
        "go",
        -100,
        40
      ],
      [
        "send",
        "Vẽ"
      ],
      [
        "send",
        "Ảnh"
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
                  42
                ],
                [
                  [
                    "set",
                    "Kéo",
                    1
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Kéo"
                  ],
                  1
                ],
                [
                  [
                    "go",
                    [
                      "mx"
                    ],
                    [
                      "my"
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
                    "set",
                    "Y",
                    [
                      "height"
                    ]
                  ],
                  [
                    "send",
                    "Ảnh"
                  ]
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "set",
                "Kéo",
                0
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Trục",
        [
          "×",
          -1,
          [
            "var",
            "Trục"
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ],
      [
        "send",
        "Ảnh"
      ]
    ],
    [
      1,
      [
        "receive",
        "Ảnh"
      ],
      [
        "go",
        [
          "×",
          [
            "var",
            "Trục"
          ],
          [
            "var",
            "Y"
          ]
        ],
        [
          "×",
          [
            "var",
            "Trục"
          ],
          [
            "var",
            "X"
          ]
        ]
      ]
    ],
    [
      2,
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
        -165,
        [
          "×",
          -165,
          [
            "var",
            "Trục"
          ]
        ]
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "go",
        165,
        [
          "×",
          165,
          [
            "var",
            "Trục"
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "go",
        -185,
        -115
      ]
    ]
  ],
  "vars": [
    "X",
    "Y",
    "Trục",
    "Kéo"
  ],
  "lists": {},
  "hiddenVars": [
    "Kéo"
  ],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "×",
          [
            "var",
            "Trục"
          ],
          [
            "var",
            "X"
          ]
        ],
        [
          "×",
          [
            "var",
            "Trục"
          ],
          [
            "var",
            "Y"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "X": -50,
    "Y": 80,
    "Trục": 1,
    "x": -50,
    "y": 80,
    "other": 80,
    "otherY": -50,
    "lines": 1
  },
  "hint": "Thử điểm đặc biệt: Kéo chim lên đúng đường chéo; hai bạn trùng nhau.",
  "positions": [
    [
      -100,
      40
    ],
    [
      40,
      -100
    ],
    [
      -185,
      -115
    ],
    [
      180,
      -120
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    28,
    80
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Chim sẻ đến điểm bất kỳ (tránh tâm). Bướm là ảnh qua đường y=x: đổi x và y. Bấm Mốc vàng để xoay trục sang y=-x: ảnh (-y,-x). Bút vẽ đường chéo thật. Thả chuột, bấm mốc lại và kiểm hai tọa độ.",
    "call": "Hai cánh đối nhau qua đường nghiêng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                40
              ],
              [
                -70,
                50
              ],
              [
                -50,
                80
              ]
            ]
          }
        ],
        "expect": {
          "X": -50,
          "Y": 80,
          "Trục": 1,
          "x": -50,
          "y": 80,
          "other": 80,
          "otherY": -50,
          "lines": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          }
        ],
        "expect": {
          "Trục": -1,
          "other": -40,
          "otherY": 100,
          "lines": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                40
              ],
              [
                -70,
                10
              ],
              [
                -50,
                -20
              ]
            ]
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "X": -50,
          "Y": -20,
          "Trục": -1,
          "other": 20,
          "otherY": 50,
          "lines": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Trục": 1,
          "other": 40,
          "otherY": -100
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
