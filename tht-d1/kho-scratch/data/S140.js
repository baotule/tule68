makeLesson("S140", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Gõ",
        0
      ],
      [
        "set",
        "Khoảng",
        0
      ],
      [
        "set",
        "Nhịp",
        0
      ],
      [
        "set",
        "Tốc độ",
        0
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Lệch",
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
            "either",
            [
              "=",
              [
                "var",
                "Gõ"
              ],
              1
            ],
            [
              [
                "set",
                "Khoảng",
                [
                  "/",
                  [
                    "round",
                    [
                      "×",
                      10,
                      [
                        "timer"
                      ]
                    ]
                  ],
                  10
                ]
              ],
              [
                "either",
                [
                  "<",
                  [
                    "timer"
                  ],
                  0.8
                ],
                [
                  [
                    "set",
                    "Nhịp",
                    0.6
                  ]
                ],
                [
                  [
                    "set",
                    "Nhịp",
                    1.2
                  ]
                ]
              ],
              [
                "set",
                "Tốc độ",
                [
                  "round",
                  [
                    "/",
                    280,
                    [
                      "var",
                      "Nhịp"
                    ]
                  ]
                ]
              ],
              [
                "set",
                "Bận",
                1
              ],
              [
                "set",
                "Gõ",
                2
              ],
              [
                "send",
                "Chạy"
              ],
              [
                "set",
                "Bận",
                0
              ]
            ],
            [
              [
                "set",
                "Gõ",
                1
              ],
              [
                "set",
                "Đến",
                0
              ],
              [
                "set",
                "Lệch",
                0
              ],
              [
                "reset"
              ],
              [
                "say",
                "Gõ lần nữa!"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -140,
        0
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
        -140,
        0
      ],
      [
        "set",
        "Bắt đầu",
        [
          "timer"
        ]
      ],
      [
        "glide",
        [
          "var",
          "Nhịp"
        ],
        140,
        0
      ],
      [
        "set",
        "Lệch",
        [
          "/",
          [
            "round",
            [
              "×",
              10,
              [
                "math",
                "abs",
                [
                  "-",
                  [
                    "-",
                    [
                      "timer"
                    ],
                    [
                      "var",
                      "Bắt đầu"
                    ]
                  ],
                  [
                    "var",
                    "Nhịp"
                  ]
                ]
              ]
            ]
          ],
          10
        ]
      ],
      [
        "set",
        "Đến",
        1
      ],
      [
        "say",
        "Đến vạch"
      ]
    ],
    [
      3,
      [
        "receive",
        "Chạy"
      ],
      [
        "say",
        [
          "join",
          "Nhịp ",
          [
            "var",
            "Nhịp"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Gõ",
    "Khoảng",
    "Nhịp",
    "Tốc độ",
    "Đến",
    "Lệch",
    "Bận",
    "Bắt đầu"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận",
    "Bắt đầu"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        0,
        2,
        1,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Nhịp",
        1.2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gõ": 2,
    "Nhịp": 0.6,
    "Tốc độ": 467,
    "Đến": 1,
    "other": 140,
    "Bận": 0
  },
  "hint": "Vạch xa:Rộng thêm đường và tính lại tốc độ theo độ dài.",
  "positions": [
    [
      -170,
      -115
    ],
    [
      -140,
      0
    ],
    [
      140,
      0
    ],
    [
      0,
      -120
    ]
  ],
  "upright": true,
  "sizes": [
    35,
    27,
    90,
    100
  ],
  "layers": [
    3,
    4,
    1,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Gõ Chuông lần 1 để bắt đầu đo, gõ lần 2 sau khoảng nghỉ. Khoảng dưới 0,8 giây chọn nhịp nhanh 0,6 giây, từ 0,8 trở lên nhịp chậm 1,2 giây. Thỏ chạy 280 bước đến vạch theo nhịp đã chọn; Lệch là sai số thời gian chạy so với nhịp (làm tròn 0,1 giây). Gõ lại bắt đầu lượt mới. Chỉ có tín hiệu hình.",
    "call": "Đo chênh lệch thời gian chạy so với nhịp ánh sáng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.12
          },
          {
            "actor": 0
          },
          {
            "delay": 1.6
          }
        ],
        "expect": {
          "Gõ": 2,
          "Nhịp": 0.6,
          "Tốc độ": 467,
          "Đến": 1,
          "other": 140,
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
            "delay": 1.05
          },
          {
            "actor": 0
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Gõ": 2,
          "Nhịp": 1.2,
          "Tốc độ": 233,
          "Đến": 1,
          "other": 140,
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
            "delay": 0.12
          },
          {
            "actor": 0
          },
          {
            "delay": 1.5
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Gõ": 1,
          "Đến": 0,
          "Lệch": 0
        }
      }
    ]
  },
  "varPositions": {
    "Gõ": [
      6,
      6
    ],
    "Khoảng": [
      135,
      6
    ],
    "Nhịp": [
      290,
      6
    ],
    "Tốc độ": [
      6,
      34
    ],
    "Đến": [
      160,
      34
    ],
    "Lệch": [
      290,
      34
    ]
  },
  "printCompact": true
});
