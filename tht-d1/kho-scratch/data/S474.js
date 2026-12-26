makeLesson("S474", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Bước",
        10
      ],
      [
        "set",
        "Khoảng",
        80
      ],
      [
        "send",
        "Về"
      ]
    ],
    [
      0,
      [
        "receive",
        "Về"
      ],
      [
        "go",
        -40,
        25
      ],
      [
        "set",
        "Nhịp",
        0
      ]
    ],
    [
      1,
      [
        "receive",
        "Về"
      ],
      [
        "go",
        40,
        25
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Bước",
        [
          "+",
          10,
          [
            "mod",
            [
              "var",
              "Bước"
            ],
            30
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
        "send",
        "Về"
      ],
      [
        "repeat",
        3,
        [
          [
            "send",
            "Đi"
          ],
          [
            "add",
            "Nhịp",
            1
          ],
          [
            "set",
            "Khoảng",
            [
              "-",
              [
                "ofX",
                "x position",
                "Rùa"
              ],
              [
                "ofX",
                "x position",
                "Thỏ"
              ]
            ]
          ],
          [
            "wait",
            0.25
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đi"
      ],
      [
        "dx",
        [
          "×",
          -1,
          [
            "var",
            "Bước"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đi"
      ],
      [
        "dx",
        [
          "var",
          "Bước"
        ]
      ]
    ]
  ],
  "vars": [
    "Bước",
    "Khoảng",
    "Nhịp"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        5,
        2
      ],
      "kind": "variable",
      "wrong": [
        "dx",
        [
          "var",
          "Bước"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 10,
    "Khoảng": 140,
    "Nhịp": 3,
    "x": -70,
    "other": 70
  },
  "hint": "Đổi nhịp:Thử 4 nhịp và tìm nhịp đầu cách ít nhất 160.",
  "positions": [
    [
      -40,
      25
    ],
    [
      40,
      25
    ],
    [
      0,
      -95
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    68
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thỏ chọn tốc độ 10,20,30 bước mỗi nhịp. Bấm Cờ: hai bạn từ hai phía cờ x=-40 và x=40, chạy xa nhau đúng 3 nhịp. Cờ đo khoảng cách thật từ hai tọa độ x sau mỗi nhịp; quan sát khoảng cách sau từng nhịp. Cờ xanh đặt lại.",
    "call": "Hiện nhịp đầu đủ xa nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Bước": 10,
          "Khoảng": 140,
          "Nhịp": 3,
          "x": -70,
          "other": 70
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Bước": 20,
          "Khoảng": 200,
          "Nhịp": 3,
          "x": -100,
          "other": 100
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
            "actor": 2
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Bước": 30,
          "Khoảng": 260,
          "Nhịp": 3,
          "x": -130,
          "other": 130
        }
      }
    ]
  }
});
