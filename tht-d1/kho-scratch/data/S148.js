makeLesson("S148", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Mốc",
        2
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Báo",
        "Chờ"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Đang",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Lớn",
        0
      ],
      [
        "wipe",
        "Dãy"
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
            "reset"
          ],
          [
            "set",
            "Báo",
            "Đang đợi"
          ],
          [
            "together",
            "Chờ"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Chờ"
      ],
      [
        "until",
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
            "Đang",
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
            "wait",
            0.05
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
          1
        ],
        [
          [
            "set",
            "Bận",
            0
          ],
          [
            "set",
            "Giây",
            [
              "round",
              [
                "timer"
              ]
            ]
          ],
          [
            "set",
            "Lệch",
            [
              "-",
              [
                "var",
                "Giây"
              ],
              [
                "var",
                "Mốc"
              ]
            ]
          ],
          [
            "add",
            "Lượt",
            1
          ],
          [
            "add",
            "Tổng",
            [
              "math",
              "abs",
              [
                "var",
                "Lệch"
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "math",
                "abs",
                [
                  "var",
                  "Lệch"
                ]
              ],
              [
                "var",
                "Lớn"
              ]
            ],
            [
              [
                "set",
                "Lớn",
                [
                  "math",
                  "abs",
                  [
                    "var",
                    "Lệch"
                  ]
                ]
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Lệch"
              ],
              0
            ],
            [
              [
                "add",
                "Đúng",
                1
              ],
              [
                "set",
                "Báo",
                "Đúng"
              ]
            ],
            [
              [
                "add",
                "Sai",
                1
              ],
              [
                "either",
                [
                  "<",
                  [
                    "var",
                    "Lệch"
                  ],
                  0
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Sớm"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Muộn"
                  ]
                ]
              ]
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "Báo"
                ],
                " "
              ],
              [
                "var",
                "Lệch"
              ]
            ],
            "Dãy"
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
      2,
      [
        "click"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Lượt"
          ],
          0
        ],
        [
          [
            "say",
            [
              "join",
              [
                "join",
                [
                  "join",
                  "Max ",
                  [
                    "var",
                    "Lớn"
                  ]
                ],
                " / TB "
              ],
              [
                "/",
                [
                  "var",
                  "Tổng"
                ],
                [
                  "var",
                  "Lượt"
                ]
              ]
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
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Đang",
        0
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Lớn",
        0
      ],
      [
        "set",
        "Báo",
        "Chờ"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      1,
      [
        "receive",
        "Xóa"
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
        "Xóa"
      ],
      [
        "say",
        ""
      ]
    ]
  ],
  "vars": [
    "Lượt",
    "Mốc",
    "Đúng",
    "Sai",
    "Báo",
    "Đang",
    "Bận",
    "Giây",
    "Lệch",
    "Tổng",
    "Lớn"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận",
    "Giây",
    "Lệch",
    "Tổng",
    "Lớn"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Lệch",
        [
          "-",
          [
            "var",
            "Mốc"
          ],
          [
            "var",
            "Giây"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 1,
    "Đúng": 0,
    "Sai": 1,
    "Báo": "Sớm",
    "Lớn": 2,
    "list": "Sớm -2"
  },
  "hint": "Mốc mới:Đổi mục tiêu lên 3 giây.",
  "positions": [
    [
      0,
      75
    ],
    [
      0,
      -40
    ],
    [
      145,
      -20
    ],
    [
      -130,
      -115
    ],
    [
      130,
      -115
    ]
  ],
  "upright": true,
  "sizes": [
    33,
    28,
    26,
    72,
    72
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Nút Chạy bắt đầu một lượt, mục tiêu mốc 2 giây, biến Đang hiển thị thời gian thật. Bấm Bạn nhỏ một lần: tính độ lệch theo đồng hồ thật (làm tròn đến giây), đúng nếu lệch 0, sớm nếu âm, muộn nếu dương. Rô-bốt báo tổng sai và độ lệch lớn nhất; Nút xóa xóa kết quả. Bỏ lượt chờ nếu chưa chạy.",
    "call": "Báo số lần đúng và sai",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 1,
          "Đúng": 0,
          "Sai": 1,
          "Báo": "Sớm",
          "Lớn": 2,
          "list": "Sớm -2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.8
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 1,
          "Đúng": 1,
          "Sai": 0,
          "Báo": "Đúng",
          "list": "Đúng 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 3.05
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lượt": 1,
          "Đúng": 0,
          "Sai": 1,
          "Báo": "Muộn",
          "Lớn": 1,
          "list": "Muộn 1",
          "say": "Max 1 / TB 1"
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
          }
        ],
        "expect": {
          "Lượt": 0,
          "Đúng": 0,
          "Sai": 0,
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.1
          },
          {
            "actor": 1
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Lượt": 0,
          "Báo": "Chờ",
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Bận": 1,
          "Lượt": 0,
          "Đúng": 0,
          "Sai": 0,
          "Báo": "Đang đợi",
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      330,
      6,
      143,
      112
    ]
  },
  "printCompact": true
});
