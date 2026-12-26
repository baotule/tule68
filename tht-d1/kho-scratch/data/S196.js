makeLesson("S196", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Rộng",
        20
      ],
      [
        "set",
        "Chéo",
        0
      ],
      [
        "set",
        "Cạnh",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn đường"
      ],
      [
        "clear"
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
            "Rộng",
            [
              "-",
              60,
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
      4,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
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
            "Chéo",
            [
              "-",
              1,
              [
                "var",
                "Chéo"
              ]
            ]
          ],
          [
            "nextCostume"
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
            "together",
            "Vẽ"
          ]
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
        "clear"
      ],
      [
        "up"
      ],
      [
        "set",
        "Cạnh",
        0
      ],
      [
        "set",
        "ChéoN",
        0
      ],
      [
        "replace",
        2,
        [
          "+",
          -65,
          [
            "×",
            160,
            [
              "var",
              "Chéo"
            ]
          ]
        ],
        "Y"
      ],
      [
        "replace",
        3,
        [
          "-",
          95,
          [
            "×",
            160,
            [
              "var",
              "Chéo"
            ]
          ]
        ],
        "Y"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "penColor",
        "#e7ad35"
      ],
      [
        "width",
        4
      ],
      [
        "go",
        [
          "item",
          1,
          "X"
        ],
        [
          "item",
          1,
          "Y"
        ]
      ],
      [
        "down"
      ],
      [
        "repeat",
        4,
        [
          [
            "set",
            "X1",
            [
              "item",
              [
                "var",
                "i"
              ],
              "X"
            ]
          ],
          [
            "set",
            "Y1",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Y"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "X2",
            [
              "item",
              [
                "var",
                "i"
              ],
              "X"
            ]
          ],
          [
            "set",
            "Y2",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Y"
            ]
          ],
          [
            "if",
            [
              "và",
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "X1"
                  ],
                  [
                    "var",
                    "X2"
                  ]
                ]
              ],
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Y1"
                  ],
                  [
                    "var",
                    "Y2"
                  ]
                ]
              ]
            ],
            [
              [
                "add",
                "ChéoN",
                1
              ]
            ]
          ],
          [
            "go",
            [
              "var",
              "X2"
            ],
            [
              "var",
              "Y2"
            ]
          ],
          [
            "add",
            "Cạnh",
            1
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "ChéoN"
          ],
          2
        ],
        [
          [
            "set",
            "Báo",
            "Tự cắt"
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Khép kín"
          ],
          [
            "penColor",
            "#315a79"
          ],
          [
            "set",
            "Bên",
            -1
          ],
          [
            "repeat",
            2,
            [
              [
                "set",
                "Dài",
                [
                  "+",
                  160,
                  [
                    "×",
                    [
                      "var",
                      "Bên"
                    ],
                    [
                      "var",
                      "Rộng"
                    ]
                  ]
                ]
              ],
              [
                "go",
                [
                  "/",
                  [
                    "-",
                    0,
                    [
                      "var",
                      "Dài"
                    ]
                  ],
                  2
                ],
                [
                  "-",
                  15,
                  [
                    "/",
                    [
                      "var",
                      "Dài"
                    ],
                    2
                  ]
                ]
              ],
              [
                "dir",
                90
              ],
              [
                "down"
              ],
              [
                "repeat",
                4,
                [
                  [
                    "move",
                    [
                      "var",
                      "Dài"
                    ]
                  ],
                  [
                    "turn",
                    -90
                  ]
                ]
              ],
              [
                "up"
              ],
              [
                "set",
                "Bên",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "go",
        [
          "item",
          1,
          "X"
        ],
        [
          "item",
          1,
          "Y"
        ]
      ],
      [
        "send",
        "Báo"
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      2,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ]
  ],
  "vars": [
    "Rộng",
    "Chéo",
    "Cạnh",
    "ChéoN",
    "Báo",
    "Bận",
    "i",
    "X1",
    "Y1",
    "X2",
    "Y2",
    "Dài",
    "Bên"
  ],
  "lists": {
    "X": [
      -80,
      80,
      80,
      -80,
      -80
    ],
    "Y": [
      -65,
      -65,
      95,
      95,
      -65
    ]
  },
  "hiddenVars": [
    "i",
    "X1",
    "Y1",
    "X2",
    "Y2",
    "Dài",
    "Bên",
    "ChéoN",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        15,
        3,
        3,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Dài",
        160
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Rộng": 20,
    "Chéo": 0,
    "Cạnh": 4,
    "ChéoN": 0,
    "Báo": "Khép kín",
    "Bận": 0,
    "x": -80,
    "y": -65,
    "lines": 12,
    "penLength": 1920,
    "minY": -75,
    "maxY": 105,
    "maxX": 90
  },
  "hint": "Đường rộng:Thử 30 bước và đo khoảng cách giữa hai mép.",
  "positions": [
    [
      -80,
      -65
    ],
    [
      -170,
      -130
    ],
    [
      165,
      -115
    ],
    [
      155,
      100
    ],
    [
      -155,
      -10
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    25,
    25,
    76,
    76
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn độ rộng 20 hoặc 40. Chọn Tim vuông/chéo, bấm Xe để vẽ tim qua bốn góc. Nếu hai cạnh là đường chéo thì tim tự cắt, không được tạo mép. Nếu tim hợp lệ, vẽ hai hình vuông kín đồng tâm: cạnh trong 160 trừ Rộng, cạnh ngoài 160 cộng Rộng. Vạch đích báo kết quả.",
    "call": "Đường đua khép với độ rộng đã chọn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Rộng": 20,
          "Chéo": 0,
          "Cạnh": 4,
          "ChéoN": 0,
          "Báo": "Khép kín",
          "Bận": 0,
          "x": -80,
          "y": -65,
          "lines": 12,
          "penLength": 1920,
          "minY": -75,
          "maxY": 105,
          "maxX": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Rộng": 40,
          "Chéo": 0,
          "Cạnh": 4,
          "Báo": "Khép kín",
          "lines": 12,
          "penLength": 1920,
          "minY": -85,
          "maxY": 115,
          "maxX": 100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Rộng": 20,
          "Chéo": 1,
          "Cạnh": 4,
          "ChéoN": 2,
          "Báo": "Tự cắt",
          "lines": 4,
          "penLength": 772.54833996
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Rộng": 20,
          "Chéo": 0,
          "Báo": "Khép kín",
          "lines": 12,
          "penLength": 1920
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
