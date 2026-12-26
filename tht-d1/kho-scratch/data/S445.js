makeLesson("S445", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Việc",
        1
      ],
      [
        "set",
        "Bắt đầu",
        0
      ],
      [
        "set",
        "Cuối",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Nghỉ",
        0
      ],
      [
        "set",
        "Chỗ",
        0
      ],
      [
        "set",
        "Đã qua",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn việc"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Việc",
        [
          "+",
          [
            "mod",
            [
              "var",
              "Việc"
            ],
            3
          ],
          1
        ]
      ],
      [
        "say",
        [
          "item",
          [
            "var",
            "Việc"
          ],
          "Tên"
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Bắt đầu",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Bắt đầu"
            ],
            30
          ],
          240
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Thôi chọn"
      ],
      [
        "set",
        "Mới",
        [
          "item",
          [
            "var",
            "Việc"
          ],
          "Nơi"
        ]
      ],
      [
        "set",
        "Dài",
        [
          "item",
          [
            "var",
            "Việc"
          ],
          "Thời"
        ]
      ],
      [
        "set",
        "Chuyển",
        0
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Chỗ"
          ],
          0
        ],
        [
          [
            "if",
            [
              "not",
              [
                "=",
                [
                  "var",
                  "Chỗ"
                ],
                [
                  "var",
                  "Mới"
                ]
              ]
            ],
            [
              [
                "set",
                "Chuyển",
                15
              ]
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Bắt đầu"
          ],
          [
            "+",
            [
              "var",
              "Cuối"
            ],
            [
              "var",
              "Chuyển"
            ]
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Không đủ giờ"
          ],
          [
            "say",
            [
              "var",
              "Báo"
            ]
          ]
        ],
        [
          [
            "add",
            "Nghỉ",
            [
              "-",
              [
                "-",
                [
                  "var",
                  "Bắt đầu"
                ],
                [
                  "var",
                  "Cuối"
                ]
              ],
              [
                "var",
                "Chuyển"
              ]
            ]
          ],
          [
            "add",
            "Bận",
            [
              "+",
              [
                "var",
                "Dài"
              ],
              [
                "var",
                "Chuyển"
              ]
            ]
          ],
          [
            "set",
            "Cuối",
            [
              "+",
              [
                "var",
                "Bắt đầu"
              ],
              [
                "var",
                "Dài"
              ]
            ]
          ],
          [
            "set",
            "Đã qua",
            [
              "+",
              [
                "var",
                "Bận"
              ],
              [
                "var",
                "Nghỉ"
              ]
            ]
          ],
          [
            "set",
            "Chỗ",
            [
              "var",
              "Mới"
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "item",
                  [
                    "var",
                    "Việc"
                  ],
                  "Tên"
                ],
                " @ "
              ],
              [
                "var",
                "Bắt đầu"
              ]
            ],
            "Dãy"
          ],
          [
            "set",
            "Báo",
            "Đã thêm"
          ],
          [
            "say",
            [
              "var",
              "Báo"
            ]
          ],
          [
            "send",
            "Sổ"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Thôi chọn"
      ],
      [
        "say",
        ""
      ]
    ],
    [
      2,
      [
        "receive",
        "Sổ"
      ],
      [
        "say",
        [
          "join",
          "Bận ",
          [
            "var",
            "Bận"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Sổ"
      ],
      [
        "say",
        [
          "join",
          "Nghỉ ",
          [
            "var",
            "Nghỉ"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Việc",
    "Bắt đầu",
    "Cuối",
    "Bận",
    "Nghỉ",
    "Đã qua",
    "Chỗ",
    "Chuyển",
    "Mới",
    "Dài",
    "Báo"
  ],
  "lists": {
    "Tên": [
      "Đọc",
      "Vẽ",
      "Tập"
    ],
    "Thời": [
      30,
      45,
      60
    ],
    "Nơi": [
      1,
      2,
      1
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Chỗ",
    "Mới",
    "Dài",
    "Chuyển",
    "Báo"
  ],
  "bugs": [
    {
      "path": [
        3,
        6,
        2,
        0,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Chuyển",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Việc": 2,
    "Bắt đầu": 30,
    "Cuối": 30,
    "Bận": 30,
    "Nghỉ": 0,
    "Báo": "Không đủ giờ",
    "list": "Đọc @ 0"
  },
  "hint": "Đổi tuần:Thử chuyển chỗ mất 20 phút.",
  "positions": [
    [
      145,
      -90
    ],
    [
      -45,
      84
    ],
    [
      155,
      78
    ],
    [
      100,
      -25
    ],
    [
      -5,
      -95
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    24,
    24,
    26,
    64
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Phút tính từ 8:00. Bấm Sách chọn Đọc (30 phút, chỗ 1), Vẽ (45, chỗ 2), Tập (60, chỗ 1). Bấm Đồng hồ chỉnh phút bắt đầu theo bước 30. Bấm Bạn nhỏ thêm việc; phải đủ 15 phút để chuyển chỗ nếu khác nơi. Rô-bốt báo bận gồm làm và chuyển chỗ, Thẻ báo nghỉ thực. Bấm cờ xanh xóa lịch.",
    "call": "Hiện tổng giờ bận và khoảng nghỉ thật",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Việc": 2,
          "Bắt đầu": 30,
          "Cuối": 30,
          "Bận": 30,
          "Nghỉ": 0,
          "Báo": "Không đủ giờ",
          "list": "Đọc @ 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Cuối": 105,
          "Bận": 90,
          "Nghỉ": 15,
          "Báo": "Đã thêm",
          "list": "Đọc @ 0,Vẽ @ 60"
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
            "actor": 0
          }
        ],
        "expect": {
          "Cuối": 60,
          "Bận": 60,
          "Nghỉ": 0,
          "list": "Đọc @ 0,Đọc @ 30"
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
            "actor": 0
          }
        ],
        "expect": {
          "Cuối": 90,
          "Bận": 30,
          "Nghỉ": 60
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      175,
      205,
      157
    ]
  },
  "printCompact": true
});
