makeLesson("S123", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đổi",
        0
      ],
      [
        "set",
        "Nhịp",
        0
      ],
      [
        "set",
        "Màu",
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Đổi",
        [
          "-",
          1,
          [
            "var",
            "Đổi"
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
        "Chạy"
      ]
    ],
    [
      1,
      [
        "receive",
        "Chạy"
      ],
      [
        "go",
        -120,
        0
      ],
      [
        "effect",
        "color",
        0
      ],
      [
        "set",
        "Màu",
        0
      ],
      [
        "set",
        "Nhịp",
        0
      ],
      [
        "repeat",
        4,
        [
          [
            "add",
            "Nhịp",
            1
          ],
          [
            "if",
            [
              "và",
              [
                "=",
                [
                  "var",
                  "Đổi"
                ],
                1
              ],
              [
                "=",
                [
                  "var",
                  "Nhịp"
                ],
                3
              ]
            ],
            [
              [
                "set",
                "Màu",
                80
              ],
              [
                "effect",
                "color",
                [
                  "var",
                  "Màu"
                ]
              ]
            ]
          ],
          [
            "dx",
            60
          ],
          [
            "wait",
            0.25
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Đổi",
    "Nhịp",
    "Màu"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        6,
        2,
        1,
        1,
        2
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Nhịp"
        ],
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đổi": 1,
    "Nhịp": 4,
    "Màu": 80,
    "other": 120,
    "otherColor": 80
  },
  "hint": "Đổi ở nhịp khác:Thử đổi khi Nhịp = 2.",
  "positions": [
    [
      -155,
      -100
    ],
    [
      0,
      0
    ],
    [
      155,
      -100
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    35,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bướm chọn có/không đổi màu; bấm Hoa bắt đầu bốn nhịp hình. Nốt nhạc đi 4 nấc, không đổi độ dài; nếu chọn đổi thì từ nhịp 3, đổi màu. Không phát nhạc.",
    "call": "Hai màu đánh dấu đoạn đổi tín hiệu",
    "alt": 4,
    "gestures": [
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
            "delay": 1.8
          }
        ],
        "expect": {
          "Đổi": 1,
          "Nhịp": 4,
          "Màu": 80,
          "other": 120,
          "otherColor": 80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Đổi": 0,
          "Nhịp": 4,
          "Màu": 0,
          "other": 120,
          "otherColor": 0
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
            "delay": 1.8
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Đổi": 0,
          "Nhịp": 4,
          "Màu": 0,
          "other": 120
        }
      }
    ]
  }
});
