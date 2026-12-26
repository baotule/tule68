makeLesson("S188", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        100,
        -70
      ],
      [
        "set",
        "Ô",
        40
      ],
      [
        "send",
        "Tính"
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
              "và",
              [
                "<",
                [
                  "math",
                  "abs",
                  [
                    "-",
                    [
                      "mx"
                    ],
                    90
                  ]
                ],
                91
              ],
              [
                "<",
                [
                  "math",
                  "abs",
                  [
                    "+",
                    [
                      "my"
                    ],
                    60
                  ]
                ],
                61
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
        "send",
        "Tính"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Ô",
        [
          "-",
          90,
          [
            "var",
            "Ô"
          ]
        ]
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      0,
      [
        "receive",
        "Tính"
      ],
      [
        "set",
        "Rộng",
        [
          "+",
          120,
          [
            "ofX",
            "x position",
            "Mốc vàng"
          ]
        ]
      ],
      [
        "set",
        "Cao",
        [
          "-",
          80,
          [
            "ofX",
            "y position",
            "Mốc vàng"
          ]
        ]
      ],
      [
        "set",
        "Cột",
        [
          "math",
          "floor",
          [
            "/",
            [
              "var",
              "Rộng"
            ],
            [
              "var",
              "Ô"
            ]
          ]
        ]
      ],
      [
        "set",
        "Hàng",
        [
          "math",
          "floor",
          [
            "/",
            [
              "var",
              "Cao"
            ],
            [
              "var",
              "Ô"
            ]
          ]
        ]
      ],
      [
        "set",
        "Số ô",
        [
          "×",
          [
            "var",
            "Cột"
          ],
          [
            "var",
            "Hàng"
          ]
        ]
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "penColor",
        "#d8f1f9"
      ],
      [
        "width",
        2
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        [
          "+",
          [
            "var",
            "Cột"
          ],
          1
        ],
        [
          [
            "go",
            [
              "+",
              -120,
              [
                "×",
                [
                  "var",
                  "i"
                ],
                [
                  "var",
                  "Ô"
                ]
              ]
            ],
            80
          ],
          [
            "down"
          ],
          [
            "go",
            [
              "pos"
            ],
            [
              "-",
              80,
              [
                "×",
                [
                  "var",
                  "Hàng"
                ],
                [
                  "var",
                  "Ô"
                ]
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        [
          "+",
          [
            "var",
            "Hàng"
          ],
          1
        ],
        [
          [
            "go",
            -120,
            [
              "-",
              80,
              [
                "×",
                [
                  "var",
                  "i"
                ],
                [
                  "var",
                  "Ô"
                ]
              ]
            ]
          ],
          [
            "down"
          ],
          [
            "go",
            [
              "+",
              -120,
              [
                "×",
                [
                  "var",
                  "Cột"
                ],
                [
                  "var",
                  "Ô"
                ]
              ]
            ],
            [
              "height"
            ]
          ],
          [
            "up"
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "send",
        "Báo"
      ]
    ],
    [
      1,
      [
        "receive",
        "Báo"
      ],
      [
        "tell",
        [
          "join",
          "Ô: ",
          [
            "var",
            "Số ô"
          ]
        ],
        0.9
      ]
    ]
  ],
  "vars": [
    "Rộng",
    "Cao",
    "Ô",
    "Cột",
    "Hàng",
    "Số ô",
    "i"
  ],
  "lists": {},
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        3,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Cột",
        [
          "round",
          [
            "/",
            [
              "var",
              "Rộng"
            ],
            [
              "var",
              "Ô"
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Rộng": 270,
    "Cao": 180,
    "Ô": 40,
    "Cột": 6,
    "Hàng": 4,
    "Số ô": 24,
    "lines": 12,
    "penLength": 2320,
    "say": "Ô: 24"
  },
  "hint": "Lề nhỏ:Thêm phần dư chiều rộng và chiều cao.",
  "positions": [
    [
      -120,
      80
    ],
    [
      -180,
      -120
    ],
    [
      -75,
      -140
    ],
    [
      100,
      -70
    ]
  ],
  "upright": true,
  "sizes": [
    9,
    25,
    85,
    90
  ],
  "layers": [
    1,
    4,
    3,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Góc trái trên cố định (-120,80). Kéo Mốc vàng ở góc phải dưới, trong x=0..180, y=-120..0. Bấm Thẻ ô đổi cạnh ô 40 hoặc 50. Bút vẽ lưới chỉ những ô đầy đủ, tính cột/hàng bằng phần nguyên của Rộng/Ô và Cao/Ô. Rô-bốt báo số ô.",
    "call": "Hiện số ô trọn vẹn trong khung",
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
                100,
                -70
              ],
              [
                130,
                -90
              ],
              [
                150,
                -100
              ]
            ],
            "startActor": 3
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Rộng": 270,
          "Cao": 180,
          "Ô": 40,
          "Cột": 6,
          "Hàng": 4,
          "Số ô": 24,
          "lines": 12,
          "penLength": 2320,
          "say": "Ô: 24"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Rộng": 220,
          "Cao": 150,
          "Ô": 50,
          "Cột": 4,
          "Hàng": 3,
          "Số ô": 12,
          "lines": 9,
          "penLength": 1550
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
                100,
                -70
              ],
              [
                50,
                -20
              ],
              [
                0,
                0
              ]
            ],
            "startActor": 3
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Rộng": 120,
          "Cao": 80,
          "Cột": 3,
          "Hàng": 2,
          "Số ô": 6,
          "lines": 7,
          "penLength": 680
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
                100,
                -70
              ],
              [
                130,
                -90
              ],
              [
                150,
                -100
              ]
            ],
            "startActor": 3
          },
          {
            "delay": 1
          },
          {
            "drag": [
              [
                150,
                -100
              ],
              [
                130,
                -80
              ],
              [
                100,
                -70
              ]
            ],
            "startActor": 3
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Rộng": 220,
          "Cao": 150,
          "Ô": 40,
          "Cột": 5,
          "Hàng": 3,
          "Số ô": 15,
          "lines": 10,
          "penLength": 1520
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
