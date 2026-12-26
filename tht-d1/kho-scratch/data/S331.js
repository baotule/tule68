makeLesson("S331", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Chia",
        2
      ],
      [
        "set",
        "Đầu",
        0
      ],
      [
        "set",
        "Thiếu",
        0
      ],
      [
        "set",
        "Cặp",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn 4"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Chia",
        [
          "+",
          2,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Chia"
              ],
              1
            ],
            3
          ]
        ]
      ],
      [
        "set",
        "Đầu",
        0
      ],
      [
        "set",
        "Thiếu",
        0
      ],
      [
        "set",
        "Cặp",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn 4"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Đầu",
        [
          "mod",
          4,
          [
            "var",
            "Chia"
          ]
        ]
      ],
      [
        "set",
        "Thiếu",
        1
      ],
      [
        "set",
        "Cặp",
        0
      ],
      [
        "set",
        "Báo",
        "Tìm bạn"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Bạn",
        7
      ],
      [
        "send",
        "So"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Bạn",
        10
      ],
      [
        "send",
        "So"
      ]
    ],
    [
      0,
      [
        "receive",
        "So"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Thiếu"
          ],
          1
        ],
        [
          [
            "either",
            [
              "=",
              [
                "mod",
                [
                  "var",
                  "Bạn"
                ],
                [
                  "var",
                  "Chia"
                ]
              ],
              [
                "var",
                "Đầu"
              ]
            ],
            [
              [
                "set",
                "Thiếu",
                0
              ],
              [
                "set",
                "Cặp",
                1
              ],
              [
                "set",
                "Báo",
                "Cùng dư"
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Khác dư"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chia",
    "Đầu",
    "Thiếu",
    "Cặp",
    "Báo",
    "Bạn"
  ],
  "lists": {},
  "hiddenVars": [
    "Bạn"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        0,
        1
      ],
      "kind": "variable",
      "wrong": [
        "=",
        [
          "var",
          "Bạn"
        ],
        4
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chia": 2,
    "Đầu": 0,
    "Thiếu": 0,
    "Cặp": 1,
    "Báo": "Cùng dư"
  },
  "hint": "Thử thẻ mới:Thêm thẻ 16 để luyện chia 4.",
  "positions": [
    [
      -180,
      -120
    ],
    [
      180,
      -112
    ],
    [
      -125,
      0
    ],
    [
      0,
      0
    ],
    [
      125,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    65,
    65,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cáo chọn số chia 2, 3 hoặc 4. Bấm thẻ 4 làm gốc, rồi chọn thẻ 7 hoặc 10: nếu phần dư bằng nhau, Cặp=1. Màn hình hiện phần dư gốc và Thiếu=1 nếu chưa có bạn. Đổi số chia đặt lại.",
    "call": "Hiện từng nhóm dư còn thiếu bạn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Chia": 2,
          "Đầu": 0,
          "Thiếu": 0,
          "Cặp": 1,
          "Báo": "Cùng dư"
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
            "actor": 3
          }
        ],
        "expect": {
          "Chia": 3,
          "Đầu": 1,
          "Thiếu": 0,
          "Cặp": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Chia": 4,
          "Đầu": 0,
          "Thiếu": 1,
          "Cặp": 0,
          "Báo": "Khác dư"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          }
        ],
        "expect": {
          "Cặp": 0,
          "Thiếu": 0,
          "Báo": "Chọn 4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Chia": 3,
          "Cặp": 0,
          "Thiếu": 0
        }
      }
    ]
  }
});
