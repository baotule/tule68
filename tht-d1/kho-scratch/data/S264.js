makeLesson("S264", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        0,
        -30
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
            "x",
            [
              "mx"
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "pos"
              ],
              120
            ],
            [
              [
                "x",
                120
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
        "say",
        "Mép phải 120"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "x",
        200
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 120,
    "y": -30
  },
  "hint": "Hồ hẹp:Đổi giới hạn 120 thành 80.",
  "positions": [
    [
      0,
      -30
    ],
    [
      -165,
      -125
    ],
    [
      -55,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    25,
    100
  ],
  "layers": [
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ và kéo Ếch theo chiều ngang. Ếch theo chuột, nếu vượt mép phải x=120 thì lùi về đúng mép. Bờ trái là mép sân khấu. Cá nhắc mép hồ. Cờ xanh đưa Ếch về giữa.",
    "call": "Ếch đứng yên bên trong bờ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -30
              ],
              [
                100,
                -30
              ],
              [
                200,
                -30
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "x": 120,
          "y": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -30
              ],
              [
                -50,
                -30
              ],
              [
                -100,
                -30
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "x": -100,
          "y": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -30
              ],
              [
                25,
                -30
              ],
              [
                50,
                -30
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.5
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "x": 50,
          "y": -30,
          "say": "Mép phải 120"
        }
      }
    ]
  }
});
