makeLesson("S296", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -100,
        0
      ],
      [
        "set",
        "Đàn",
        0
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Báo",
        "Chưa tới"
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -165,
        50
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        -155,
        -50
      ]
    ],
    [
      0,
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
            "until",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "if",
                [
                  "và",
                  [
                    "<",
                    [
                      "math",
                      "abs",
                      [
                        "mx"
                      ]
                    ],
                    201
                  ],
                  [
                    "<",
                    [
                      "math",
                      "abs",
                      [
                        "my"
                      ]
                    ],
                    121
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
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "Lượt",
            0
          ],
          [
            "repeat",
            4,
            [
              [
                "send",
                "Đo"
              ],
              [
                "send",
                "Theo"
              ],
              [
                "add",
                "Lượt",
                1
              ],
              [
                "wait",
                0.15
              ]
            ]
          ],
          [
            "send",
            "Đếm"
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đo"
      ],
      [
        "set",
        "A",
        [
          "distance",
          "Cá theo B"
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Đo"
      ],
      [
        "set",
        "B",
        [
          "distance",
          "Cá theo A"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Theo"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "A"
          ],
          30
        ],
        [
          [
            "toward",
            "Cá theo B"
          ],
          [
            "turn",
            180
          ],
          [
            "move",
            15
          ]
        ],
        [
          [
            "if",
            [
              ">",
              [
                "distance",
                "Cá"
              ],
              55
            ],
            [
              [
                "toward",
                "Cá"
              ],
              [
                "move",
                25
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Theo"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "B"
          ],
          30
        ],
        [
          [
            "toward",
            "Cá theo A"
          ],
          [
            "turn",
            180
          ],
          [
            "move",
            15
          ]
        ],
        [
          [
            "if",
            [
              ">",
              [
                "distance",
                "Cá"
              ],
              55
            ],
            [
              [
                "toward",
                "Cá"
              ],
              [
                "move",
                25
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đếm"
      ],
      [
        "set",
        "Đàn",
        0
      ],
      [
        "send",
        "Kết"
      ],
      [
        "say",
        [
          "join",
          [
            "var",
            "Báo"
          ],
          [
            "join",
            " / ",
            [
              "var",
              "Đàn"
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Kết"
      ],
      [
        "either",
        [
          "not",
          [
            ">",
            [
              "distance",
              "Phao"
            ],
            30
          ]
        ],
        [
          [
            "set",
            "Đàn",
            1
          ],
          [
            "if",
            [
              "not",
              [
                ">",
                [
                  "distance",
                  "Cá theo A"
                ],
                55
              ]
            ],
            [
              [
                "add",
                "Đàn",
                1
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                ">",
                [
                  "distance",
                  "Cá theo B"
                ],
                55
              ]
            ],
            [
              [
                "add",
                "Đàn",
                1
              ]
            ]
          ],
          [
            "set",
            "Báo",
            "Tới phao"
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Chưa tới"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Đàn",
    "Lượt",
    "Báo",
    "A",
    "B",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "A",
    "B",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        3,
        0,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "move",
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 4,
    "Đàn": 0,
    "Báo": "Chưa tới",
    "x": 0,
    "Bận": 0,
    "fourthX": -69.29755955665264
  },
  "hint": "Thử đàn lớn:Thêm cá C và kiểm khoảng cách tới hai bạn.",
  "positions": [
    [
      -100,
      0
    ],
    [
      -175,
      -115
    ],
    [
      185,
      0
    ],
    [
      -165,
      50
    ],
    [
      -155,
      -50
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    25,
    65,
    45,
    45
  ],
  "layers": [
    5,
    4,
    1,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Cá đầu đàn tới vị trí trong sân. Khi thả, hai cá theo thực hiện 4 nhịp. Nếu hai cá sát dưới 30 thì cùng quay ra xa nhau; nếu cách đầu đàn hơn 55 thì đuổi về 25 bước; vừa đủ thì giữ. Khi đầu đàn cách Phao không quá 30, Rùa đếm cả đầu đàn và cá theo cách đầu đàn không quá 55. Cờ xanh đặt lại.",
    "call": "Đếm số cá còn trong đàn khi tới phao",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                0
              ],
              [
                -40,
                0
              ],
              [
                0,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lượt": 4,
          "Đàn": 0,
          "Báo": "Chưa tới",
          "x": 0,
          "Bận": 0,
          "fourthX": -69.29755955665264
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                0
              ],
              [
                100,
                0
              ],
              [
                180,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lượt": 4,
          "Đàn": 1,
          "Báo": "Tới phao",
          "x": 180
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                0
              ],
              [
                -120,
                0
              ],
              [
                -145,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lượt": 4,
          "Đàn": 0,
          "Báo": "Chưa tới",
          "x": -145
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                0
              ],
              [
                -40,
                0
              ],
              [
                0,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          },
          {
            "drag": [
              [
                0,
                0
              ],
              [
                8,
                0
              ],
              [
                0,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lượt": 4,
          "Đàn": 0,
          "Báo": "Chưa tới",
          "x": 0,
          "awayMoves": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                0
              ],
              [
                -40,
                0
              ],
              [
                0,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          },
          {
            "drag": [
              [
                0,
                0
              ],
              [
                40,
                0
              ],
              [
                80,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          },
          {
            "drag": [
              [
                80,
                0
              ],
              [
                130,
                0
              ],
              [
                180,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          },
          {
            "drag": [
              [
                180,
                0
              ],
              [
                170,
                0
              ],
              [
                180,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lượt": 4,
          "Đàn": 2,
          "Báo": "Tới phao",
          "x": 180
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                0
              ],
              [
                100,
                0
              ],
              [
                155,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lượt": 4,
          "Đàn": 1,
          "Báo": "Tới phao",
          "x": 155
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                0
              ],
              [
                100,
                0
              ],
              [
                154,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lượt": 4,
          "Đàn": 0,
          "Báo": "Chưa tới",
          "x": 154
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -100,
                0
              ],
              [
                -40,
                0
              ],
              [
                0,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          },
          {
            "drag": [
              [
                0,
                0
              ],
              [
                40,
                0
              ],
              [
                80,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          },
          {
            "drag": [
              [
                80,
                0
              ],
              [
                130,
                0
              ],
              [
                180,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          },
          {
            "drag": [
              [
                180,
                0
              ],
              [
                170,
                0
              ],
              [
                180,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          },
          {
            "drag": [
              [
                180,
                0
              ],
              [
                170,
                0
              ],
              [
                180,
                0
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Lượt": 4,
          "Đàn": 3,
          "Báo": "Tới phao",
          "x": 180
        }
      }
    ]
  },
  "printCompact": true
});
