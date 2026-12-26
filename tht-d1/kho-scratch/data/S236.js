makeLesson("S236", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Trái",
        6
      ],
      [
        "set",
        "Phải",
        2
      ],
      [
        "set",
        "Đã chuyển",
        0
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
            "Trái",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Trái"
                ],
                1
              ],
              9
            ]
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
            "Phải",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Phải"
                ],
                1
              ],
              9
            ]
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
            "Chạy lượt"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Chạy lượt"
      ],
      [
        "set",
        "Đã chuyển",
        0
      ],
      [
        "until",
        [
          "<",
          [
            "math",
            "abs",
            [
              "-",
              [
                "var",
                "Trái"
              ],
              [
                "var",
                "Phải"
              ]
            ]
          ],
          2
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Trái"
              ],
              [
                "var",
                "Phải"
              ]
            ],
            [
              [
                "send",
                "Sang phải"
              ],
              [
                "add",
                "Trái",
                -1
              ],
              [
                "add",
                "Phải",
                1
              ]
            ],
            [
              [
                "send",
                "Sang trái"
              ],
              [
                "add",
                "Phải",
                -1
              ],
              [
                "add",
                "Trái",
                1
              ]
            ]
          ],
          [
            "add",
            "Đã chuyển",
            1
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "send",
        "Đủ"
      ]
    ],
    [
      3,
      [
        "receive",
        "Sang phải"
      ],
      [
        "go",
        -135,
        70
      ],
      [
        "glide",
        0.35,
        135,
        70
      ],
      [
        "go",
        0,
        95
      ]
    ],
    [
      3,
      [
        "receive",
        "Sang trái"
      ],
      [
        "go",
        135,
        70
      ],
      [
        "glide",
        0.35,
        -135,
        70
      ],
      [
        "go",
        0,
        95
      ]
    ],
    [
      0,
      [
        "receive",
        "Đủ"
      ],
      [
        "say",
        [
          "join",
          "Phần: ",
          [
            "var",
            "Trái"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đủ"
      ],
      [
        "say",
        [
          "join",
          "Phần: ",
          [
            "var",
            "Phải"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trái",
    "Phải",
    "Đã chuyển",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        4,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "math",
          "abs",
          [
            "-",
            [
              "var",
              "Trái"
            ],
            [
              "var",
              "Phải"
            ]
          ]
        ],
        4
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trái": 4,
    "Phải": 4,
    "Đã chuyển": 2,
    "Bận": 0
  },
  "hint": "Thêm bạn:Thử chia tổng thành ba phần.",
  "positions": [
    [
      -135,
      5
    ],
    [
      135,
      5
    ],
    [
      0,
      -125
    ],
    [
      0,
      95
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    32,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm từng bạn chọn số bánh từ 0 đến 8 (ban đầu trái 6, phải 2). Bấm Thẻ số để chia lại: mỗi lần chỉ chuyển một bánh từ bên nhiều tới bên ít; Bánh lướt thật giữa hai bạn. Dừng khi lệch tối đa 1, không làm mất bánh.",
    "call": "Hai phần lệch nhiều nhất một chiếc",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Trái": 4,
          "Phải": 4,
          "Đã chuyển": 2,
          "Bận": 0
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
          }
        ],
        "expect": {
          "Trái": 5,
          "Phải": 4,
          "Đã chuyển": 2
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
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 1.3
          }
        ],
        "expect": {
          "Trái": 1,
          "Phải": 1,
          "Đã chuyển": 1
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
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Trái": 6,
          "Phải": 6,
          "Đã chuyển": 0
        }
      }
    ]
  },
  "printCompact": true
});
