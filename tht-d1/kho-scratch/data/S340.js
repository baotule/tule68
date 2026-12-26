makeLesson("S340", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Đầu",
        1
      ],
      [
        "set",
        "Thư",
        1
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
        "Hết",
        0
      ],
      [
        "set",
        "Báo",
        "Khách 1"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Dời"
      ],
      [
        "reset"
      ],
      [
        "loop",
        [
          [
            "if",
            [
              ">",
              [
                "timer"
              ],
              5
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "var",
                    "Đầu"
                  ],
                  4
                ],
                [
                  [
                    "add",
                    "Hết",
                    1
                  ],
                  [
                    "push",
                    [
                      "join",
                      [
                        "var",
                        "Đầu"
                      ],
                      ": hết giờ"
                    ],
                    "Dãy"
                  ],
                  [
                    "send",
                    "Sau"
                  ]
                ]
              ]
            ]
          ],
          [
            "wait",
            0.1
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
        "set",
        "Thư",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Thư"
            ],
            3
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Thư"
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        1
      ],
      [
        "send",
        "Giao"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        2
      ],
      [
        "send",
        "Giao"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        3
      ],
      [
        "send",
        "Giao"
      ]
    ],
    [
      3,
      [
        "receive",
        "Giao"
      ],
      [
        "if",
        [
          "not",
          [
            "hoặc",
            [
              ">",
              [
                "var",
                "Đầu"
              ],
              3
            ],
            [
              ">",
              [
                "timer"
              ],
              5
            ]
          ]
        ],
        [
          [
            "either",
            [
              "hoặc",
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  [
                    "var",
                    "Đầu"
                  ]
                ]
              ],
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Thư"
                  ],
                  [
                    "var",
                    "Đầu"
                  ]
                ]
              ]
            ],
            [
              [
                "add",
                "Sai",
                1
              ],
              [
                "set",
                "Báo",
                "Sai lượt/thư"
              ]
            ],
            [
              [
                "add",
                "Đúng",
                1
              ],
              [
                "push",
                [
                  "join",
                  [
                    "var",
                    "Đầu"
                  ],
                  ": đúng"
                ],
                "Dãy"
              ],
              [
                "send",
                "Sau"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Sau"
      ],
      [
        "add",
        "Đầu",
        1
      ],
      [
        "reset"
      ],
      [
        "set",
        "Báo",
        "Tiếp theo"
      ],
      [
        "send",
        "Dời"
      ]
    ],
    [
      0,
      [
        "receive",
        "Dời"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Đầu"
          ],
          1
        ],
        [
          [
            "go",
            -105,
            -45
          ]
        ],
        [
          [
            "go",
            -105,
            25
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Dời"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Đầu"
          ],
          2
        ],
        [
          [
            "go",
            5,
            -45
          ]
        ],
        [
          [
            "go",
            5,
            25
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Dời"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Đầu"
          ],
          3
        ],
        [
          [
            "go",
            115,
            -45
          ]
        ],
        [
          [
            "go",
            115,
            25
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Đầu",
    "Thư",
    "Đúng",
    "Sai",
    "Hết",
    "Chọn",
    "Báo"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        0,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Chọn"
        ],
        [
          "var",
          "Đầu"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đầu": 3,
    "Đúng": 2,
    "Sai": 1,
    "Hết": 0,
    "list": "1: đúng,2: đúng"
  },
  "hint": "Thêm khách: Thử 4 khách và mỗi khách có thời gian khác nhau.",
  "positions": [
    [
      -105,
      25
    ],
    [
      5,
      25
    ],
    [
      115,
      25
    ],
    [
      0,
      -105
    ]
  ],
  "upright": true,
  "sizes": [
    29,
    25,
    28,
    78
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Hàng khách 1 Bạn nhỏ, 2 Chim sẻ, 3 Rô-bốt; mỗi khách cần thư có số tương ứng. Bấm Lá thư đổi số 1..3; bấm khách để giao. Chỉ đúng đầu hàng và đúng số trong 5 giây kể từ lượt khách mới được nhận. Nếu hết 5 giây, khách rời xuống hàng dưới, tới lượt người sau. Đếm số đúng và lưu kết quả từng khách.",
    "call": "Ghi số khách được phục vụ đúng lượt",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Đầu": 3,
          "Đúng": 2,
          "Sai": 1,
          "Hết": 0,
          "list": "1: đúng,2: đúng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đầu": 1,
          "Đúng": 0,
          "Sai": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 5.5
          }
        ],
        "expect": {
          "Đầu": 2,
          "Hết": 1,
          "Đúng": 0,
          "list": "1: hết giờ",
          "y": -45
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Đầu": 4,
          "Đúng": 3,
          "Hết": 0,
          "list": "1: đúng,2: đúng,3: đúng"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      320,
      10,
      145,
      105
    ]
  },
  "printCompact": true
});
