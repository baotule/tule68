makeLesson("S173", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cao",
        40
      ],
      [
        "go",
        0,
        40
      ]
    ],
    [
      2,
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
        "set",
        "Cao",
        [
          "math",
          "abs",
          [
            "height"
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
        "send",
        "Sóng"
      ]
    ],
    [
      0,
      [
        "receive",
        "Sóng"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -160,
        0
      ],
      [
        "set",
        "Góc",
        0
      ],
      [
        "down"
      ],
      [
        "repeat",
        16,
        [
          [
            "add",
            "Góc",
            45
          ],
          [
            "go",
            [
              "+",
              [
                "pos"
              ],
              20
            ],
            [
              "×",
              [
                "var",
                "Cao"
              ],
              [
                "math",
                "sin",
                [
                  "var",
                  "Góc"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Cao",
    "Góc"
  ],
  "lists": {},
  "hiddenVars": [
    "Góc"
  ],
  "bugs": [
    {
      "path": [
        3,
        7,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "+",
          [
            "pos"
          ],
          20
        ],
        [
          "math",
          "abs",
          [
            "×",
            [
              "var",
              "Cao"
            ],
            [
              "math",
              "sin",
              [
                "var",
                "Góc"
              ]
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cao": 60,
    "lines": 16,
    "minY": -60,
    "maxY": 60,
    "x": 160,
    "y": 0
  },
  "hint": "Một sóng:Thử lặp 8 đoạn với cùng quy tắc.",
  "positions": [
    [
      -160,
      0
    ],
    [
      175,
      -125
    ],
    [
      0,
      40
    ]
  ],
  "upright": true,
  "sizes": [
    10,
    26,
    75
  ],
  "layers": [
    4,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Phao lên xuống, lấy độ cao y (lấy trị tuyệt đối nếu dưới mặt nước) làm biên độ. Bấm Cá để vẽ hai sóng: góc từ 0 đến 720°, mỗi 45° tiến 20 bước; y bằng Cao×sin(góc), đầu và cuối ngang mặt nước. Mỗi lần bấm Cá xóa nét trước rồi vẽ lại. Cờ xanh đưa Phao về cao 40.",
    "call": "Hai đầu sóng ngang phao",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                40
              ],
              [
                0,
                50
              ],
              [
                0,
                60
              ]
            ],
            "startActor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Cao": 60,
          "lines": 16,
          "minY": -60,
          "maxY": 60,
          "x": 160,
          "y": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Cao": 40,
          "lines": 16,
          "minY": -40,
          "maxY": 40,
          "x": 160,
          "y": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                40
              ],
              [
                0,
                25
              ],
              [
                0,
                10
              ]
            ],
            "startActor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Cao": 10,
          "lines": 16,
          "minY": -10,
          "maxY": 10,
          "x": 160,
          "y": 0
        }
      }
    ]
  },
  "pen": true
});
