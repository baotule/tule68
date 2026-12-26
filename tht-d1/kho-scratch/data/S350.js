makeLesson("S350", {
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
        "Yêu cầu",
        0
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "set",
        "Hạn",
        0
      ],
      [
        "set",
        "Xong",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Trễ",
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
            "=",
            [
              "var",
              "Yêu cầu"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Lượt",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Lượt"
                ],
                3
              ]
            ]
          ],
          [
            "set",
            "Yêu cầu",
            [
              "item",
              [
                "var",
                "Lượt"
              ],
              "Mã"
            ]
          ],
          [
            "set",
            "Hạn",
            3
          ],
          [
            "say",
            [
              "join",
              "Tìm ",
              [
                "var",
                "Yêu cầu"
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
            "Chọn",
            1
          ],
          [
            "send",
            "Chọn"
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
            "Chọn",
            2
          ],
          [
            "send",
            "Chọn"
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
            "Chọn",
            3
          ],
          [
            "send",
            "Chọn"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Chọn"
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
              "Yêu cầu"
            ],
            0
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
            "Hạn",
            -1
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Giữ"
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
                    "Chọn"
                  ],
                  [
                    "var",
                    "Yêu cầu"
                  ]
                ],
                [
                  [
                    "set",
                    "Giữ",
                    [
                      "var",
                      "Chọn"
                    ]
                  ],
                  [
                    "send",
                    "Lấy"
                  ]
                ],
                [
                  [
                    "add",
                    "Sai",
                    1
                  ]
                ]
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  [
                    "var",
                    "Giữ"
                  ]
                ],
                [
                  [
                    "send",
                    "Trả"
                  ],
                  [
                    "add",
                    "Xong",
                    1
                  ],
                  [
                    "push",
                    [
                      "join",
                      "Xong ",
                      [
                        "var",
                        "Giữ"
                      ]
                    ],
                    "Dãy"
                  ],
                  [
                    "set",
                    "Giữ",
                    0
                  ],
                  [
                    "set",
                    "Yêu cầu",
                    0
                  ]
                ],
                [
                  [
                    "add",
                    "Sai",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "và",
              [
                "=",
                [
                  "var",
                  "Hạn"
                ],
                0
              ],
              [
                ">",
                [
                  "var",
                  "Yêu cầu"
                ],
                0
              ]
            ],
            [
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Giữ"
                  ],
                  0
                ],
                [
                  [
                    "send",
                    "Trả"
                  ]
                ]
              ],
              [
                "add",
                "Trễ",
                1
              ],
              [
                "push",
                [
                  "join",
                  "Trễ ",
                  [
                    "var",
                    "Yêu cầu"
                  ]
                ],
                "Dãy"
              ],
              [
                "set",
                "Giữ",
                0
              ],
              [
                "set",
                "Yêu cầu",
                0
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
      1,
      [
        "receive",
        "Lấy"
      ],
      [
        "glide",
        0.3,
        [
          "item",
          [
            "var",
            "Giữ"
          ],
          "XX"
        ],
        -10
      ],
      [
        "glide",
        0.3,
        170,
        -115
      ],
      [
        "say",
        [
          "join",
          "Giữ ",
          [
            "var",
            "Giữ"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Trả"
      ],
      [
        "glide",
        0.3,
        [
          "item",
          [
            "var",
            "Giữ"
          ],
          "XX"
        ],
        -10
      ],
      [
        "glide",
        0.3,
        170,
        -115
      ],
      [
        "say",
        "Đã trả"
      ]
    ]
  ],
  "vars": [
    "Yêu cầu",
    "Giữ",
    "Chọn",
    "Hạn",
    "Xong",
    "Sai",
    "Trễ",
    "Lượt",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "Mã": [
      2,
      1,
      3
    ],
    "XX": [
      -125,
      0,
      125
    ]
  },
  "hiddenVars": [
    "Chọn",
    "Lượt",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        2,
        3,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Chọn"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Yêu cầu": 0,
    "Giữ": 0,
    "Hạn": 1,
    "Xong": 1,
    "Sai": 0,
    "Trễ": 0,
    "list": "Xong 2",
    "other": 170
  },
  "hint": "Bốn sách:Thêm một kệ và yêu cầu thứ tư.",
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
      -125,
      22
    ],
    [
      0,
      22
    ],
    [
      125,
      22
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    27,
    100,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cú mở yêu cầu sách theo thứ tự 2,1,3. Chạm kệ sách để lấy, sau đó chạm kệ muốn trả. Có 3 thao tác cho mỗi yêu cầu; lấy/trả sai mất một lượt. Hết hạn tự trả sách đang giữ về đúng kệ và ghi Trễ. Bạn nhỏ thật đi lấy và trả; Cú chỉ mở lượt mới khi yêu cầu trước đã hết.",
    "call": "Tính cả đơn hoàn tất và sách đặt sai",
    "alt": 4,
    "gestures": [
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
            "delay": 0.9
          },
          {
            "actor": 3
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Yêu cầu": 0,
          "Giữ": 0,
          "Hạn": 1,
          "Xong": 1,
          "Sai": 0,
          "Trễ": 0,
          "list": "Xong 2",
          "other": 170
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
            "actor": 3
          },
          {
            "delay": 0.9
          },
          {
            "actor": 4
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Yêu cầu": 0,
          "Giữ": 0,
          "Hạn": 0,
          "Xong": 0,
          "Sai": 2,
          "Trễ": 1,
          "list": "Trễ 2"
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
            "delay": 0.9
          },
          {
            "actor": 3
          },
          {
            "delay": 0.9
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 0.9
          },
          {
            "actor": 2
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Xong": 2,
          "Sai": 0,
          "Trễ": 0,
          "list": "Xong 2,Xong 1"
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
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Xong": 0,
          "Sai": 3,
          "Trễ": 1,
          "Giữ": 0,
          "list": "Trễ 2"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      110,
      100
    ]
  },
  "varPositions": {
    "Yêu cầu": [
      135,
      6
    ],
    "Giữ": [
      135,
      34
    ],
    "Hạn": [
      270,
      6
    ],
    "Xong": [
      270,
      34
    ],
    "Sai": [
      135,
      62
    ],
    "Trễ": [
      270,
      62
    ]
  },
  "printCompact": true
});
