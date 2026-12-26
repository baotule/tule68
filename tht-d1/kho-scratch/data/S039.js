makeLesson("S039", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Trên",
        70
      ],
      [
        "set",
        "Dưới",
        -70
      ],
      [
        "set",
        "Bờ",
        "Trong"
      ],
      [
        "go",
        0,
        70
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        0,
        -70
      ]
    ],
    [
      2,
      [
        "click"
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
              ">",
              [
                "my"
              ],
              [
                "+",
                [
                  "var",
                  "Dưới"
                ],
                20
              ]
            ],
            [
              [
                "set",
                "Trên",
                [
                  "my"
                ]
              ],
              [
                "go",
                0,
                [
                  "var",
                  "Trên"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      3,
      [
        "click"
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
              "<",
              [
                "my"
              ],
              [
                "-",
                [
                  "var",
                  "Trên"
                ],
                20
              ]
            ],
            [
              [
                "set",
                "Dưới",
                [
                  "my"
                ]
              ],
              [
                "go",
                0,
                [
                  "var",
                  "Dưới"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -145,
        0
      ]
    ],
    [
      0,
      [
        "click"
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
            "x",
            [
              "mx"
            ]
          ],
          [
            "either",
            [
              ">",
              [
                "my"
              ],
              [
                "var",
                "Trên"
              ]
            ],
            [
              [
                "sety",
                [
                  "var",
                  "Trên"
                ]
              ],
              [
                "set",
                "Bờ",
                "Trên"
              ]
            ],
            [
              [
                "either",
                [
                  "<",
                  [
                    "my"
                  ],
                  [
                    "var",
                    "Dưới"
                  ]
                ],
                [
                  [
                    "sety",
                    [
                      "var",
                      "Dưới"
                    ]
                  ],
                  [
                    "set",
                    "Bờ",
                    "Dưới"
                  ]
                ],
                [
                  [
                    "sety",
                    [
                      "my"
                    ]
                  ],
                  [
                    "set",
                    "Bờ",
                    "Trong"
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Bờ"
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "if",
        [
          ">",
          [
            "height"
          ],
          [
            "var",
            "Trên"
          ]
        ],
        [
          [
            "sety",
            [
              "var",
              "Trên"
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "height"
          ],
          [
            "var",
            "Dưới"
          ]
        ],
        [
          [
            "sety",
            [
              "var",
              "Dưới"
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Vẽ"
      ],
      [
        "clear"
      ],
      [
        "penColor",
        "#164e7b"
      ],
      [
        "width",
        3
      ],
      [
        "go",
        -210,
        [
          "var",
          "Trên"
        ]
      ],
      [
        "down"
      ],
      [
        "go",
        210,
        [
          "var",
          "Trên"
        ]
      ],
      [
        "up"
      ],
      [
        "go",
        -210,
        [
          "var",
          "Dưới"
        ]
      ],
      [
        "down"
      ],
      [
        "go",
        210,
        [
          "var",
          "Dưới"
        ]
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Trên",
    "Dưới",
    "Bờ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        1,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "sety",
        [
          "my"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trên": 70,
    "Dưới": -70,
    "Bờ": "Trên",
    "x": -60,
    "y": 70,
    "penLength": 840
  },
  "hint": "An toàn hơn:Cộng 10 vào bờ dưới, trừ 10 khỏi bờ trên.",
  "positions": [
    [
      -145,
      0
    ],
    [
      160,
      -115
    ],
    [
      0,
      70
    ],
    [
      0,
      -70
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    21,
    58,
    58
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo hai phao lên/xuống để nối thành dải nước, giữ phao trên cao hơn phao dưới. Kéo thuyền về vị trí muốn đến: thuyền đi theo chuột nhưng bị chặn ở hai bờ, báo Trên/Dưới nếu bỏ ra ngoài. Bấm cờ xanh thử lại.",
    "call": "Cảnh báo bên bờ đã vượt",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                0
              ],
              [
                -100,
                55
              ],
              [
                -60,
                115
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Trên": 70,
          "Dưới": -70,
          "Bờ": "Trên",
          "x": -60,
          "y": 70,
          "penLength": 840
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                0
              ],
              [
                -100,
                -50
              ],
              [
                -60,
                -120
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Bờ": "Dưới",
          "x": -60,
          "y": -70,
          "penLength": 840
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                70
              ],
              [
                0,
                85
              ],
              [
                0,
                100
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                -145,
                0
              ],
              [
                -100,
                60
              ],
              [
                -60,
                85
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Trên": 100,
          "Bờ": "Trong",
          "y": 85,
          "thirdY": 100,
          "penLength": 840
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -70
              ],
              [
                0,
                -30
              ],
              [
                0,
                -20
              ]
            ],
            "startActor": 3
          },
          {
            "drag": [
              [
                -145,
                0
              ],
              [
                -100,
                -40
              ],
              [
                -60,
                -80
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Dưới": -20,
          "Bờ": "Dưới",
          "y": -20,
          "penLength": 840
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                0
              ],
              [
                -100,
                -30
              ],
              [
                -60,
                -50
              ]
            ],
            "startActor": 0
          },
          {
            "drag": [
              [
                0,
                -70
              ],
              [
                0,
                -40
              ],
              [
                0,
                -20
              ]
            ],
            "startActor": 3
          }
        ],
        "expect": {
          "Dưới": -20,
          "x": -60,
          "y": -20,
          "penLength": 840
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
