makeLesson("S028", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cao",
        85
      ],
      [
        "set",
        "Gặp",
        0
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Cao",
            [
              "-",
              125,
              [
                "var",
                "Cao"
              ]
            ]
          ],
          [
            "send",
            "Đặt"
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
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "together",
            "Bắt đầu"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Bắt đầu"
      ],
      [
        "set",
        "Gặp",
        0
      ],
      [
        "send",
        "Đặt"
      ],
      [
        "send",
        "Tâm"
      ],
      [
        "set",
        "Gặp",
        1
      ],
      [
        "say",
        "Giao điểm (0,0)"
      ],
      [
        "send",
        "Đổi làn"
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Đặt"
      ],
      [
        "go",
        -160,
        [
          "-",
          0,
          [
            "var",
            "Cao"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đặt"
      ],
      [
        "go",
        160,
        [
          "var",
          "Cao"
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Tâm"
      ],
      [
        "glide",
        0.8,
        0,
        0
      ]
    ],
    [
      1,
      [
        "receive",
        "Tâm"
      ],
      [
        "glide",
        0.8,
        0,
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Đổi làn"
      ],
      [
        "glide",
        0.8,
        160,
        [
          "var",
          "Cao"
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đổi làn"
      ],
      [
        "glide",
        0.8,
        -160,
        [
          "-",
          0,
          [
            "var",
            "Cao"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Cao",
    "Gặp",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        8,
        2
      ],
      "kind": "variable",
      "wrong": [
        "glide",
        0.8,
        160,
        [
          "-",
          0,
          [
            "var",
            "Cao"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cao": 85,
    "Gặp": 1,
    "x": 160,
    "y": 85,
    "other": -160,
    "otherY": -85
  },
  "hint": "Giao điểm mới:Đổi mốc sang x=20 rồi sửa hai đường tới đó.",
  "positions": [
    [
      -160,
      -85
    ],
    [
      160,
      85
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    55
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bướm chọn độ cao đối xứng 85 hoặc 40. Bấm Mốc cho cả hai bay chéo tới tâm; khi gặp tại tâm, đổi làn, Chim tới phải trên và Bướm tới trái dưới. Mốc xác nhận một giao điểm.",
    "call": "Ghi điểm hai đường cắt nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Cao": 85,
          "Gặp": 1,
          "x": 160,
          "y": 85,
          "other": -160,
          "otherY": -85
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Cao": 40,
          "Gặp": 1,
          "x": 160,
          "y": 40,
          "other": -160,
          "otherY": -40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.15
          },
          {
            "actor": 2
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Gặp": 1,
          "Bận": 0,
          "x": 160,
          "y": 85,
          "other": -160,
          "otherY": -85
        }
      }
    ]
  }
});
