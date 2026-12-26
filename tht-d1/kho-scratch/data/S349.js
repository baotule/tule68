makeLesson("S349", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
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
            "send",
            "Mới"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Mới"
      ],
      [
        "go",
        -80,
        -100
      ],
      [
        "effect",
        "color",
        0
      ],
      [
        "set",
        "Góc",
        0
      ],
      [
        "set",
        "Vùng",
        0
      ],
      [
        "set",
        "Gió",
        20
      ],
      [
        "set",
        "Đích",
        "Chờ"
      ],
      [
        "set",
        "Sai lệch",
        0
      ],
      [
        "set",
        "Xoáy",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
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
            "Góc",
            -30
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
            "Góc",
            0
          ]
        ]
      ]
    ],
    [
      4,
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
            "Góc",
            30
          ]
        ]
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
          "và",
          [
            "=",
            [
              "var",
              "Bận"
            ],
            0
          ],
          [
            "và",
            [
              "<",
              [
                "var",
                "Vùng"
              ],
              3
            ],
            [
              "=",
              [
                "var",
                "Xoáy"
              ],
              0
            ]
          ]
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "add",
            "Vùng",
            1
          ],
          [
            "set",
            "Gió",
            [
              "item",
              [
                "var",
                "Vùng"
              ],
              "Gió"
            ]
          ],
          [
            "set",
            "NX",
            [
              "+",
              [
                "pos"
              ],
              [
                "+",
                [
                  "var",
                  "Gió"
                ],
                [
                  "var",
                  "Góc"
                ]
              ]
            ]
          ],
          [
            "set",
            "NY",
            [
              "+",
              -100,
              [
                "×",
                [
                  "var",
                  "Vùng"
                ],
                65
              ]
            ]
          ],
          [
            "glide",
            0.4,
            [
              "var",
              "NX"
            ],
            [
              "var",
              "NY"
            ]
          ],
          [
            "push",
            [
              "var",
              "NX"
            ],
            "Dãy"
          ],
          [
            "either",
            [
              "và",
              [
                "=",
                [
                  "var",
                  "Vùng"
                ],
                2
              ],
              [
                "và",
                [
                  ">",
                  [
                    "var",
                    "NX"
                  ],
                  -66
                ],
                [
                  "<",
                  [
                    "var",
                    "NX"
                  ],
                  -34
                ]
              ]
            ],
            [
              [
                "set",
                "Xoáy",
                1
              ],
              [
                "set",
                "Đích",
                "Xoáy"
              ],
              [
                "effect",
                "color",
                65
              ],
              [
                "say",
                "Gặp xoáy!"
              ]
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Vùng"
                  ],
                  3
                ],
                [
                  [
                    "set",
                    "Sai lệch",
                    [
                      "math",
                      "abs",
                      [
                        "var",
                        "NX"
                      ]
                    ]
                  ],
                  [
                    "either",
                    [
                      "<",
                      [
                        "var",
                        "Sai lệch"
                      ],
                      21
                    ],
                    [
                      [
                        "set",
                        "Đích",
                        "Gần bến"
                      ],
                      [
                        "send",
                        "Cờ"
                      ]
                    ],
                    [
                      [
                        "set",
                        "Đích",
                        "Xa bến"
                      ]
                    ]
                  ],
                  [
                    "say",
                    [
                      "join",
                      "Lệch ",
                      [
                        "var",
                        "Sai lệch"
                      ]
                    ]
                  ]
                ]
              ]
            ]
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
      6,
      [
        "receive",
        "Cờ"
      ],
      [
        "effect",
        "brightness",
        35
      ]
    ],
    [
      6,
      [
        "receive",
        "Mới"
      ],
      [
        "effect",
        "brightness",
        0
      ]
    ]
  ],
  "vars": [
    "Góc",
    "Vùng",
    "Gió",
    "Đích",
    "Sai lệch",
    "Bận",
    "Xoáy",
    "NX",
    "NY"
  ],
  "lists": {
    "Dãy": [],
    "Gió": [
      20,
      -40,
      30
    ]
  },
  "hiddenVars": [
    "Bận",
    "NX",
    "NY"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "NX",
        [
          "+",
          [
            "pos"
          ],
          [
            "var",
            "Góc"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Vùng": 3,
    "Đích": "Gần bến",
    "Sai lệch": 10,
    "Xoáy": 0,
    "list": "-30,-70,-10",
    "x": -10,
    "y": 95,
    "Bận": 0
  },
  "hint": "Gió mạnh:Thử gió vùng 3 đổi thành −20.",
  "positions": [
    [
      -80,
      -100
    ],
    [
      202,
      -65
    ],
    [
      -150,
      -155
    ],
    [
      0,
      -155
    ],
    [
      150,
      -155
    ],
    [
      -50,
      30
    ],
    [
      0,
      135
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    21,
    88,
    88,
    88,
    44,
    100
  ],
  "layers": [
    5,
    3,
    2,
    2,
    2,
    1,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm trái/thẳng/phải chọn hiệu ứng lái −30/0/+30 theo x. Bấm thuyền đi đúng một vùng, cộng gió 20/−40/30; vùng 2 nếu x từ −65 đến −35 gặp xoáy. Ba chặng x/y thật; cập bến x=0, ghi độ lệch. Cá đặt lại.",
    "call": "Cắm cờ nơi thuyền cập gần bến nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Vùng": 3,
          "Đích": "Gần bến",
          "Sai lệch": 10,
          "Xoáy": 0,
          "list": "-30,-70,-10",
          "x": -10,
          "y": 95,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Vùng": 3,
          "Đích": "Xa bến",
          "Sai lệch": 70,
          "list": "-60,-100,-70",
          "x": -70,
          "y": 95
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Vùng": 2,
          "Đích": "Xoáy",
          "Xoáy": 1,
          "list": "-30,-40",
          "x": -40,
          "y": 30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Vùng": 0,
          "Đích": "Chờ",
          "list": "",
          "x": -80,
          "y": -100
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      105,
      112
    ]
  },
  "varPositions": {
    "Góc": [
      337,
      6
    ],
    "Vùng": [
      337,
      34
    ],
    "Gió": [
      337,
      62
    ],
    "Đích": [
      320,
      90
    ],
    "Sai lệch": [
      320,
      118
    ],
    "Xoáy": [
      337,
      146
    ]
  },
  "printCompact": true
});
