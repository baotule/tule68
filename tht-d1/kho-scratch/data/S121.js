makeLesson("S121", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mức",
        100
      ],
      [
        "size",
        70
      ],
      [
        "go",
        0,
        65
      ]
    ],
    [
      0,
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
            "sety",
            [
              "my"
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "height"
          ],
          35
        ],
        [
          [
            "set",
            "Mức",
            [
              "-",
              [
                "var",
                "Mức"
              ],
              20
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Mức"
              ],
              20
            ],
            [
              [
                "set",
                "Mức",
                20
              ]
            ]
          ]
        ]
      ],
      [
        "go",
        0,
        65
      ],
      [
        "size",
        [
          "+",
          20,
          [
            "×",
            0.5,
            [
              "var",
              "Mức"
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Mức",
        100
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mới"
      ],
      [
        "size",
        70
      ],
      [
        "go",
        0,
        65
      ]
    ]
  ],
  "vars": [
    "Mức"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        2,
        0,
        2
      ],
      "kind": "variable",
      "wrong": [
        "+",
        [
          "var",
          "Mức"
        ],
        20
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mức": 80,
    "size": 60,
    "y": 65
  },
  "hint": "Tín hiệu nhẹ:Đổi mức giảm thành 10%, vẫn giữ giới hạn.",
  "positions": [
    [
      0,
      65
    ],
    [
      -155,
      -60
    ],
    [
      155,
      -80
    ]
  ],
  "upright": true,
  "sizes": [
    70,
    30,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Không cần loa. Kéo Nốt nhạc xuống ít nhất 30 bước rồi thả: tín hiệu nhỏ đi 20%, sau đó về đúng cao độ cũ (y=65). Mức thấp nhất 20%. Vuốt ngược không giảm. Bấm Sách để trở về 100%.",
    "call": "Tín hiệu nhỏ dần nhưng trở về vị trí cũ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                65
              ],
              [
                0,
                25
              ],
              [
                0,
                -30
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Mức": 80,
          "size": 60,
          "y": 65
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                65
              ],
              [
                0,
                100
              ],
              [
                0,
                130
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Mức": 100,
          "size": 70,
          "y": 65
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                65
              ],
              [
                0,
                25
              ],
              [
                0,
                -30
              ]
            ],
            "startActor": 0
          },
          {
            "drag": [
              [
                0,
                65
              ],
              [
                0,
                25
              ],
              [
                0,
                -30
              ]
            ],
            "startActor": 0
          },
          {
            "drag": [
              [
                0,
                65
              ],
              [
                0,
                25
              ],
              [
                0,
                -30
              ]
            ],
            "startActor": 0
          },
          {
            "drag": [
              [
                0,
                65
              ],
              [
                0,
                25
              ],
              [
                0,
                -30
              ]
            ],
            "startActor": 0
          },
          {
            "drag": [
              [
                0,
                65
              ],
              [
                0,
                25
              ],
              [
                0,
                -30
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Mức": 20,
          "size": 30,
          "y": 65
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                65
              ],
              [
                0,
                25
              ],
              [
                0,
                -30
              ]
            ],
            "startActor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mức": 100,
          "size": 70,
          "y": 65
        }
      }
    ]
  },
  "printCompact": true
});
