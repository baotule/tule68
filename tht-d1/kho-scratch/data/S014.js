makeLesson("S014", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -160,
        -45
      ],
      [
        "set",
        "Còn",
        280
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "until",
        [
          "hoặc",
          [
            "not",
            [
              "pressed"
            ]
          ],
          [
            "=",
            [
              "var",
              "Còn"
            ],
            0
          ]
        ],
        [
          [
            "add",
            "Còn",
            -20
          ],
          [
            "send",
            "Tiến"
          ],
          [
            "wait",
            0.3
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Tiến"
      ],
      [
        "dx",
        20
      ]
    ]
  ],
  "vars": [
    "Còn"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "dx",
        10
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Còn": 220,
    "x": -100
  },
  "hint": "Đổi cự ly: Dùng bước 10 và đổi số giảm tương ứng.",
  "positions": [
    [
      -160,
      -45
    ],
    [
      -120,
      40
    ],
    [
      120,
      40
    ],
    [
      0,
      -130
    ]
  ],
  "upright": true,
  "sizes": [
    31,
    28,
    70,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ nút Chạy: cứ mỗi nhịp xe tiến 20 bước. Thả là dừng ngay. Trạm tại x=120, xe từ x=-160; giữ tiếp từng đoạn, không vượt trạm. Biến Còn báo khoảng đường thiếu.",
    "call": "Biển báo khoảng cách còn thiếu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": -130,
              "actor": 3,
              "until": {
                "Còn": 220
              }
            }
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Còn": 220,
          "x": -100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Còn": 280,
          "x": -160
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": -130,
              "actor": 3,
              "until": {
                "Còn": 240
              }
            }
          },
          {
            "delay": 0.5
          },
          {
            "hold": {
              "x": 0,
              "y": -130,
              "actor": 3,
              "until": {
                "Còn": 180
              }
            }
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Còn": 180,
          "x": -60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": -130,
              "actor": 3,
              "until": {
                "Còn": 0
              }
            }
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Còn": 0,
          "x": 120
        }
      }
    ]
  }
});
