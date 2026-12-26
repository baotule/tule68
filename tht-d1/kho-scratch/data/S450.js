makeLesson("S450", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      3,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        0
      ],
      [
        "set",
        "Trắng",
        0
      ],
      [
        "set",
        "Đã bỏ",
        0
      ],
      [
        "set",
        "Hợp lệ",
        0
      ],
      [
        "set",
        "% A",
        0
      ],
      [
        "set",
        "% B",
        0
      ],
      [
        "set",
        "Còn",
        6
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "clear"
      ],
      [
        "send",
        "Hiện"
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
          "<",
          [
            "var",
            "Đã bỏ"
          ],
          6
        ],
        [
          [
            "add",
            "A",
            1
          ],
          [
            "send",
            "Phiếu"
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
            "Đã bỏ"
          ],
          6
        ],
        [
          [
            "add",
            "B",
            1
          ],
          [
            "send",
            "Phiếu"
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
        "if",
        [
          "<",
          [
            "var",
            "Đã bỏ"
          ],
          6
        ],
        [
          [
            "add",
            "Trắng",
            1
          ],
          [
            "send",
            "Phiếu"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Phiếu"
      ],
      [
        "set",
        "Đã bỏ",
        [
          "+",
          [
            "+",
            [
              "var",
              "A"
            ],
            [
              "var",
              "B"
            ]
          ],
          [
            "var",
            "Trắng"
          ]
        ]
      ],
      [
        "set",
        "Còn",
        [
          "-",
          6,
          [
            "var",
            "Đã bỏ"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Đã bỏ"
            ],
            6
          ],
          [
            "=",
            [
              "var",
              "Khóa"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Khóa",
            1
          ],
          [
            "set",
            "Hợp lệ",
            [
              "+",
              [
                "var",
                "A"
              ],
              [
                "var",
                "B"
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Hợp lệ"
              ],
              0
            ],
            [
              [
                "set",
                "% A",
                [
                  "round",
                  [
                    "/",
                    [
                      "×",
                      100,
                      [
                        "var",
                        "A"
                      ]
                    ],
                    [
                      "var",
                      "Hợp lệ"
                    ]
                  ]
                ]
              ],
              [
                "set",
                "% B",
                [
                  "round",
                  [
                    "/",
                    [
                      "×",
                      100,
                      [
                        "var",
                        "B"
                      ]
                    ],
                    [
                      "var",
                      "Hợp lệ"
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "send",
            "Hiện"
          ],
          [
            "clear"
          ],
          [
            "up"
          ],
          [
            "width",
            12
          ],
          [
            "go",
            -45,
            110
          ],
          [
            "penColor",
            "#207a89"
          ],
          [
            "down"
          ],
          [
            "dx",
            [
              "×",
              1.6,
              [
                "var",
                "% A"
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "go",
            -45,
            75
          ],
          [
            "penColor",
            "#c4772a"
          ],
          [
            "down"
          ],
          [
            "dx",
            [
              "×",
              1.6,
              [
                "var",
                "% B"
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "go",
            165,
            10
          ],
          [
            "say",
            [
              "join",
              "Hợp lệ ",
              [
                "var",
                "Hợp lệ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Hiện"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          [
            "/",
            [
              "var",
              "% A"
            ],
            2
          ],
          25
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Hiện"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          [
            "/",
            [
              "var",
              "% B"
            ],
            2
          ],
          25
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "Trắng",
    "Đã bỏ",
    "Hợp lệ",
    "% A",
    "% B",
    "Còn",
    "Khóa"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa",
    "A",
    "B"
  ],
  "bugs": [
    {
      "path": [
        7,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Hợp lệ",
        [
          "var",
          "Đã bỏ"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đã bỏ": 6,
    "Hợp lệ": 4,
    "Trắng": 2,
    "% A": 75,
    "% B": 25,
    "Còn": 0,
    "penLength": 160
  },
  "hint": "Lớp đông hơn:Đổi tổng lượt thành 8, thử 3 trắng.",
  "positions": [
    [
      -155,
      -75
    ],
    [
      155,
      -75
    ],
    [
      0,
      -110
    ],
    [
      165,
      10
    ],
    [
      0,
      -15
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    32,
    45,
    45,
    63
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Có 6 lượt bỏ phiếu vô danh. Bấm Bạn nhỏ chọn A, Bạn đồng hành chọn B, Phiếu trắng bỏ trắng. Hòm mở kết quả chỉ sau đủ 6 lượt; Thẻ số đặt lại. Phần trăm tính theo số phiếu hợp lệ, không tính trắng; nếu tất cả trắng thì báo 0. Hòm vẽ hai thanh ngang: A xanh, B cam, độ dài bằng phần trăm nhân 1,6; hai nhân vật đổi độ sáng theo kết quả.",
    "call": "Biểu đồ kèm số người chưa chọn",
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
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Đã bỏ": 6,
          "Hợp lệ": 4,
          "Trắng": 2,
          "% A": 75,
          "% B": 25,
          "Còn": 0,
          "penLength": 160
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
            "actor": 3
          }
        ],
        "expect": {
          "Đã bỏ": 2,
          "Hợp lệ": 0,
          "% A": 0,
          "% B": 0,
          "Còn": 4,
          "penLength": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Đã bỏ": 6,
          "Trắng": 6,
          "Hợp lệ": 0,
          "% A": 0,
          "% B": 0,
          "penLength": 0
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
            "actor": 3
          }
        ],
        "expect": {
          "Đã bỏ": 6,
          "Hợp lệ": 6,
          "% A": 50,
          "% B": 50,
          "penLength": 160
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
          }
        ],
        "expect": {
          "Đã bỏ": 0,
          "Còn": 6
        }
      }
    ]
  },
  "varPositions": {
    "Trắng": [
      6,
      6
    ],
    "Đã bỏ": [
      6,
      34
    ],
    "Hợp lệ": [
      6,
      62
    ],
    "% A": [
      6,
      90
    ],
    "% B": [
      6,
      118
    ],
    "Còn": [
      6,
      146
    ]
  },
  "printCompact": true,
  "pen": true
});
