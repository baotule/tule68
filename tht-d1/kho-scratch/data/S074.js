makeLesson("S074", {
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
        "Cỡ",
        0
      ],
      [
        "set",
        "Gần",
        0
      ],
      [
        "go",
        -50,
        40
      ],
      [
        "say",
        "Kéo chân trời"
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
        -10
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
                        "Mốc",
                        [
                          "height"
                        ]
                      ],
                      [
                        "set",
                        "Khóa",
                        1
                      ],
                      [
                        "either",
                        [
                          "<",
                          [
                            "var",
                            "Mốc"
                          ],
                          10
                        ],
                        [
                          [
                            "say",
                            "Dưới đất"
                          ]
                        ],
                        [
                          [
                            "either",
                            [
                              ">",
                              [
                                "var",
                                "Mốc"
                              ],
                              130
                            ],
                            [
                              [
                                "say",
                                "Quá cao"
                              ]
                            ],
                            [
                              [
                                "send",
                                "Gần"
                              ],
                              [
                                "either",
                                [
                                  "<",
                                  [
                                    "var",
                                    "Cỡ"
                                  ],
                                  [
                                    "var",
                                    "Gần"
                                  ]
                                ],
                                [
                                  [
                                    "say",
                                    "Xa nhỏ hơn"
                                  ]
                                ],
                                [
                                  [
                                    "say",
                                    "Ngang hàng"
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
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Gần"
      ],
      [
        "go",
        -50,
        100
      ],
      [
        "set",
        "Lệch",
        [
          "-",
          100,
          [
            "var",
            "Mốc"
          ]
        ]
      ],
      [
        "set",
        "Cỡ",
        [
          "-",
          100,
          [
            "var",
            "Lệch"
          ]
        ]
      ],
      [
        "size",
        [
          "var",
          "Cỡ"
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Gần"
      ],
      [
        "go",
        70,
        40
      ],
      [
        "set",
        "Gần",
        100
      ],
      [
        "size",
        [
          "var",
          "Gần"
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Cỡ",
    "Gần",
    "Mốc",
    "Lệch",
    "Giữ"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa",
    "Lệch",
    "Giữ"
  ],
  "bugs": [
    {
      "path": [
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Lệch",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -50,
    "y": 100,
    "startX": -50,
    "Cỡ": 60,
    "Gần": 100,
    "Mốc": 60,
    "Lệch": 40,
    "Khóa": 1,
    "say": "Xa nhỏ hơn"
  },
  "hint": "Kéo về cùng hàng:Đổi độ lệch thành 0.",
  "positions": [
    [
      -50,
      40
    ],
    [
      70,
      -20
    ],
    [
      0,
      -10
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    130
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 2,
    "taps": 1,
    "guide": "Kéo mốc chân trời rồi thả. Chim sẻ đứng ở y 100. Càng cao hơn mốc thì càng nhỏ. Thả mốc ngang chim sẻ thì hai bạn cùng cỡ. Thả quá cao thì không tính.",
    "call": "Hai bạn cùng cỡ khi ngang hàng",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            0,
            -10
          ],
          [
            0,
            20
          ],
          [
            0,
            60
          ]
        ],
        "expect": {
          "x": -50,
          "y": 100,
          "startX": -50,
          "Cỡ": 60,
          "Gần": 100,
          "Mốc": 60,
          "Lệch": 40,
          "Khóa": 1,
          "say": "Xa nhỏ hơn"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            0,
            -10
          ],
          [
            0,
            50
          ],
          [
            0,
            100
          ]
        ],
        "expect": {
          "x": -50,
          "y": 100,
          "startX": -50,
          "Cỡ": 100,
          "Gần": 100,
          "Mốc": 100,
          "Lệch": 0,
          "Khóa": 1,
          "say": "Ngang hàng"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            0,
            -10
          ],
          [
            0,
            80
          ],
          [
            0,
            160
          ]
        ],
        "expect": {
          "x": -50,
          "y": 40,
          "startX": -50,
          "Cỡ": 0,
          "Gần": 0,
          "Mốc": 160,
          "Khóa": 1,
          "say": "Quá cao"
        }
      }
    ]
  }
});
