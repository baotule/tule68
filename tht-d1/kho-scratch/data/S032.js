makeLesson("S032", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Nhịp",
        0
      ],
      [
        "set",
        "Đoán",
        0
      ],
      [
        "set",
        "Hụt",
        0
      ],
      [
        "set",
        "Đang trôi",
        0
      ],
      [
        "set",
        "Nhảy",
        0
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
            "Đang trôi"
          ],
          0
        ],
        [
          [
            "set",
            "Đang trôi",
            1
          ],
          [
            "set",
            "Nhịp",
            0
          ],
          [
            "set",
            "Nhảy",
            0
          ],
          [
            "set",
            "Hụt",
            0
          ],
          [
            "send",
            "Mới"
          ],
          [
            "send",
            "Trôi"
          ],
          [
            "set",
            "Đang trôi",
            0
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Mới"
      ],
      [
        "go",
        -120,
        -10
      ]
    ],
    [
      2,
      [
        "receive",
        "Trôi"
      ],
      [
        "repeat",
        5,
        [
          [
            "wait",
            1.4
          ],
          [
            "dx",
            40
          ],
          [
            "add",
            "Nhịp",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Nhảy"
              ],
              1
            ],
            [
              [
                "set",
                "Hụt",
                [
                  "math",
                  "abs",
                  [
                    "-",
                    [
                      "pos"
                    ],
                    [
                      "var",
                      "Đoán"
                    ]
                  ]
                ]
              ],
              [
                "set",
                "Nhảy",
                2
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
        "Mới"
      ],
      [
        "go",
        -150,
        -115
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -150,
        -115
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Đang trôi"
            ],
            1
          ],
          [
            "=",
            [
              "var",
              "Nhảy"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Đoán",
            [
              "+",
              [
                "ofX",
                "x position",
                "Lá sen"
              ],
              40
            ]
          ],
          [
            "set",
            "Nhảy",
            1
          ],
          [
            "go",
            [
              "var",
              "Đoán"
            ],
            -10
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Nhịp",
    "Đoán",
    "Hụt",
    "Đang trôi",
    "Nhảy"
  ],
  "lists": {},
  "hiddenVars": [
    "Nhảy"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đoán",
        [
          "ofX",
          "x position",
          "Lá sen"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đoán": -40,
    "Hụt": 0,
    "x": -40,
    "thirdX": -40,
    "Nhảy": 2
  },
  "hint": "Lá nhanh:Đổi mỗi nhịp thành 50 và sửa dự đoán theo.",
  "positions": [
    [
      -150,
      -115
    ],
    [
      170,
      -130
    ],
    [
      -120,
      -10
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    25,
    78
  ],
  "layers": [
    4,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cá thả Lá từ x=-120. Lá dịch 40 bước mỗi nhịp; bấm Ếch lúc đang trôi để nhảy đón vị trí của nhịp kế tiếp. So x Ếch với x Lá sau nhịp đó; bấm Cá đặt lại lượt.",
    "call": "So điểm Ếch nhảy với vị trí lá ở nhịp tiếp",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "waitVar": {
              "Nhịp": 1
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Nhịp": 2
            }
          },
          {
            "delay": 0.2
          }
        ],
        "expect": {
          "Đoán": -40,
          "Hụt": 0,
          "x": -40,
          "thirdX": -40,
          "Nhảy": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "waitVar": {
              "Nhịp": 2
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Nhịp": 3
            }
          },
          {
            "delay": 0.2
          }
        ],
        "expect": {
          "Đoán": 0,
          "Hụt": 0,
          "x": 0,
          "thirdX": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đang trôi": 0,
          "Nhảy": 0,
          "x": -150
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "waitVar": {
              "Nhịp": 3
            }
          },
          {
            "actor": 0
          },
          {
            "delay": 3.5
          }
        ],
        "expect": {
          "Đoán": 40,
          "Hụt": 0,
          "x": 40,
          "thirdX": 80,
          "Đang trôi": 0
        }
      }
    ]
  }
});
