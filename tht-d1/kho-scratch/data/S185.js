makeLesson("S185", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Cạnh",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn cạnh"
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
        -30,
        -45
      ],
      [
        "dir",
        90
      ],
      [
        "show"
      ],
      [
        "repeat",
        6,
        [
          [
            "move",
            22.5
          ],
          [
            "clone",
            "_myself_"
          ],
          [
            "move",
            22.5
          ],
          [
            "turn",
            -60
          ]
        ]
      ],
      [
        "hide"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Cạnh",
        [
          "+",
          [
            "/",
            [
              "mod",
              [
                "-",
                90,
                [
                  "heading"
                ]
              ],
              360
            ],
            60
          ],
          1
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
        -30,
        -45
      ],
      [
        "dir",
        90
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "repeat",
        6,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "i"
              ],
              [
                "var",
                "Cạnh"
              ]
            ],
            [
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
                "set",
                "Góc",
                [
                  "-",
                  90,
                  [
                    "×",
                    60,
                    [
                      "-",
                      [
                        "var",
                        "i"
                      ],
                      1
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "move",
            45
          ],
          [
            "turn",
            -60
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Cạnh"
          ],
          0
        ],
        [
          [
            "go",
            [
              "var",
              "X"
            ],
            [
              "var",
              "Y"
            ]
          ],
          [
            "dir",
            [
              "var",
              "Góc"
            ]
          ],
          [
            "move",
            45
          ],
          [
            "turn",
            180
          ],
          [
            "down"
          ],
          [
            "repeat",
            6,
            [
              [
                "move",
                45
              ],
              [
                "turn",
                -60
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "set",
            "Báo",
            [
              "join",
              "Chung cạnh ",
              [
                "var",
                "Cạnh"
              ]
            ]
          ],
          [
            "send",
            "Xong"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Xong"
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
    "Cạnh",
    "i",
    "X",
    "Y",
    "Góc",
    "Báo"
  ],
  "lists": {},
  "hiddenVars": [
    "i",
    "X",
    "Y",
    "Góc"
  ],
  "bugs": [
    {
      "path": [
        4,
        9,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "move",
        40
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cạnh": 1,
    "Báo": "Chung cạnh 1",
    "x": 15,
    "y": -45,
    "lines": 12,
    "penLength": 540,
    "minY": -122.94,
    "maxX": 37.5
  },
  "hint": "Cạnh mới:Đổi cạnh dài 45 thành 40.",
  "positions": [
    [
      -30,
      -45
    ],
    [
      155,
      -100
    ],
    [
      155,
      95
    ],
    [
      -30,
      -45
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    28,
    28,
    23
  ],
  "layers": [
    1,
    2,
    2,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cờ xanh vẽ lục giác đầu cạnh 45. Chạm trực tiếp một trong sáu Hoa ở giữa cạnh. Bút ghi điểm và hướng cạnh đó, quay lại cạnh, đảo hướng để vẽ lục giác phía ngoài. Ong cho vẽ lại cạnh đã chọn; Đồng hồ báo cạnh chung.",
    "call": "Hai ô chung đúng một cạnh",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1.5
          },
          {
            "point": [
              -7.5,
              -45
            ],
            "name": "Hoa"
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Cạnh": 1,
          "Báo": "Chung cạnh 1",
          "x": 15,
          "y": -45,
          "lines": 12,
          "penLength": 540,
          "minY": -122.94,
          "maxX": 37.5
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1.5
          },
          {
            "point": [
              26.25,
              -25.51
            ],
            "name": "Hoa"
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Cạnh": 2,
          "Báo": "Chung cạnh 2",
          "x": 37.5,
          "y": -6.03,
          "lines": 12,
          "penLength": 540,
          "minY": -83.97,
          "maxX": 105
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1.5
          },
          {
            "point": [
              26.25,
              13.46
            ],
            "name": "Hoa"
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Cạnh": 3,
          "Báo": "Chung cạnh 3",
          "x": 15,
          "y": 32.94,
          "lines": 12,
          "penLength": 540,
          "minY": -45,
          "maxY": 71.91
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 2
          }
        ],
        "expect": {
          "Cạnh": 0,
          "Báo": "Chọn cạnh",
          "lines": 6,
          "penLength": 270,
          "flowerCount": 6
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
