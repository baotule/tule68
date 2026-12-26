makeLesson("S098", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Người xem",
        0
      ],
      [
        "set",
        "Gần x",
        -25
      ],
      [
        "set",
        "Xa x",
        25
      ],
      [
        "set",
        "Chênh",
        [
          "math",
          "abs",
          [
            "-",
            [
              "var",
              "Gần x"
            ],
            [
              "var",
              "Xa x"
            ]
          ]
        ]
      ],
      [
        "set",
        "Lớp",
        "B trước"
      ],
      [
        "set",
        "Đang kéo",
        0
      ],
      [
        "go",
        0,
        -125
      ],
      [
        "send",
        "Cập nhật"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Đang kéo",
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
            "set",
            "Người xem",
            [
              "mx"
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Người xem"
              ],
              70
            ],
            [
              [
                "set",
                "Người xem",
                70
              ]
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Người xem"
              ],
              -70
            ],
            [
              [
                "set",
                "Người xem",
                -70
              ]
            ]
          ],
          [
            "x",
            [
              "var",
              "Người xem"
            ]
          ],
          [
            "set",
            "Gần x",
            [
              "-",
              -25,
              [
                "×",
                2,
                [
                  "var",
                  "Người xem"
                ]
              ]
            ]
          ],
          [
            "set",
            "Xa x",
            [
              "-",
              25,
              [
                "var",
                "Người xem"
              ]
            ]
          ],
          [
            "set",
            "Chênh",
            [
              "math",
              "abs",
              [
                "-",
                [
                  "var",
                  "Gần x"
                ],
                [
                  "var",
                  "Xa x"
                ]
              ]
            ]
          ],
          [
            "send",
            "Cập nhật"
          ]
        ]
      ],
      [
        "set",
        "Đang kéo",
        0
      ]
    ],
    [
      3,
      [
        "receive",
        "Cập nhật"
      ],
      [
        "x",
        [
          "var",
          "Gần x"
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Gần x"
          ],
          [
            "var",
            "Xa x"
          ]
        ],
        [
          [
            "front",
            "front"
          ],
          [
            "set",
            "Lớp",
            "A trước"
          ]
        ],
        [
          [
            "front",
            "back"
          ],
          [
            "set",
            "Lớp",
            "B trước"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Cập nhật"
      ],
      [
        "x",
        [
          "var",
          "Xa x"
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Gần x"
          ],
          [
            "var",
            "Xa x"
          ]
        ],
        [
          [
            "front",
            "back"
          ]
        ],
        [
          [
            "front",
            "front"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Cập nhật"
      ],
      [
        "x",
        [
          "var",
          "Gần x"
        ]
      ],
      [
        "size",
        [
          "+",
          27,
          [
            "/",
            [
              "math",
              "abs",
              [
                "var",
                "Người xem"
              ]
            ],
            7
          ]
        ]
      ],
      [
        "sety",
        40
      ]
    ],
    [
      1,
      [
        "receive",
        "Cập nhật"
      ],
      [
        "x",
        [
          "var",
          "Xa x"
        ]
      ],
      [
        "size",
        23
      ],
      [
        "sety",
        65
      ]
    ]
  ],
  "vars": [
    "Người xem",
    "Gần x",
    "Xa x",
    "Lớp",
    "Chênh",
    "Đang kéo"
  ],
  "lists": {},
  "hiddenVars": [
    "Đang kéo"
  ],
  "bugs": [
    {
      "path": [
        1,
        3,
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Gần x",
        [
          "-",
          -25,
          [
            "var",
            "Người xem"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Người xem": 50,
    "Gần x": -125,
    "Xa x": -25,
    "Chênh": 100,
    "Lớp": "B trước",
    "fourthX": -125,
    "fifthX": -25,
    "x": -125,
    "other": -25,
    "layerAhead": 0
  },
  "hint": "Thêm lớp trung:Thử một cảnh dịch 1,5 lần.",
  "positions": [
    [
      -25,
      40
    ],
    [
      25,
      65
    ],
    [
      0,
      -125
    ],
    [
      -25,
      -20
    ],
    [
      25,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    23,
    95,
    100,
    100
  ],
  "layers": [
    3,
    2,
    5,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Mốc người xem theo hàng ngang −70 đến 70. Cảnh gần là tảng đá A, dịch ngược 2 lần; cảnh xa là bụi cây B, dịch ngược một lần với độ lệch đầu. Khi hai tâm vượt nhau đổi thứ tự lớp; Chim/Bướm theo cảnh tương ứng. Thả ra xem độ lệch.",
    "call": "Cảnh dừng với thứ tự che khuất mới",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -125
              ],
              [
                25,
                -125
              ],
              [
                50,
                -125
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Người xem": 50,
          "Gần x": -125,
          "Xa x": -25,
          "Chênh": 100,
          "Lớp": "B trước",
          "fourthX": -125,
          "fifthX": -25,
          "x": -125,
          "other": -25,
          "layerAhead": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -125
              ],
              [
                -30,
                -125
              ],
              [
                -60,
                -125
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Người xem": -60,
          "Gần x": 95,
          "Xa x": 85,
          "Chênh": 10,
          "Lớp": "A trước",
          "fourthX": 95,
          "fifthX": 85,
          "layerAhead": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -125
              ],
              [
                50,
                -125
              ],
              [
                100,
                -125
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Người xem": 70,
          "Gần x": -165,
          "Xa x": -45,
          "Chênh": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -125
              ],
              [
                25,
                -125
              ],
              [
                50,
                -125
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                50,
                -125
              ],
              [
                -5,
                -125
              ],
              [
                -60,
                -125
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Người xem": -60,
          "Gần x": 95,
          "Xa x": 85,
          "Lớp": "A trước",
          "layerAhead": 1
        }
      }
    ]
  },
  "varPositions": {
    "Người xem": [
      6,
      6
    ],
    "Gần x": [
      155,
      6
    ],
    "Xa x": [
      300,
      6
    ],
    "Lớp": [
      155,
      34
    ],
    "Chênh": [
      6,
      34
    ]
  },
  "printCompact": true
});
