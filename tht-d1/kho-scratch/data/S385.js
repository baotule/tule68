makeLesson("S385", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tầng",
        1
      ],
      [
        "set",
        "Mốc",
        -50
      ],
      [
        "set",
        "Thỏ",
        0
      ],
      [
        "set",
        "Rùa",
        0
      ],
      [
        "go",
        -75,
        -130
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        75,
        -130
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
          "<",
          [
            "var",
            "Tầng"
          ],
          4
        ],
        [
          [
            "dy",
            40
          ],
          [
            "if",
            [
              "not",
              [
                "<",
                [
                  "height"
                ],
                [
                  "var",
                  "Mốc"
                ]
              ]
            ],
            [
              [
                "sety",
                [
                  "var",
                  "Mốc"
                ]
              ],
              [
                "add",
                "Thỏ",
                1
              ],
              [
                "send",
                "Bù Rùa"
              ],
              [
                "send",
                "Tầng"
              ]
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
          "<",
          [
            "var",
            "Tầng"
          ],
          4
        ],
        [
          [
            "dy",
            30
          ],
          [
            "if",
            [
              "not",
              [
                "<",
                [
                  "height"
                ],
                [
                  "var",
                  "Mốc"
                ]
              ]
            ],
            [
              [
                "sety",
                [
                  "var",
                  "Mốc"
                ]
              ],
              [
                "add",
                "Rùa",
                1
              ],
              [
                "send",
                "Bù Thỏ"
              ],
              [
                "send",
                "Tầng"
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
        "Bù Thỏ"
      ],
      [
        "sety",
        [
          "+",
          [
            "var",
            "Mốc"
          ],
          [
            "×",
            20,
            [
              "<",
              [
                "var",
                "Tầng"
              ],
              3
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Bù Rùa"
      ],
      [
        "sety",
        [
          "+",
          [
            "var",
            "Mốc"
          ],
          [
            "×",
            20,
            [
              "<",
              [
                "var",
                "Tầng"
              ],
              3
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Tầng"
      ],
      [
        "add",
        "Tầng",
        1
      ],
      [
        "add",
        "Mốc",
        80
      ]
    ]
  ],
  "vars": [
    "Tầng",
    "Mốc",
    "Thỏ",
    "Rùa"
  ],
  "lists": {},
  "hiddenVars": [
    "Mốc"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        1,
        2
      ],
      "kind": "variable",
      "wrong": [
        "×",
        0,
        [
          "<",
          [
            "var",
            "Tầng"
          ],
          3
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tầng": 2,
    "Mốc": 30,
    "Thỏ": 1,
    "Rùa": 0,
    "y": -50,
    "otherY": -30
  },
  "hint": "Tầng cao:Đổi mỗi tầng 100 bước.",
  "positions": [
    [
      -75,
      -130
    ],
    [
      75,
      -130
    ],
    [
      0,
      -12
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    27,
    100
  ],
  "layers": [
    4,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thỏ leo 40 bước, bấm Rùa leo 30 bước. Ba tầng lần lượt y=-50,30,110. Ai tới mốc trước thì dẫn tầng; cả hai chuyển tới mốc, người về sau xuất phát cao hơn 20 bước ở tầng kế. Tầng hiện 4 nghĩa là đã hết ba tầng, dừng. Cờ xanh đua lại.",
    "call": "Thống kê số tầng dẫn trước của mỗi bạn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Tầng": 2,
          "Mốc": 30,
          "Thỏ": 1,
          "Rùa": 0,
          "y": -50,
          "otherY": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Tầng": 2,
          "Thỏ": 0,
          "Rùa": 1,
          "y": -30,
          "otherY": -50
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "delay": 0.5
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "delay": 0.5
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "delay": 0.5
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Tầng": 4,
          "Thỏ": 2,
          "Rùa": 1,
          "y": 110,
          "otherY": 110
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Tầng": 1,
          "y": -90,
          "otherY": -100,
          "Thỏ": 0,
          "Rùa": 0
        }
      }
    ]
  },
  "varPositions": {
    "Tầng": [
      6,
      6
    ],
    "Thỏ": [
      145,
      6
    ],
    "Rùa": [
      285,
      6
    ]
  }
});
