makeLesson("S187", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Gió",
        0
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
        20,
        -125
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
            "x",
            [
              "mx"
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "pos"
          ],
          20
        ],
        [
          [
            "x",
            20
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "pos"
          ],
          180
        ],
        [
          [
            "x",
            180
          ]
        ]
      ],
      [
        "set",
        "Gió",
        [
          "/",
          [
            "-",
            [
              "pos"
            ],
            20
          ],
          2
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -140,
        -100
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
        -140,
        70
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        4,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "go",
            [
              "+",
              -140,
              [
                "×",
                60,
                [
                  "var",
                  "i"
                ]
              ]
            ],
            [
              "+",
              70,
              [
                "×",
                [
                  "var",
                  "Gió"
                ],
                [
                  "math",
                  "sin",
                  [
                    "×",
                    90,
                    [
                      "var",
                      "i"
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "go",
        100,
        10
      ],
      [
        "repeat",
        4,
        [
          [
            "add",
            "i",
            -1
          ],
          [
            "go",
            [
              "+",
              -140,
              [
                "×",
                60,
                [
                  "var",
                  "i"
                ]
              ]
            ],
            [
              "+",
              10,
              [
                "×",
                [
                  "var",
                  "Gió"
                ],
                [
                  "math",
                  "sin",
                  [
                    "×",
                    90,
                    [
                      "var",
                      "i"
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "go",
        -140,
        70
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Gió",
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
        11,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "+",
          -140,
          [
            "×",
            60,
            [
              "var",
              "i"
            ]
          ]
        ],
        10
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gió": 40,
    "lines": 11,
    "maxY": 110,
    "minY": -100,
    "maxX": 100,
    "x": -140,
    "y": 70,
    "penLength": 866.8882040742383
  },
  "hint": "Mốc dày hơn:Thử 8 đoạn cách 30 và góc sin 45°.",
  "positions": [
    [
      -140,
      -100
    ],
    [
      -165,
      -130
    ],
    [
      -190,
      95
    ],
    [
      20,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    26,
    30,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Mốc vàng theo hàng dưới từ x=20 đến 180; Gió bằng (x-20)/2. Khi thả, Bút vẽ cột đứng y nguyên, hai mép cờ qua 5 mốc cách nhau 60; mỗi mốc uốn theo cùng giá trị sin. Hai mép cách nhau 60. Bấm Bạn nhỏ vẽ lại; cờ xanh đặt lại.",
    "call": "Cột đứng yên khi vải đổi dáng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "drag": [
              [
                20,
                -125
              ],
              [
                60,
                -125
              ],
              [
                100,
                -125
              ]
            ],
            "startActor": 3
          },
          {
            "delay": 1.2
          }
        ],
        "expect": {
          "Gió": 40,
          "lines": 11,
          "maxY": 110,
          "minY": -100,
          "maxX": 100,
          "x": -140,
          "y": 70,
          "penLength": 866.8882040742383
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "drag": [
              [
                20,
                -125
              ],
              [
                60,
                -125
              ]
            ],
            "startActor": 3
          },
          {
            "delay": 1.2
          }
        ],
        "expect": {
          "Gió": 20,
          "lines": 11,
          "maxY": 90,
          "minY": -100,
          "penLength": 795.9644256269407
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "actor": 1
          },
          {
            "delay": 1.2
          }
        ],
        "expect": {
          "Gió": 0,
          "lines": 11,
          "maxY": 70,
          "minY": -100,
          "penLength": 770
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "drag": [
              [
                20,
                -125
              ],
              [
                -20,
                -125
              ]
            ],
            "startActor": 3
          },
          {
            "delay": 1.2
          }
        ],
        "expect": {
          "Gió": 0,
          "lines": 11,
          "maxY": 70
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
