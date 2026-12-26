makeLesson("S431", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        1
      ],
      [
        "set",
        "Bận",
        1
      ],
      [
        "send",
        "Vẽ"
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
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Giờ",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Giờ"
                ],
                4
              ]
            ]
          ],
          [
            "send",
            "Vẽ"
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
      1,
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
        "Điện A",
        [
          "×",
          [
            "var",
            "Giờ"
          ],
          2
        ]
      ],
      [
        "set",
        "Điện B",
        [
          "var",
          "Giờ"
        ]
      ],
      [
        "set",
        "Tiết kiệm",
        [
          "-",
          [
            "var",
            "Điện A"
          ],
          [
            "var",
            "Điện B"
          ]
        ]
      ],
      [
        "go",
        -135,
        35
      ],
      [
        "width",
        8
      ],
      [
        "penColor",
        "#d68f39"
      ],
      [
        "repeat",
        [
          "var",
          "Điện A"
        ],
        [
          [
            "down"
          ],
          [
            "dx",
            18
          ],
          [
            "up"
          ],
          [
            "dx",
            12
          ]
        ]
      ],
      [
        "go",
        -135,
        -45
      ],
      [
        "penColor",
        "#4c9d79"
      ],
      [
        "repeat",
        [
          "var",
          "Điện B"
        ],
        [
          [
            "down"
          ],
          [
            "dx",
            18
          ],
          [
            "up"
          ],
          [
            "dx",
            12
          ]
        ]
      ],
      [
        "go",
        -190,
        35
      ]
    ]
  ],
  "vars": [
    "Giờ",
    "Điện A",
    "Điện B",
    "Tiết kiệm",
    "i",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Điện A",
        [
          "var",
          "Giờ"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 3,
    "Điện A": 6,
    "Điện B": 3,
    "Tiết kiệm": 3,
    "lines": 9,
    "penLength": 162
  },
  "hint": "Đèn C:Thử đèn 3 ô mỗi giờ.",
  "positions": [
    [
      -185,
      -125
    ],
    [
      -190,
      33
    ],
    [
      -190,
      -45
    ],
    [
      0,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    72,
    72,
    100
  ],
  "layers": [
    3,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ giờ chuyển 1→2→3→4→1. Hàng A vẽ 2 ô mỗi giờ, hàng B 1 ô mỗi giờ. Hai dãy cùng vạch đầu để so sánh số ô. Tiết kiệm là hiệu A−B.",
    "call": "Hai hàng ô cho thấy đổi đèn tiết kiệm mấy ô",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1.1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.1
          }
        ],
        "expect": {
          "Giờ": 3,
          "Điện A": 6,
          "Điện B": 3,
          "Tiết kiệm": 3,
          "lines": 9,
          "penLength": 162
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1.1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.1
          }
        ],
        "expect": {
          "Giờ": 2,
          "Điện A": 4,
          "Điện B": 2,
          "Tiết kiệm": 2,
          "lines": 6,
          "penLength": 108
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1.1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.1
          }
        ],
        "expect": {
          "Giờ": 4,
          "Điện A": 8,
          "Điện B": 4,
          "Tiết kiệm": 4,
          "lines": 12,
          "penLength": 216
        }
      }
    ]
  },
  "varPositions": {
    "Giờ": [
      6,
      6
    ],
    "Điện A": [
      125,
      6
    ],
    "Điện B": [
      245,
      6
    ],
    "Tiết kiệm": [
      125,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
