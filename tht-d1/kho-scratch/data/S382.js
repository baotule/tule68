makeLesson("S382", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Thẻ",
        0
      ],
      [
        "set",
        "Còn",
        0
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "set",
        "Tăng",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "go",
        -180,
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Thẻ"
          ],
          0
        ],
        [
          [
            "set",
            "Thẻ",
            1
          ],
          [
            "set",
            "Còn",
            3
          ],
          [
            "say",
            "+10 ×3"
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
            "Chuyến"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Chuyến"
      ],
      [
        "go",
        -180,
        0
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "set",
        "Tăng",
        0
      ],
      [
        "repeat",
        6,
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Còn"
              ],
              0
            ],
            [
              [
                "dx",
                30
              ],
              [
                "add",
                "Còn",
                -1
              ],
              [
                "add",
                "Tăng",
                10
              ]
            ],
            [
              [
                "dx",
                20
              ]
            ]
          ],
          [
            "add",
            "Bước",
            1
          ],
          [
            "wait",
            0.35
          ]
        ]
      ],
      [
        "set",
        "Thẻ",
        0
      ],
      [
        "set",
        "Còn",
        0
      ],
      [
        "set",
        "Bận",
        0
      ]
    ]
  ],
  "vars": [
    "Thẻ",
    "Còn",
    "Bước",
    "Tăng",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Còn",
        6
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Thẻ": 0,
    "Còn": 0,
    "Bước": 6,
    "Tăng": 30,
    "other": -30
  },
  "hint": "Thời hạn khác:Thử thẻ hai bước, đi thêm 15 mỗi bước.",
  "positions": [
    [
      -40,
      -105
    ],
    [
      -180,
      0
    ],
    [
      175,
      -105
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    60
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để nhặt tăng tốc trước hoặc trong chuyến. Chỉ có hiệu lực đúng 3 bước tiếp theo. Bấm Chạy: Thỏ đi 6 bước, mỗi bước 20, nếu Còn>0 đi 30 rồi giảm Còn. Tăng ghi thêm 10 cho mỗi bước tăng tốc. Thẻ đã nhặt trong chuyến không cộng dồn.",
    "call": "Hiện quãng đường tăng thêm nhờ thẻ",
    "alt": 4,
    "gestures": [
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
            "delay": 3
          }
        ],
        "expect": {
          "Thẻ": 0,
          "Còn": 0,
          "Bước": 6,
          "Tăng": 30,
          "other": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Bước": 6,
          "Tăng": 0,
          "other": -60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "waitVar": {
              "Bước": 2
            }
          },
          {
            "actor": 0
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Bước": 6,
          "Tăng": 30,
          "other": -30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Bước": 6,
          "Tăng": 30,
          "other": -30
        }
      }
    ]
  }
});
