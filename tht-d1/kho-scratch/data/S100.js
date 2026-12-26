makeLesson("S100", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Người",
        1
      ],
      [
        "set",
        "Mã",
        1
      ],
      [
        "set",
        "Số thư",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Nguồn"
      ],
      [
        "wipe",
        "Chờ"
      ],
      [
        "wipe",
        "A"
      ],
      [
        "wipe",
        "B"
      ],
      [
        "go",
        0,
        -45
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
            "Người",
            1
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
            "Người",
            2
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
              "Bận"
            ],
            0
          ],
          [
            "<",
            [
              "var",
              "Số thư"
            ],
            6
          ]
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "add",
            "Số thư",
            1
          ],
          [
            "push",
            [
              "var",
              "Người"
            ],
            "Nguồn"
          ],
          [
            "push",
            [
              "var",
              "Số thư"
            ],
            "Chờ"
          ],
          [
            "set",
            "Nhãn",
            [
              "join",
              "Gửi #",
              [
                "var",
                "Số thư"
              ]
            ]
          ],
          [
            "send",
            "Chạy thư"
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
      4,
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
              "Bận"
            ],
            0
          ],
          [
            ">",
            [
              "var",
              "Số thư"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Mã",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Mã"
                ],
                [
                  "var",
                  "Số thư"
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      5,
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
            "either",
            [
              "và",
              [
                "contains",
                [
                  "var",
                  "Mã"
                ],
                "Chờ"
              ],
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Người"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "Mã"
                    ],
                    "Nguồn"
                  ]
                ]
              ]
            ],
            [
              [
                "del",
                [
                  "itemnum",
                  [
                    "var",
                    "Mã"
                  ],
                  "Chờ"
                ],
                "Chờ"
              ],
              [
                "set",
                "Nhãn",
                [
                  "join",
                  "Trả #",
                  [
                    "var",
                    "Mã"
                  ]
                ]
              ],
              [
                "send",
                "Chạy thư"
              ]
            ],
            [
              [
                "add",
                "Sai",
                1
              ],
              [
                "say",
                "Sai người hoặc đã trả"
              ]
            ]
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
      2,
      [
        "receive",
        "Chạy thư"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Người"
          ],
          1
        ],
        [
          [
            "go",
            -145,
            -45
          ],
          [
            "glide",
            0.4,
            145,
            -45
          ],
          [
            "set",
            "Nhãn",
            [
              "join",
              "A>B ",
              [
                "var",
                "Nhãn"
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Nhãn"
            ],
            "B"
          ]
        ],
        [
          [
            "go",
            145,
            -45
          ],
          [
            "glide",
            0.4,
            -145,
            -45
          ],
          [
            "set",
            "Nhãn",
            [
              "join",
              "B>A ",
              [
                "var",
                "Nhãn"
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Nhãn"
            ],
            "A"
          ]
        ]
      ],
      [
        "push",
        [
          "var",
          "Nhãn"
        ],
        "Dãy"
      ],
      [
        "go",
        0,
        -45
      ],
      [
        "say",
        [
          "var",
          "Nhãn"
        ]
      ]
    ]
  ],
  "vars": [
    "Người",
    "Mã",
    "Số thư",
    "Sai",
    "Bận",
    "Nhãn"
  ],
  "lists": {
    "Dãy": [],
    "Nguồn": [],
    "Chờ": [],
    "A": [],
    "B": []
  },
  "hiddenVars": [
    "Bận",
    "Nhãn"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        1,
        1,
        2
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Người"
        ],
        [
          "item",
          [
            "var",
            "Mã"
          ],
          "Nguồn"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Người": 2,
    "Số thư": 1,
    "Mã": 1,
    "Sai": 0,
    "list": "A>B Gửi #1,B>A Trả #1",
    "say": "B>A Trả #1"
  },
  "hint": "Hộp thư thứ ba:Thử thêm người C và địa chỉ nhận.",
  "positions": [
    [
      -170,
      -70
    ],
    [
      170,
      -70
    ],
    [
      0,
      -45
    ],
    [
      -120,
      -140
    ],
    [
      10,
      -140
    ],
    [
      130,
      -140
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    70,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    5,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm bạn bên trái chọn người A (1), bên phải chọn B (2). Gửi tạo thư gốc đánh số; thư chuyển đến hộp của bạn kia, thêm mã vào Chờ. Thẻ Mã chọn số thư. Trả chỉ nhận khi người đang chọn chính là người nhận thư gốc và mã còn Chờ. Hồi âm mang đúng số gốc về hộp người gửi. Bấm cờ xanh xóa. Tối đa sáu thư gốc mỗi lượt.",
    "call": "Hiện những lời nhắn còn chờ hồi âm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.7
          },
          {
            "actor": 1
          },
          {
            "actor": 5
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Người": 2,
          "Số thư": 1,
          "Mã": 1,
          "Sai": 0,
          "list": "A>B Gửi #1,B>A Trả #1",
          "say": "B>A Trả #1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.7
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Người": 1,
          "Số thư": 1,
          "Sai": 1,
          "list": "A>B Gửi #1",
          "say": "Sai người hoặc đã trả"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.7
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 0.7
          },
          {
            "actor": 5
          },
          {
            "delay": 0.7
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "actor": 5
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Số thư": 2,
          "Mã": 2,
          "Sai": 0,
          "list": "A>B Gửi #1,B>A Gửi #2,B>A Trả #1,A>B Trả #2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.7
          },
          {
            "actor": 1
          },
          {
            "actor": 5
          },
          {
            "delay": 0.7
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Số thư": 1,
          "Sai": 1,
          "list": "A>B Gửi #1,B>A Trả #1",
          "say": "Sai người hoặc đã trả"
        }
      }
    ]
  },
  "visibleLists": {
    "A": [
      6,
      6,
      148,
      95
    ],
    "B": [
      326,
      6,
      148,
      95
    ],
    "Chờ": [
      166,
      6,
      150,
      96
    ]
  },
  "varPositions": {
    "Người": [
      165,
      112
    ],
    "Mã": [
      165,
      140
    ],
    "Số thư": [
      280,
      112
    ],
    "Sai": [
      280,
      140
    ]
  },
  "printCompact": true
});
