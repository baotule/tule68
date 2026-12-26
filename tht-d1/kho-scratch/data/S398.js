makeLesson("S398", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Dài",
        1
      ],
      [
        "set",
        "Vị trí",
        0
      ],
      [
        "set",
        "Kỷ lục",
        0
      ],
      [
        "set",
        "Ôn",
        0
      ],
      [
        "set",
        "Trạng thái",
        0
      ],
      [
        "set",
        "Báo",
        "Bắt đầu"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Mẫu"
      ],
      [
        "wipe",
        "Chuỗi"
      ],
      [
        "push",
        3,
        "Chuỗi"
      ],
      [
        "push",
        2,
        "Chuỗi"
      ],
      [
        "push",
        1,
        "Chuỗi"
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
            "Trạng thái"
          ],
          0
        ],
        [
          [
            "set",
            "Trạng thái",
            1
          ],
          [
            "together",
            "Mẫu"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Mẫu"
      ],
      [
        "set",
        "Trạng thái",
        1
      ],
      [
        "set",
        "Vị trí",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Mẫu"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "set",
        "Báo",
        ""
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Dài"
          ],
          [
            "length",
            "Chuỗi"
          ]
        ],
        [
          [
            "push",
            [
              "random",
              1,
              3
            ],
            "Chuỗi"
          ]
        ]
      ],
      [
        "repeat",
        [
          "var",
          "Dài"
        ],
        [
          [
            "add",
            "i",
            1
          ],
          [
            "push",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Chuỗi"
            ],
            "Mẫu"
          ],
          [
            "set",
            "Báo",
            [
              "join",
              [
                "var",
                "Báo"
              ],
              [
                "join",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Mẫu"
                ],
                " "
              ]
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ],
      [
        "wait",
        2
      ],
      [
        "say",
        ""
      ],
      [
        "set",
        "Báo",
        "Nhớ dãy"
      ],
      [
        "set",
        "Trạng thái",
        2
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
        1
      ],
      [
        "send",
        "Chọn"
      ]
    ],
    [
      3,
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
        "Chọn"
      ]
    ],
    [
      4,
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
        "Chọn"
      ]
    ],
    [
      1,
      [
        "receive",
        "Chọn"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Trạng thái"
          ],
          2
        ],
        [
          [
            "add",
            "Vị trí",
            1
          ],
          [
            "push",
            [
              "var",
              "Chọn"
            ],
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Chọn"
              ],
              [
                "item",
                [
                  "var",
                  "Vị trí"
                ],
                "Mẫu"
              ]
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Vị trí"
                  ],
                  [
                    "var",
                    "Dài"
                  ]
                ],
                [
                  [
                    "set",
                    "Trạng thái",
                    1
                  ],
                  [
                    "either",
                    [
                      "=",
                      [
                        "var",
                        "Ôn"
                      ],
                      0
                    ],
                    [
                      [
                        "set",
                        "Kỷ lục",
                        [
                          "var",
                          "Dài"
                        ]
                      ],
                      [
                        "add",
                        "Dài",
                        1
                      ]
                    ],
                    [
                      [
                        "set",
                        "Ôn",
                        0
                      ],
                      [
                        "set",
                        "Dài",
                        [
                          "+",
                          [
                            "var",
                            "Kỷ lục"
                          ],
                          1
                        ]
                      ]
                    ]
                  ],
                  [
                    "send",
                    "Mẫu"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Trạng thái",
                1
              ],
              [
                "set",
                "Ôn",
                1
              ],
              [
                "set",
                "Dài",
                [
                  "var",
                  "Kỷ lục"
                ]
              ],
              [
                "if",
                [
                  "<",
                  [
                    "var",
                    "Dài"
                  ],
                  1
                ],
                [
                  [
                    "set",
                    "Dài",
                    1
                  ]
                ]
              ],
              [
                "send",
                "Mẫu"
              ]
            ]
          ]
        ]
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
          "Kỷ lục: ",
          [
            "var",
            "Kỷ lục"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Dài",
    "Vị trí",
    "Kỷ lục",
    "Ôn",
    "Trạng thái",
    "Chọn",
    "i",
    "Báo"
  ],
  "lists": {
    "Mẫu": [],
    "Dãy": [],
    "Chuỗi": [
      3,
      2,
      1
    ]
  },
  "hiddenVars": [
    "Chọn",
    "i"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          [
            "item",
            [
              "var",
              "Vị trí"
            ],
            "Mẫu"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Dài": 2,
    "Kỷ lục": 1,
    "Ôn": 0,
    "Trạng thái": 2,
    "mauList": "3,2",
    "list": ""
  },
  "hint": "Mẫu khác:Thay miền ngẫu nhiên của thẻ kế và thử nhớ dãy dài hơn.",
  "positions": [
    [
      -160,
      -100
    ],
    [
      160,
      -100
    ],
    [
      -120,
      0
    ],
    [
      0,
      0
    ],
    [
      120,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    29,
    90,
    90,
    90
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ bắt đầu: xem dãy mẫu trong lời thoại, sau 2 giây mẫu biến mất. Bấm các thẻ số theo đúng thứ tự. Đúng cả dãy thì ghi kỷ lục, tăng độ dài thêm một, giữ nguyên đầu dãy (từ vị trí 4 thêm thẻ ngẫu nhiên) và hiện mẫu mới. Sai thì trở về độ dài cuối thuộc (ít nhất 1) để ôn; lượt ôn đúng không tăng kỷ lục, rồi thử lại dãy dài hơn. Cờ xanh đặt lại.",
    "call": "Ghi kỷ lục không tính lượt ôn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2.3
          },
          {
            "actor": 4
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Dài": 2,
          "Kỷ lục": 1,
          "Ôn": 0,
          "Trạng thái": 2,
          "mauList": "3,2",
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2.3
          },
          {
            "actor": 2
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Dài": 1,
          "Kỷ lục": 0,
          "Ôn": 1,
          "Trạng thái": 2,
          "mauList": "3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2.3
          },
          {
            "actor": 4
          },
          {
            "delay": 2.3
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Dài": 3,
          "Kỷ lục": 2,
          "Ôn": 0,
          "mauList": "3,2,1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2.3
          },
          {
            "actor": 4
          },
          {
            "delay": 2.3
          },
          {
            "actor": 2
          },
          {
            "delay": 2.3
          },
          {
            "actor": 4
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Dài": 2,
          "Kỷ lục": 1,
          "Ôn": 0,
          "mauList": "3,2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2.3
          },
          {
            "actor": 4
          },
          {
            "delay": 2.3
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "delay": 2.3
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Dài": 4,
          "Kỷ lục": 3,
          "Ôn": 0,
          "Trạng thái": 2
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      328,
      10,
      140,
      100
    ]
  },
  "printCompact": true,
  "varPositions": {
    "Dài": [
      6,
      6
    ],
    "Vị trí": [
      140,
      6
    ],
    "Kỷ lục": [
      6,
      34
    ],
    "Ôn": [
      140,
      34
    ],
    "Trạng thái": [
      6,
      62
    ],
    "Báo": [
      140,
      62
    ]
  }
});
