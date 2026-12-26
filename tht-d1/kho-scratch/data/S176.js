makeLesson("S176", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Rộng",
        80
      ],
      [
        "set",
        "Giữa",
        -60
      ],
      [
        "up"
      ],
      [
        "clear"
      ],
      [
        "go",
        -100,
        55
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Rộng",
        [
          "+",
          80,
          [
            "mod",
            [
              "-",
              [
                "+",
                [
                  "var",
                  "Rộng"
                ],
                40
              ],
              80
            ],
            120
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
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "up"
      ],
      [
        "clear"
      ],
      [
        "go",
        -100,
        55
      ],
      [
        "dir",
        90
      ],
      [
        "width",
        4
      ],
      [
        "down"
      ],
      [
        "move",
        [
          "var",
          "Rộng"
        ]
      ],
      [
        "up"
      ],
      [
        "turn",
        180
      ],
      [
        "move",
        [
          "/",
          [
            "var",
            "Rộng"
          ],
          2
        ]
      ],
      [
        "set",
        "Giữa",
        [
          "pos"
        ]
      ],
      [
        "dir",
        180
      ],
      [
        "down"
      ],
      [
        "move",
        100
      ],
      [
        "up"
      ],
      [
        "say",
        [
          "join",
          "Giữa x=",
          [
            "var",
            "Giữa"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Rộng",
    "Giữa"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        11
      ],
      "kind": "variable",
      "wrong": [
        "move",
        [
          "var",
          "Rộng"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Rộng": 80,
    "Giữa": -60,
    "x": -60,
    "y": -45,
    "lines": 2
  },
  "hint": "Cỡ mới:Thay bước đổi 40 bằng 20.",
  "positions": [
    [
      -100,
      55
    ],
    [
      -150,
      -100
    ],
    [
      125,
      85
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    30,
    32
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để đổi chiều rộng 80,120,160. Bấm Bạn nhỏ: Bút vẽ ngang từ x=-100, quay về đúng trung điểm bằng Rộng/2, rồi vẽ thân xuống. Cờ xanh xóa.",
    "call": "Thân chữ T chia đôi thanh ngang",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Rộng": 80,
          "Giữa": -60,
          "x": -60,
          "y": -45,
          "lines": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Rộng": 120,
          "Giữa": -40,
          "x": -40,
          "y": -45,
          "lines": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Rộng": 160,
          "Giữa": -20,
          "x": -20,
          "y": -45,
          "lines": 2
        }
      }
    ]
  },
  "pen": true
});
