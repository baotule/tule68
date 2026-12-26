makeLesson("S436", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tỉ lệ",
        2
      ],
      [
        "set",
        "Ngang",
        0
      ],
      [
        "set",
        "Dọc",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "clear"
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
            "Tỉ lệ",
            [
              "+",
              2,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Tỉ lệ"
                  ],
                  1
                ],
                3
              ]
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
            "Bận",
            1
          ],
          [
            "send",
            "Vẽ"
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Vẽ"
      ],
      [
        "set",
        "Ô ngang",
        [
          "/",
          24,
          [
            "var",
            "Tỉ lệ"
          ]
        ]
      ],
      [
        "set",
        "Ô dọc",
        [
          "/",
          36,
          [
            "var",
            "Tỉ lệ"
          ]
        ]
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -70,
        -80
      ],
      [
        "dir",
        90
      ],
      [
        "penColor",
        "#246c80"
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "repeat",
        2,
        [
          [
            "move",
            [
              "×",
              10,
              [
                "var",
                "Ô ngang"
              ]
            ]
          ],
          [
            "turn",
            -90
          ],
          [
            "move",
            [
              "×",
              10,
              [
                "var",
                "Ô dọc"
              ]
            ]
          ],
          [
            "turn",
            -90
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "set",
        "Ngang",
        [
          "×",
          [
            "var",
            "Ô ngang"
          ],
          [
            "var",
            "Tỉ lệ"
          ]
        ]
      ],
      [
        "set",
        "Dọc",
        [
          "×",
          [
            "var",
            "Ô dọc"
          ],
          [
            "var",
            "Tỉ lệ"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Vẽ"
      ],
      [
        "say",
        "Sân 24 × 36 m"
      ]
    ]
  ],
  "vars": [
    "Tỉ lệ",
    "Ngang",
    "Dọc",
    "Ô ngang",
    "Ô dọc",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Ô ngang",
        24
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tỉ lệ": 2,
    "Ô ngang": 12,
    "Ô dọc": 18,
    "Ngang": 24,
    "Dọc": 36,
    "penLength": 600
  },
  "hint": "Sân nhỏ hơn:Thay 24 và 36 bằng 12 và 18, so số ô.",
  "positions": [
    [
      -170,
      -115
    ],
    [
      170,
      -115
    ],
    [
      0,
      115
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
    40,
    35
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Sân thật rộng 24 m, dài 36 m. Bấm Bạn nhỏ đổi tỉ lệ 2/3/4 mét mỗi ô. Bấm Rô-bốt vẽ hình chữ nhật, mỗi ô trên giấy 10 bước. Thước ghi số ô ngang và dọc; nhân lại hai cạnh để đối chiếu. Chỉ đổi tỉ lệ khi đã vẽ xong.",
    "call": "Đối chiếu kích thước vẽ với sân thật",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Tỉ lệ": 2,
          "Ô ngang": 12,
          "Ô dọc": 18,
          "Ngang": 24,
          "Dọc": 36,
          "penLength": 600
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Tỉ lệ": 3,
          "Ô ngang": 8,
          "Ô dọc": 12,
          "penLength": 400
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
            "actor": 1
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Tỉ lệ": 4,
          "Ô ngang": 6,
          "Ô dọc": 9,
          "penLength": 300
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
