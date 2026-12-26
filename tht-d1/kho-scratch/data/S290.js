makeLesson("S290", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Tốc",
        1
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "send",
        "Xóa"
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
            "Tốc",
            [
              "-",
              3,
              [
                "var",
                "Tốc"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xóa"
      ],
      [
        "set",
        "Phút",
        0
      ],
      [
        "set",
        "Tới",
        0
      ],
      [
        "set",
        "Nhận",
        0
      ],
      [
        "set",
        "Chờ",
        0
      ],
      [
        "set",
        "Dài nhất",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Báo"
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
            "together",
            "Giờ"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Giờ"
      ],
      [
        "send",
        "Xóa"
      ],
      [
        "repeat",
        6,
        [
          [
            "wait",
            1
          ],
          [
            "add",
            "Phút",
            1
          ],
          [
            "add",
            "Tới",
            [
              "var",
              "Tốc"
            ]
          ],
          [
            "add",
            "Chờ",
            [
              "var",
              "Tốc"
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Chờ"
              ],
              [
                "var",
                "Dài nhất"
              ]
            ],
            [
              [
                "set",
                "Dài nhất",
                [
                  "var",
                  "Chờ"
                ]
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Chờ"
            ],
            "Dãy"
          ],
          [
            "send",
            "Báo"
          ]
        ]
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
          ">",
          [
            "var",
            "Chờ"
          ],
          0
        ],
        [
          [
            "add",
            "Chờ",
            -1
          ],
          [
            "add",
            "Nhận",
            1
          ],
          [
            "send",
            "Báo"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Chờ: ",
          [
            "var",
            "Chờ"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chờ"
          ],
          0
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tốc",
    "Phút",
    "Tới",
    "Nhận",
    "Chờ",
    "Dài nhất",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        4,
        3,
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Chờ",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tốc": 2,
    "Phút": 6,
    "Tới": 12,
    "Nhận": 0,
    "Chờ": 12,
    "Dài nhất": 12,
    "list": "2,4,6,8,10,12",
    "Bận": 0
  },
  "hint": "Ca nhanh:Thử tốc 3, tìm nhịp nhận đủ để hàng không tăng.",
  "positions": [
    [
      -30,
      -120
    ],
    [
      -150,
      -125
    ],
    [
      0,
      15
    ],
    [
      145,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    30,
    78,
    95
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ Tốc cho 1 hoặc 2 thư tới mỗi phút mô phỏng. Bấm Đồng hồ bắt đầu 6 phút (1 giây/phút). Thư vẫn tới đều dù không bấm nhận. Bấm Bạn nhỏ mỗi lần chỉ xử lý 1 thư đang chờ, không nhận khi rỗng. Dài nhất nhớ đỉnh hàng chờ kể cả sau khi đã xử lý.",
    "call": "Báo lúc hàng chờ dài nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 7.5
          }
        ],
        "expect": {
          "Tốc": 2,
          "Phút": 6,
          "Tới": 12,
          "Nhận": 0,
          "Chờ": 12,
          "Dài nhất": 12,
          "list": "2,4,6,8,10,12",
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 7.5
          }
        ],
        "expect": {
          "Tốc": 1,
          "Phút": 6,
          "Tới": 6,
          "Nhận": 0,
          "Chờ": 6,
          "Dài nhất": 6,
          "list": "1,2,3,4,5,6",
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "waitVar": {
              "Phút": 1
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Phút": 2
            }
          },
          {
            "actor": 0
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "Tới": 6,
          "Nhận": 2,
          "Chờ": 4,
          "Dài nhất": 4,
          "list": "1,1,1,2,3,4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "waitVar": {
              "Phút": 1
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Phút": 2
            }
          },
          {
            "actor": 0
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "Tốc": 2,
          "Tới": 12,
          "Nhận": 2,
          "Chờ": 10,
          "Dài nhất": 10,
          "list": "2,3,4,6,8,10"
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
            "waitVar": {
              "Phút": 6
            }
          },
          {
            "delay": 0.4
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Tới": 6,
          "Nhận": 2,
          "Chờ": 4,
          "Dài nhất": 6
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      335,
      100,
      133,
      155
    ]
  },
  "varPositions": {
    "Tốc": [
      6,
      6
    ],
    "Phút": [
      6,
      34
    ],
    "Tới": [
      145,
      6
    ],
    "Nhận": [
      145,
      34
    ],
    "Chờ": [
      6,
      62
    ],
    "Dài nhất": [
      145,
      62
    ]
  },
  "printCompact": true
});
