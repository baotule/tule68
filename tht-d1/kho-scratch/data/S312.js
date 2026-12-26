makeLesson("S312", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -100,
        -30
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "go",
                [
                  "mx"
                ],
                -30
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Màu",
        [
          "random",
          0,
          1
        ]
      ],
      [
        "show"
      ],
      [
        "waitFor",
        [
          "touch",
          "Giỏ sao"
        ]
      ],
      [
        "if",
        [
          "var",
          "Màu"
        ],
        [
          [
            "hide"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Màu"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        5
      ],
      "kind": "condition",
      "wrong": [
        "if",
        [
          "not",
          [
            "var",
            "Màu"
          ]
        ],
        [
          [
            "hide"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Màu": 1,
    "x": 50,
    "y": -30,
    "thirdVisible": 0
  },
  "hint": "Đảo màu:Thêm không phải Màu.",
  "positions": [
    [
      -100,
      -30
    ],
    [
      115,
      65
    ],
    [
      50,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    48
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
    "guide": "Máy chọn ngẫu nhiên Màu 1 (chín) hoặc 0 (xanh) khi bấm cờ xanh. Giữ chuột kéo Giỏ ngang dưới Quả. Quả chín biến mất vào giỏ khi Giỏ chạm; quả xanh vẫn ở ngoài. Cờ xanh thử lượt mới.",
    "call": "Giỏ chỉ giữ quả chín",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "flagUntil": {
              "var": "Màu",
              "value": 1
            }
          },
          {
            "drag": [
              [
                -100,
                -30
              ],
              [
                -40,
                -30
              ],
              [
                50,
                -30
              ]
            ]
          }
        ],
        "expect": {
          "Màu": 1,
          "x": 50,
          "y": -30,
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "flagUntil": {
              "var": "Màu",
              "value": 0
            }
          },
          {
            "drag": [
              [
                -100,
                -30
              ],
              [
                -40,
                -30
              ],
              [
                50,
                -30
              ]
            ]
          }
        ],
        "expect": {
          "Màu": 0,
          "x": 50,
          "y": -30,
          "thirdVisible": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "flagUntil": {
              "var": "Màu",
              "value": 1
            }
          },
          {
            "drag": [
              [
                -100,
                -30
              ],
              [
                -80,
                -30
              ],
              [
                -65,
                -30
              ]
            ]
          }
        ],
        "expect": {
          "Màu": 1,
          "x": -65,
          "y": -30,
          "thirdVisible": 1
        }
      }
    ]
  }
});
