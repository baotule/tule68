makeLesson("S184", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Ax",
        0
      ],
      [
        "set",
        "Ay",
        0
      ],
      [
        "set",
        "Bx",
        80
      ],
      [
        "set",
        "By",
        40
      ],
      [
        "set",
        "Chéo",
        0
      ],
      [
        "set",
        "Thẳng",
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
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Ax",
        [
          "-",
          40,
          [
            "var",
            "Ax"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Đầu x=",
          [
            "var",
            "Ax"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Bx",
        [
          "-",
          200,
          [
            "var",
            "Bx"
          ]
        ]
      ],
      [
        "set",
        "By",
        [
          "-",
          120,
          [
            "var",
            "By"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Đích x=",
          [
            "var",
            "Bx"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        [
          "var",
          "Ax"
        ],
        [
          "var",
          "Ay"
        ]
      ],
      [
        "set",
        "Chéo",
        0
      ],
      [
        "set",
        "Thẳng",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "down"
      ],
      [
        "repeat",
        [
          "/",
          [
            "-",
            [
              "var",
              "Bx"
            ],
            [
              "var",
              "Ax"
            ]
          ],
          40
        ],
        [
          [
            "set",
            "CònY",
            [
              "-",
              [
                "var",
                "By"
              ],
              [
                "height"
              ]
            ]
          ],
          [
            "either",
            [
              ">",
              [
                "var",
                "CònY"
              ],
              0
            ],
            [
              [
                "go",
                [
                  "+",
                  [
                    "pos"
                  ],
                  40
                ],
                [
                  "+",
                  [
                    "height"
                  ],
                  40
                ]
              ],
              [
                "add",
                "Chéo",
                1
              ]
            ],
            [
              [
                "dx",
                40
              ],
              [
                "add",
                "Thẳng",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "push",
        [
          "var",
          "Chéo"
        ],
        "Dãy"
      ],
      [
        "send",
        "Đếm"
      ],
      [
        "say",
        [
          "join",
          "Chéo ",
          [
            "var",
            "Chéo"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đếm"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đếm"
      ],
      [
        "set",
        "Biển",
        [
          "var",
          "Chéo"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đếm"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Thẳng"
        ]
      ]
    ]
  ],
  "vars": [
    "Ax",
    "Ay",
    "Bx",
    "By",
    "Chéo",
    "Thẳng",
    "Biển",
    "Giờ",
    "CònX",
    "CònY"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "CònX",
    "CònY"
  ],
  "bugs": [
    {
      "path": [
        3,
        9,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "CònY"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ax": 0,
    "Bx": 120,
    "By": 80,
    "Chéo": 2,
    "Thẳng": 1,
    "Biển": 2,
    "Giờ": 1,
    "x": 120,
    "y": 80,
    "lines": 3,
    "list": "2",
    "say": "Chéo 2"
  },
  "hint": "Sai hướng:Đảo dấu so sánh CònY.",
  "positions": [
    [
      0,
      0
    ],
    [
      140,
      -40
    ],
    [
      -150,
      80
    ],
    [
      150,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    36
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để đổi ô đầu giữa (0,0) và (40,0); bấm Đồng hồ đổi ô đích giữa (80,40) và (120,80). Bấm Bút vẽ để nối. Lúc còn lệch cả hai phía, đi chéo 40; sau đó đi thẳng và đếm.",
    "call": "Đếm số đoạn chéo đã kẻ",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Ax": 0,
          "Bx": 120,
          "By": 80,
          "Chéo": 2,
          "Thẳng": 1,
          "Biển": 2,
          "Giờ": 1,
          "x": 120,
          "y": 80,
          "lines": 3,
          "list": "2",
          "say": "Chéo 2"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Ax": 40,
          "Bx": 80,
          "By": 40,
          "Chéo": 1,
          "Thẳng": 0,
          "Biển": 1,
          "Giờ": 0,
          "x": 80,
          "y": 40,
          "lines": 1,
          "list": "1",
          "say": "Chéo 1"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Ax": 40,
          "Bx": 120,
          "By": 80,
          "Chéo": 2,
          "Thẳng": 0,
          "Biển": 2,
          "Giờ": 0,
          "x": 120,
          "y": 80,
          "lines": 2,
          "list": "2",
          "say": "Chéo 2"
        }
      }
    ]
  },
  "dense": true,
  "pen": true
});
