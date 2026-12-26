makeLesson("S183", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Lệch",
        0
      ],
      [
        "set",
        "Phải",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        0
      ],
      [
        "say",
        "Kéo tâm"
      ]
    ],
    [
      0,
      [
        "receive",
        "Kéo"
      ],
      [
        "width",
        4
      ],
      [
        "up"
      ],
      [
        "go",
        -60,
        0
      ],
      [
        "down"
      ],
      [
        "go",
        60,
        0
      ],
      [
        "up"
      ],
      [
        "set",
        "Trái",
        60
      ],
      [
        "go",
        0,
        -40
      ],
      [
        "down"
      ],
      [
        "go",
        0,
        80
      ],
      [
        "up"
      ],
      [
        "set",
        "Trên",
        80
      ],
      [
        "set",
        "Dưới",
        40
      ],
      [
        "set",
        "Ngang",
        [
          "-",
          [
            "var",
            "Phải"
          ],
          [
            "var",
            "Trái"
          ]
        ]
      ],
      [
        "set",
        "Dọc",
        [
          "-",
          [
            "var",
            "Trên"
          ],
          [
            "var",
            "Dưới"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Ngang"
          ],
          0
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Dọc"
              ],
              0
            ],
            [
              [
                "send",
                "Chéo"
              ]
            ],
            [
              [
                "say",
                "Thiếu chéo"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Lệch ngang"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hiện"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Lệch"
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Hiện"
      ],
      [
        "say",
        "Hai thanh"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -150,
        90
      ]
    ],
    [
      0,
      [
        "receive",
        "Chéo"
      ],
      [
        "up"
      ],
      [
        "go",
        -50,
        -30
      ],
      [
        "down"
      ],
      [
        "go",
        50,
        30
      ],
      [
        "up"
      ],
      [
        "go",
        -50,
        30
      ],
      [
        "down"
      ],
      [
        "go",
        50,
        -30
      ],
      [
        "up"
      ],
      [
        "set",
        "Lệch",
        2
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "go",
        0,
        -80
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "either",
                [
                  "pressed"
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
                  ],
                  [
                    "set",
                    "Giữ",
                    1
                  ]
                ],
                [
                  [
                    "if",
                    [
                      "=",
                      [
                        "var",
                        "Giữ"
                      ],
                      1
                    ],
                    [
                      [
                        "set",
                        "Khóa",
                        1
                      ],
                      [
                        "set",
                        "Phải",
                        [
                          "pos"
                        ]
                      ],
                      [
                        "either",
                        [
                          "<",
                          [
                            "pos"
                          ],
                          20
                        ],
                        [
                          [
                            "say",
                            "Chưa kéo"
                          ]
                        ],
                        [
                          [
                            "send",
                            "Kéo"
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Phải",
    "Trái",
    "Trên",
    "Dưới",
    "Ngang",
    "Dọc",
    "Lệch",
    "Số",
    "Giữ"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa",
    "Giữ"
  ],
  "bugs": [
    {
      "path": [
        1,
        8
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Trái",
        50
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 50,
    "y": -30,
    "startX": 0,
    "Ngang": 0,
    "Dọc": 40,
    "Lệch": 2,
    "Số": 2,
    "lines": 4,
    "say": "Hai thanh",
    "Phải": 60,
    "Trái": 60,
    "Khóa": 1
  },
  "hint": "Lệch một đầu ngang:Đổi Trái từ 60 thành 50.",
  "positions": [
    [
      0,
      0
    ],
    [
      120,
      40
    ],
    [
      0,
      -80
    ],
    [
      -150,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    120,
    36
  ],
  "layers": [
    4,
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 2,
    "taps": 1,
    "guide": "Kéo Mốc vàng sang phải. Thả ở x 60 thì hai đầu ngang cân và vẽ hai thanh chéo. Thả ở x 40 thì lệch ngang. Thả sát trục thì chưa kéo.",
    "call": "Diều hiện cả hai thanh chéo",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            0,
            -80
          ],
          [
            30,
            -80
          ],
          [
            60,
            -80
          ]
        ],
        "expect": {
          "x": 50,
          "y": -30,
          "startX": 0,
          "Ngang": 0,
          "Dọc": 40,
          "Lệch": 2,
          "Số": 2,
          "lines": 4,
          "say": "Hai thanh",
          "Phải": 60,
          "Trái": 60,
          "Khóa": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            0,
            -80
          ],
          [
            20,
            -80
          ],
          [
            40,
            -80
          ]
        ],
        "expect": {
          "x": 0,
          "y": 80,
          "startX": 0,
          "Ngang": -20,
          "Dọc": 40,
          "Lệch": 0,
          "Số": 0,
          "lines": 2,
          "say": "Lệch ngang",
          "Phải": 40,
          "Trái": 60,
          "Khóa": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            0,
            -80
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
        "expect": {
          "x": 0,
          "y": 0,
          "startX": 0,
          "Lệch": 0,
          "Số": 0,
          "lines": 0,
          "say": "Chưa kéo",
          "Phải": 0,
          "Khóa": 1
        }
      }
    ]
  },
  "dense": true,
  "pen": true
});
