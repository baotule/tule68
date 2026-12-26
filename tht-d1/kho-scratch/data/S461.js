makeLesson("S461", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "In",
        5
      ],
      [
        "set",
        "Hôm",
        5
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "add",
        "Hôm",
        1
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "In"
          ],
          [
            "var",
            "Hôm"
          ]
        ],
        [
          [
            "send",
            "Mở"
          ]
        ],
        [
          [
            "say",
            [
              "join",
              "Vào ngày ",
              [
                "var",
                "In"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Mở"
      ],
      [
        "say",
        "Hợp lệ"
      ]
    ]
  ],
  "vars": [
    "In",
    "Hôm"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Hôm",
        6
      ]
    }
  ],
  "count": 1,
  "tests": {
    "In": 5,
    "Hôm": 5,
    "say": "Hợp lệ",
    "x": -40,
    "startX": -40,
    "other": 70
  },
  "hint": "Lệch một ngày:Đổi ngày tham quan ban đầu từ 5 thành 6.",
  "positions": [
    [
      -40,
      0
    ],
    [
      70,
      20
    ],
    [
      -120,
      30
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40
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
    "guide": "Cờ xanh: ngày in và ngày tham quan đều là 5. Bấm Bạn nhỏ để đổi ngày tham quan thêm 1; bấm Vé A để so ngày. Khóa báo hợp lệ khi trùng, vé nhắc ngày được vào khi lệch.",
    "call": "In dấu hợp lệ hoặc nhắc ngày được vào",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "In": 5,
          "Hôm": 5,
          "say": "Hợp lệ",
          "x": -40,
          "startX": -40,
          "other": 70
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "In": 5,
          "Hôm": 6,
          "say": "Vào ngày 5",
          "x": -40,
          "startX": -40,
          "other": 70
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "In": 5,
          "Hôm": 7,
          "say": "Vào ngày 5",
          "x": -40,
          "startX": -40,
          "other": 70
        }
      }
    ]
  }
});
