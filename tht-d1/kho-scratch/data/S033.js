makeLesson("S033", {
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
        "Giữ",
        0
      ],
      [
        "set",
        "Cao",
        0
      ],
      [
        "set",
        "Đỉnh",
        0
      ],
      [
        "go",
        -20,
        0
      ],
      [
        "say",
        "Sân chơi sẵn"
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
                        "Đỉnh",
                        [
                          "height"
                        ]
                      ],
                      [
                        "set",
                        "Giữ",
                        2
                      ],
                      [
                        "set",
                        "Khóa",
                        1
                      ],
                      [
                        "send",
                        "Thả"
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
    [
      0,
      [
        "receive",
        "Thả"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Đỉnh"
          ],
          20
        ],
        [
          [
            "go",
            -20,
            0
          ],
          [
            "say",
            "Chưa kéo"
          ]
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Đỉnh"
              ],
              80
            ],
            [
              [
                "go",
                -20,
                0
              ],
              [
                "say",
                "Quá cao"
              ]
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "var",
                    "Đỉnh"
                  ],
                  50
                ],
                [
                  [
                    "set",
                    "Nấc",
                    3
                  ]
                ],
                [
                  [
                    "set",
                    "Nấc",
                    2
                  ]
                ]
              ],
              [
                "go",
                -20,
                0
              ],
              [
                "set",
                "Cao",
                0
              ],
              [
                "repeat",
                [
                  "var",
                  "Nấc"
                ],
                [
                  [
                    "dy",
                    20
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
                        "Cao"
                      ]
                    ],
                    [
                      [
                        "set",
                        "Cao",
                        [
                          "height"
                        ]
                      ]
                    ]
                  ]
                ]
              ],
              [
                "repeat",
                [
                  "var",
                  "Nấc"
                ],
                [
                  [
                    "dy",
                    -20
                  ]
                ]
              ],
              [
                "say",
                [
                  "join",
                  "Cao ",
                  [
                    "var",
                    "Cao"
                  ]
                ]
              ],
              [
                "send",
                "Đo"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đo"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      1,
      [
        "receive",
        "Đo"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        140,
        -40
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Cao",
    "Đỉnh",
    "Giữ",
    "Nấc"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa",
    "Giữ",
    "Nấc"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        3,
        0,
        3,
        0,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Nấc",
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -20,
    "y": 0,
    "startX": -20,
    "Cao": 60,
    "Đỉnh": 60,
    "Khóa": 1,
    "say": "Cao 60"
  },
  "hint": "Hụt một nấc:Đổi số lần lên từ 3 thành 2.",
  "positions": [
    [
      -20,
      0
    ],
    [
      80,
      -40
    ],
    [
      140,
      -40
    ],
    [
      -160,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    80,
    36,
    36,
    36
  ],
  "layers": [
    4,
    2,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo bóng lên rồi thả. Chỗ thả là đỉnh. Thả quanh 60 thì bóng lên xuống qua 60. Thả quanh 40 thì đỉnh là 40. Thả sát đất thì chưa kéo.",
    "call": "Bạn đo độ cao lớn nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            -20,
            0
          ],
          [
            -20,
            30
          ],
          [
            -20,
            60
          ]
        ],
        "expect": {
          "x": -20,
          "y": 0,
          "startX": -20,
          "Cao": 60,
          "Đỉnh": 60,
          "Khóa": 1,
          "say": "Cao 60"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -20,
            0
          ],
          [
            -20,
            20
          ],
          [
            -20,
            40
          ]
        ],
        "expect": {
          "x": -20,
          "y": 0,
          "startX": -20,
          "Cao": 40,
          "Đỉnh": 40,
          "Khóa": 1,
          "say": "Cao 40"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -20,
            0
          ],
          [
            -20,
            5
          ],
          [
            -20,
            10
          ]
        ],
        "expect": {
          "x": -20,
          "y": 0,
          "startX": -20,
          "Cao": 0,
          "Đỉnh": 10,
          "Khóa": 1,
          "say": "Chưa kéo"
        }
      }
    ]
  }
});
