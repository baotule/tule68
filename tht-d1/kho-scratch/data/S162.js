makeLesson("S162", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ],
      [
        "loop",
        [
          [
            "either",
            [
              "pressed"
            ],
            [
              [
                "down"
              ],
              [
                "go",
                [
                  "mx"
                ],
                [
                  "my"
                ]
              ]
            ],
            [
              [
                "go",
                -20,
                0
              ],
              [
                "up"
              ]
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
        "clear"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "say",
        "Kéo rồi thả"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        3,
        1,
        0
      ],
      "kind": "condition",
      "wrong": [
        "if",
        [
          "pressed"
        ],
        [
          [
            "down"
          ],
          [
            "go",
            [
              "mx"
            ],
            [
              "my"
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -20,
    "y": 0,
    "say": "Kéo rồi thả"
  },
  "hint": "Không khép:Thiếu nhánh khi thả chuột.",
  "positions": [
    [
      -20,
      0
    ],
    [
      100,
      36
    ],
    [
      0,
      -80
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    50
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ chuột trên Bút vẽ, kéo qua một đỉnh đến đầu cánh rồi vòng về gần gốc ở phía kia. Khi thả, bút khép nét về gốc (-20,0). Bấm Hoa để xóa và thử cánh khác.",
    "call": "Khép được một cánh hoa",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -20,
                0
              ],
              [
                10,
                40
              ],
              [
                70,
                0
              ],
              [
                10,
                -30
              ]
            ]
          }
        ],
        "expect": {
          "x": -20,
          "y": 0,
          "say": "Kéo rồi thả"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -20,
                0
              ],
              [
                0,
                55
              ],
              [
                100,
                0
              ],
              [
                0,
                -45
              ]
            ]
          }
        ],
        "expect": {
          "x": -20,
          "y": 0,
          "say": "Kéo rồi thả"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -20,
                0
              ],
              [
                0,
                20
              ],
              [
                40,
                0
              ],
              [
                0,
                -20
              ]
            ]
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "x": -20,
          "y": 0
        }
      }
    ]
  },
  "pen": true
});
