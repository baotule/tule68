makeLesson("S333", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Đoạn",
        1
      ],
      [
        "set",
        "Hẹp nhất",
        150
      ],
      [
        "set",
        "Qua",
        0
      ],
      [
        "send",
        "Luồng"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Đoạn",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Đoạn"
            ],
            3
          ]
        ]
      ],
      [
        "send",
        "Luồng"
      ]
    ],
    [
      2,
      [
        "receive",
        "Luồng"
      ],
      [
        "set",
        "Rộng",
        [
          "item",
          [
            "var",
            "Đoạn"
          ],
          "Mẫu"
        ]
      ],
      [
        "go",
        0,
        [
          "/",
          [
            "var",
            "Rộng"
          ],
          2
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Luồng"
      ],
      [
        "go",
        0,
        [
          "/",
          [
            "-",
            0,
            [
              "item",
              [
                "var",
                "Đoạn"
              ],
              "Mẫu"
            ]
          ],
          2
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Vướng",
        0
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
            "go",
            [
              "mx"
            ],
            [
              "my"
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "math",
                "abs",
                [
                  "height"
                ]
              ],
              [
                "-",
                [
                  "/",
                  [
                    "var",
                    "Rộng"
                  ],
                  2
                ],
                12
              ]
            ],
            [
              [
                "set",
                "Vướng",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Vướng"
            ],
            0
          ],
          [
            ">",
            [
              "pos"
            ],
            30
          ]
        ],
        [
          [
            "add",
            "Qua",
            1
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Rộng"
              ],
              [
                "var",
                "Hẹp nhất"
              ]
            ],
            [
              [
                "set",
                "Hẹp nhất",
                [
                  "var",
                  "Rộng"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "go",
        -175,
        0
      ]
    ]
  ],
  "vars": [
    "Rộng",
    "Hẹp nhất",
    "Qua",
    "Đoạn",
    "Vướng"
  ],
  "lists": {
    "Mẫu": [
      150,
      100,
      60
    ]
  },
  "hiddenVars": [
    "Đoạn",
    "Vướng"
  ],
  "bugs": [
    {
      "path": [
        4,
        4,
        2,
        1,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Hẹp nhất",
        150
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Rộng": 60,
    "Qua": 1,
    "Hẹp nhất": 60,
    "Vướng": 0,
    "x": -175,
    "thirdY": 30
  },
  "hint": "Luồng mới:Thử thêm độ rộng 80.",
  "positions": [
    [
      -175,
      0
    ],
    [
      170,
      -115
    ],
    [
      0,
      75
    ],
    [
      0,
      -75
    ]
  ],
  "upright": true,
  "sizes": [
    9,
    25,
    20,
    20
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cá đổi bề rộng giữa hai phao 150,100,60. Kéo Thuyền qua luồng. Khi kéo, tâm thuyền phải cách hai bờ ít nhất 12. Qua bên phải không vướng thì tính lượt và ghi đoạn hẹp nhất đã qua; sau lượt về đầu.",
    "call": "Báo đoạn hẹp nhất từng qua",
    "alt": 4,
    "gestures": [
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
            "drag": [
              [
                -175,
                0
              ],
              [
                -80,
                8
              ],
              [
                0,
                10
              ],
              [
                110,
                10
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Rộng": 60,
          "Qua": 1,
          "Hẹp nhất": 60,
          "Vướng": 0,
          "x": -175,
          "thirdY": 30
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
            "drag": [
              [
                -175,
                0
              ],
              [
                -80,
                20
              ],
              [
                0,
                25
              ],
              [
                110,
                10
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Rộng": 60,
          "Qua": 0,
          "Vướng": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -175,
                0
              ],
              [
                -80,
                25
              ],
              [
                0,
                35
              ],
              [
                110,
                30
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Rộng": 150,
          "Qua": 1,
          "Hẹp nhất": 150
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "drag": [
              [
                -175,
                0
              ],
              [
                -80,
                0
              ],
              [
                0,
                0
              ],
              [
                110,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "actor": 1
          },
          {
            "drag": [
              [
                -175,
                0
              ],
              [
                -80,
                0
              ],
              [
                0,
                0
              ],
              [
                110,
                0
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Qua": 2,
          "Hẹp nhất": 60
        }
      }
    ]
  },
  "printCompact": true
});
