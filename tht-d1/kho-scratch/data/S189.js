makeLesson("S189", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        150,
        0
      ],
      [
        "set",
        "Nước",
        0
      ],
      [
        "send",
        "Vẽ"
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
              "<",
              [
                "math",
                "abs",
                [
                  "my"
                ]
              ],
              41
            ],
            [
              [
                "go",
                150,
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
        "Nước",
        [
          "height"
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
        -200,
        [
          "var",
          "Nước"
        ]
      ],
      [
        "width",
        3
      ],
      [
        "penColor",
        "#417f9d"
      ],
      [
        "down"
      ],
      [
        "go",
        200,
        [
          "var",
          "Nước"
        ]
      ],
      [
        "up"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        3,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Dài",
            [
              "-",
              150,
              [
                "×",
                30,
                [
                  "var",
                  "i"
                ]
              ]
            ]
          ],
          [
            "set",
            "Cao",
            [
              "×",
              20,
              [
                "var",
                "i"
              ]
            ]
          ],
          [
            "go",
            [
              "-",
              0,
              [
                "/",
                [
                  "var",
                  "Dài"
                ],
                2
              ]
            ],
            [
              "+",
              [
                "var",
                "Nước"
              ],
              [
                "var",
                "Cao"
              ]
            ]
          ],
          [
            "penColor",
            "#22694c"
          ],
          [
            "down"
          ],
          [
            "go",
            [
              "/",
              [
                "var",
                "Dài"
              ],
              2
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
            "Dài",
            -30
          ],
          [
            "go",
            [
              "-",
              0,
              [
                "/",
                [
                  "var",
                  "Dài"
                ],
                2
              ]
            ],
            [
              "-",
              [
                "var",
                "Nước"
              ],
              [
                "var",
                "Cao"
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "i"
              ],
              1
            ],
            [
              [
                "penColor",
                "#508c9e"
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "i"
                  ],
                  2
                ],
                [
                  [
                    "penColor",
                    "#79adb8"
                  ]
                ],
                [
                  [
                    "penColor",
                    "#a4cbd2"
                  ]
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
              "/",
              [
                "var",
                "Dài"
              ],
              2
            ],
            [
              "height"
            ]
          ],
          [
            "up"
          ]
        ]
      ],
      [
        "set",
        "Báo",
        [
          "join",
          "Mặt nước ",
          [
            "var",
            "Nước"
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
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ]
  ],
  "vars": [
    "Nước",
    "i",
    "Dài",
    "Cao",
    "Báo"
  ],
  "lists": {},
  "hiddenVars": [
    "i",
    "Dài",
    "Cao"
  ],
  "bugs": [
    {
      "path": [
        3,
        11,
        2,
        9
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "-",
          0,
          [
            "/",
            [
              "var",
              "Dài"
            ],
            2
          ]
        ],
        [
          "+",
          [
            "var",
            "Nước"
          ],
          [
            "var",
            "Cao"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nước": 30,
    "lines": 7,
    "penLength": 850,
    "maxY": 90,
    "minY": -30,
    "say": "Mặt nước 30"
  },
  "hint": "Thêm tầng:Thử bốn tầng và giảm chiều dài 20.",
  "positions": [
    [
      -125,
      80
    ],
    [
      -175,
      -100
    ],
    [
      150,
      0
    ],
    [
      155,
      -115
    ]
  ],
  "upright": true,
  "sizes": [
    10,
    25,
    55,
    55
  ],
  "layers": [
    1,
    4,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Phao lên/xuống trong khoảng -40..40 để chọn mặt nước. Bấm Cờ vẽ ba tầng nổi, dài lần lượt 120,90,60 ở trên mặt nước, cao 20,40,60. Bóng ở dưới đối xứng y qua mặt nước nhưng dài 90,60,30 và màu nhạt dần. Cá báo độ cao mặt nước.",
    "call": "Bóng soi mờ dần dưới hồ",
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
                150,
                0
              ],
              [
                150,
                10
              ],
              [
                150,
                30
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Nước": 30,
          "lines": 7,
          "penLength": 850,
          "maxY": 90,
          "minY": -30,
          "say": "Mặt nước 30"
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
                150,
                0
              ],
              [
                150,
                -20
              ],
              [
                150,
                -35
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Nước": -35,
          "lines": 7,
          "penLength": 850,
          "maxY": 25,
          "minY": -95
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Nước": 0,
          "lines": 7,
          "penLength": 850,
          "maxY": 60,
          "minY": -60
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
