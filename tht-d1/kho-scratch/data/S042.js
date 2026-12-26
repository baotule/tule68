makeLesson("S042", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        80,
        60
      ],
      [
        "set",
        "GX",
        80
      ],
      [
        "set",
        "GY",
        60
      ],
      [
        "set",
        "Rộng",
        220
      ],
      [
        "set",
        "Cao",
        120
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
            "until",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "goMouse",
                "_mouse_"
              ]
            ]
          ],
          [
            "set",
            "GX",
            [
              "pos"
            ]
          ],
          [
            "set",
            "GY",
            [
              "height"
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "GX"
              ],
              0
            ],
            [
              [
                "set",
                "GX",
                0
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "GX"
              ],
              140
            ],
            [
              [
                "set",
                "GX",
                140
              ]
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "GY"
              ],
              20
            ],
            [
              [
                "set",
                "GY",
                20
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "GY"
              ],
              100
            ],
            [
              [
                "set",
                "GY",
                100
              ]
            ]
          ],
          [
            "go",
            [
              "var",
              "GX"
            ],
            [
              "var",
              "GY"
            ]
          ],
          [
            "set",
            "Rộng",
            [
              "+",
              [
                "var",
                "GX"
              ],
              140
            ]
          ],
          [
            "set",
            "Cao",
            [
              "+",
              [
                "var",
                "GY"
              ],
              60
            ]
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
            "send",
            "Vòng"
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
      0,
      [
        "receive",
        "Vòng"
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
        -60
      ],
      [
        "width",
        4
      ],
      [
        "penColor",
        "#2b9b91"
      ],
      [
        "down"
      ],
      [
        "glide",
        [
          "/",
          [
            "var",
            "Rộng"
          ],
          200
        ],
        [
          "var",
          "GX"
        ],
        -60
      ],
      [
        "glide",
        [
          "/",
          [
            "var",
            "Cao"
          ],
          200
        ],
        [
          "var",
          "GX"
        ],
        [
          "var",
          "GY"
        ]
      ],
      [
        "glide",
        [
          "/",
          [
            "var",
            "Rộng"
          ],
          200
        ],
        -140,
        [
          "var",
          "GY"
        ]
      ],
      [
        "glide",
        [
          "/",
          [
            "var",
            "Cao"
          ],
          200
        ],
        -140,
        -60
      ],
      [
        "up"
      ],
      [
        "set",
        "Chu vi",
        [
          "×",
          2,
          [
            "+",
            [
              "var",
              "Rộng"
            ],
            [
              "var",
              "Cao"
            ]
          ]
        ]
      ],
      [
        "set",
        "Giây",
        [
          "/",
          [
            "var",
            "Chu vi"
          ],
          200
        ]
      ]
    ]
  ],
  "vars": [
    "Rộng",
    "Cao",
    "Chu vi",
    "Giây",
    "GX",
    "GY",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "GX",
    "GY",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        13
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Chu vi",
        [
          "+",
          [
            "var",
            "Rộng"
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
    "Rộng": 180,
    "Cao": 100,
    "Chu vi": 560,
    "Giây": 2.8,
    "x": -140,
    "y": -60,
    "penLength": 560,
    "fourthX": 40,
    "fourthY": 40
  },
  "hint": "Xe nhanh:Thử tốc độ 250 bước/giây.",
  "positions": [
    [
      -140,
      -60
    ],
    [
      184,
      -125
    ],
    [
      -70,
      -20
    ],
    [
      80,
      60
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    26,
    40,
    100
  ],
  "layers": [
    5,
    3,
    1,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Góc trái dưới cố định (−140,−60). Kéo mốc góc phải trên trong vùng x=0..140, y=20..100, sau khi thả tính rộng và cao. Bấm Rô-bốt: xe vẽ sát bốn cạnh với tốc độ 200 bước/giây. Giây là thời gian tính theo độ dài, xe trở về đầu.",
    "call": "Đồng hồ ghi thời gian một vòng sân",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                80,
                60
              ],
              [
                60,
                50
              ],
              [
                40,
                40
              ]
            ],
            "startActor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 4
          }
        ],
        "expect": {
          "Rộng": 180,
          "Cao": 100,
          "Chu vi": 560,
          "Giây": 2.8,
          "x": -140,
          "y": -60,
          "penLength": 560,
          "fourthX": 40,
          "fourthY": 40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Rộng": 220,
          "Cao": 120,
          "Chu vi": 680,
          "Giây": 3.4,
          "penLength": 680,
          "x": -140
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                80,
                60
              ],
              [
                130,
                95
              ],
              [
                180,
                130
              ]
            ],
            "startActor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 5.2
          }
        ],
        "expect": {
          "Rộng": 280,
          "Cao": 160,
          "Chu vi": 880,
          "Giây": 4.4,
          "penLength": 880,
          "fourthX": 140,
          "fourthY": 100
        }
      }
    ]
  },
  "varPositions": {
    "Rộng": [
      6,
      6
    ],
    "Cao": [
      135,
      6
    ],
    "Chu vi": [
      6,
      34
    ],
    "Giây": [
      135,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
