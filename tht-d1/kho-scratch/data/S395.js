makeLesson("S395", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Kiếm",
        0
      ],
      [
        "set",
        "Tiêu",
        0
      ],
      [
        "set",
        "Còn",
        0
      ],
      [
        "set",
        "Giây",
        30
      ],
      [
        "set",
        "Thêm",
        0
      ],
      [
        "set",
        "Tầng",
        1
      ],
      [
        "set",
        "Báo",
        "Kiếm ngọc"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "wait",
            1
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Giây"
              ],
              0
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Tầng"
                  ],
                  1
                ],
                [
                  [
                    "add",
                    "Giây",
                    -1
                  ]
                ]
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
          "<",
          [
            "var",
            "Kiếm"
          ],
          6
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Tầng"
              ],
              1
            ],
            [
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Giây"
                  ],
                  0
                ],
                [
                  [
                    "add",
                    "Kiếm",
                    1
                  ],
                  [
                    "add",
                    "Còn",
                    1
                  ],
                  [
                    "send",
                    "Sổ"
                  ]
                ]
              ]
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
        "either",
        [
          ">",
          [
            "var",
            "Còn"
          ],
          1
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Tầng"
              ],
              1
            ],
            [
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Giây"
                  ],
                  0
                ],
                [
                  [
                    "add",
                    "Còn",
                    -2
                  ],
                  [
                    "add",
                    "Tiêu",
                    2
                  ],
                  [
                    "add",
                    "Giây",
                    5
                  ],
                  [
                    "add",
                    "Thêm",
                    5
                  ],
                  [
                    "set",
                    "Báo",
                    "Thêm giờ"
                  ],
                  [
                    "send",
                    "Sổ"
                  ]
                ]
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Thiếu ngọc"
          ],
          [
            "say",
            [
              "var",
              "Báo"
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Còn"
          ],
          3
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Tầng"
              ],
              1
            ],
            [
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Giây"
                  ],
                  0
                ],
                [
                  [
                    "add",
                    "Còn",
                    -4
                  ],
                  [
                    "add",
                    "Tiêu",
                    4
                  ],
                  [
                    "set",
                    "Tầng",
                    2
                  ],
                  [
                    "set",
                    "Báo",
                    "Sang tầng"
                  ],
                  [
                    "say",
                    "Sang tầng"
                  ],
                  [
                    "send",
                    "Sổ"
                  ]
                ]
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Thiếu phí"
          ],
          [
            "say",
            [
              "var",
              "Báo"
            ]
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
        "wipe",
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "Kiếm: ",
          [
            "var",
            "Kiếm"
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "Tiêu: ",
          [
            "var",
            "Tiêu"
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "Còn: ",
          [
            "var",
            "Còn"
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "Thêm: ",
          [
            "var",
            "Thêm"
          ]
        ],
        "Dãy"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          "Tầng ",
          [
            "var",
            "Tầng"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Kiếm",
    "Tiêu",
    "Còn",
    "Giây",
    "Thêm",
    "Tầng",
    "Báo"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Báo"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        0,
        2,
        0,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Tiêu",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Kiếm": 6,
    "Tiêu": 6,
    "Còn": 0,
    "Thêm": 5,
    "Tầng": 2,
    "list": "Kiếm: 6,Tiêu: 6,Còn: 0,Thêm: 5"
  },
  "hint": "Cửa khó hơn:Thử phí 5 ngọc và chọn chiến lược.",
  "positions": [
    [
      165,
      10
    ],
    [
      -35,
      55
    ],
    [
      -20,
      -110
    ],
    [
      125,
      85
    ],
    [
      145,
      -90
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    31,
    30,
    24,
    70
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Ngọc kiếm từng viên, tối đa 6. Đồng hồ đổi 2 ngọc lấy thêm 5 giây; Vé A cần 4 ngọc để sang tầng 2 khi thời gian còn. Rô-bốt báo sổ, nghe bằng chữ. Cân nhắc tiêu hay giữ: bảng tách Kiếm, Tiêu, Còn và Thêm.",
    "call": "Bảng cuối tách ngọc kiếm và ngọc tiêu",
    "alt": 4,
    "gestures": [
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
          "Kiếm": 6,
          "Tiêu": 6,
          "Còn": 0,
          "Thêm": 5,
          "Tầng": 2,
          "list": "Kiếm: 6,Tiêu: 6,Còn: 0,Thêm: 5"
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
            "actor": 4
          }
        ],
        "expect": {
          "Kiếm": 2,
          "Tiêu": 0,
          "Còn": 2,
          "Thêm": 0,
          "Tầng": 1,
          "Báo": "Thiếu phí"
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
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Kiếm": 6,
          "Tiêu": 4,
          "Còn": 2,
          "Thêm": 10,
          "Tầng": 1,
          "Báo": "Thiếu phí"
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
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Kiếm": 4,
          "Tiêu": 4,
          "Còn": 0,
          "Tầng": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "waitVar": {
              "Giây": 29
            }
          }
        ],
        "expect": {
          "Giây": 29,
          "Tầng": 1,
          "Kiếm": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      5,
      180,
      140,
      160
    ]
  },
  "printCompact": true,
  "varPositions": {
    "Kiếm": [
      6,
      6
    ],
    "Tiêu": [
      120,
      6
    ],
    "Còn": [
      237,
      6
    ],
    "Giây": [
      6,
      34
    ],
    "Thêm": [
      120,
      34
    ],
    "Tầng": [
      237,
      34
    ]
  }
});
