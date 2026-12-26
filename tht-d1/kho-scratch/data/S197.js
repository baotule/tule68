makeLesson("S197", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xóa"
      ],
      [
        "set",
        "R1",
        0
      ],
      [
        "set",
        "R2",
        0
      ],
      [
        "set",
        "Chạm A",
        0
      ],
      [
        "set",
        "Chạm B",
        0
      ],
      [
        "set",
        "Gặp",
        0
      ],
      [
        "set",
        "X gặp",
        0
      ],
      [
        "hide"
      ],
      [
        "send",
        "Vòng"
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
            "Gặp"
          ],
          0
        ],
        [
          [
            "set",
            "Chạm A",
            1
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
            "Gặp"
          ],
          0
        ],
        [
          [
            "set",
            "Chạm B",
            1
          ]
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "wait",
            0.42
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Gặp"
              ],
              0
            ],
            [
              [
                "set",
                "Bước",
                10
              ],
              [
                "if",
                [
                  "và",
                  [
                    "và",
                    [
                      "=",
                      [
                        "var",
                        "Chạm A"
                      ],
                      1
                    ],
                    [
                      "=",
                      [
                        "var",
                        "Chạm B"
                      ],
                      1
                    ]
                  ],
                  [
                    ">",
                    [
                      "+",
                      [
                        "var",
                        "R1"
                      ],
                      [
                        "var",
                        "R2"
                      ]
                    ],
                    120
                  ]
                ],
                [
                  [
                    "set",
                    "Bước",
                    [
                      "/",
                      [
                        "-",
                        140,
                        [
                          "+",
                          [
                            "var",
                            "R1"
                          ],
                          [
                            "var",
                            "R2"
                          ]
                        ]
                      ],
                      2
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
                      "Chạm A"
                    ],
                    1
                  ],
                  [
                    "<",
                    [
                      "var",
                      "R1"
                    ],
                    140
                  ]
                ],
                [
                  [
                    "add",
                    "R1",
                    [
                      "var",
                      "Bước"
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
                      "Chạm B"
                    ],
                    1
                  ],
                  [
                    "<",
                    [
                      "var",
                      "R2"
                    ],
                    140
                  ]
                ],
                [
                  [
                    "add",
                    "R2",
                    [
                      "var",
                      "Bước"
                    ]
                  ]
                ]
              ],
              [
                "if",
                [
                  "và",
                  [
                    "và",
                    [
                      "=",
                      [
                        "var",
                        "Chạm A"
                      ],
                      1
                    ],
                    [
                      "=",
                      [
                        "var",
                        "Chạm B"
                      ],
                      1
                    ]
                  ],
                  [
                    "not",
                    [
                      "<",
                      [
                        "+",
                        [
                          "var",
                          "R1"
                        ],
                        [
                          "var",
                          "R2"
                        ]
                      ],
                      140
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "Gặp",
                    1
                  ],
                  [
                    "set",
                    "X gặp",
                    [
                      "+",
                      -70,
                      [
                        "var",
                        "R1"
                      ]
                    ]
                  ],
                  [
                    "go",
                    [
                      "var",
                      "X gặp"
                    ],
                    -25
                  ],
                  [
                    "show"
                  ],
                  [
                    "say",
                    "Gặp đầu tiên"
                  ]
                ]
              ],
              [
                "send",
                "Vòng"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Vòng"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "R1"
          ],
          0
        ],
        [
          [
            "size",
            [
              "×",
              2,
              [
                "var",
                "R1"
              ]
            ]
          ],
          [
            "show"
          ]
        ],
        [
          [
            "hide"
          ]
        ]
      ]
    ],
    [
      5,
      [
        "receive",
        "Vòng"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "R2"
          ],
          0
        ],
        [
          [
            "size",
            [
              "×",
              2,
              [
                "var",
                "R2"
              ]
            ]
          ],
          [
            "show"
          ]
        ],
        [
          [
            "hide"
          ]
        ]
      ]
    ],
    [
      6,
      [
        "receive",
        "Vòng"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Gặp"
          ],
          1
        ],
        [
          [
            "go",
            [
              "var",
              "X gặp"
            ],
            -25
          ],
          [
            "size",
            100
          ],
          [
            "show"
          ]
        ],
        [
          [
            "hide"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "R1",
    "R2",
    "Gặp",
    "X gặp",
    "Chạm A",
    "Chạm B",
    "Bước"
  ],
  "lists": {},
  "hiddenVars": [
    "Chạm A",
    "Chạm B",
    "Bước"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        1,
        1,
        2,
        4,
        1,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "+",
          [
            "var",
            "R1"
          ],
          [
            "var",
            "R2"
          ]
        ],
        120
      ]
    }
  ],
  "count": 1,
  "tests": {
    "R1": 90,
    "R2": 50,
    "Gặp": 1,
    "X gặp": 20,
    "x": 20,
    "y": -25,
    "visible": 1,
    "fifthVisible": 1,
    "fifthSize": 180,
    "sixthSize": 100,
    "seventhX": 20,
    "seventhVisible": 1
  },
  "hint": "Hai tâm gần:Đổi tâm thành ±60, sửa cả ngưỡng tăng và ngưỡng giao.",
  "positions": [
    [
      0,
      20
    ],
    [
      170,
      -120
    ],
    [
      -70,
      -25
    ],
    [
      70,
      -25
    ],
    [
      -70,
      -25
    ],
    [
      70,
      -25
    ],
    [
      0,
      -25
    ]
  ],
  "upright": true,
  "sizes": [
    15,
    25,
    70,
    70,
    1,
    1,
    1
  ],
  "layers": [
    6,
    3,
    5,
    5,
    1,
    2,
    7
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chạm điểm A, chạm điểm B khi muốn. Hai gợn tròn lớn thêm tối đa 10 bước bán kính mỗi nhịp thị giác. Hai tâm cách 140; nhịp cuối cùng chia đều phần còn thiếu để tổng hai bán kính chạm đúng 140, kể cả khi chạm lệch nhịp. Bút đánh dấu điểm x=-70+R1 trên đường nối tâm. Bấm Cá xóa lượt. Chạm lặp không làm đặt lại vòng đang nở.",
    "call": "Tô dấu nơi hai gợn gặp lần đầu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "waitVar": {
              "R1": 40
            }
          },
          {
            "actor": 3
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "R1": 90,
          "R2": 50,
          "Gặp": 1,
          "X gặp": 20,
          "x": 20,
          "y": -25,
          "visible": 1,
          "fifthVisible": 1,
          "fifthSize": 180,
          "sixthSize": 100,
          "seventhX": 20,
          "seventhVisible": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "waitVar": {
              "R2": 60
            }
          },
          {
            "actor": 2
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "R1": 40,
          "R2": 100,
          "Gặp": 1,
          "X gặp": -30,
          "x": -30,
          "y": -25,
          "visible": 1,
          "seventhX": -30,
          "seventhVisible": 1,
          "fifthSize": 80,
          "sixthSize": 200
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "waitVar": {
              "R1": 50
            }
          },
          {
            "actor": 3
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "R1": 95,
          "R2": 45,
          "Gặp": 1,
          "X gặp": 25,
          "seventhX": 25,
          "seventhVisible": 1,
          "fifthSize": 190,
          "sixthSize": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "waitVar": {
              "R1": 140
            }
          },
          {
            "actor": 3
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "R1": 140,
          "R2": 0,
          "Gặp": 1,
          "X gặp": 70,
          "seventhX": 70,
          "seventhVisible": 1,
          "fifthSize": 280
        }
      },
      {
        "kind": "timeline",
        "steps": [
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
          "R2": 0,
          "Gặp": 0,
          "visible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "delay": 5
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "R1": 0,
          "R2": 0,
          "Gặp": 0,
          "visible": 0,
          "fifthVisible": 0,
          "seventhVisible": 0
        }
      }
    ]
  },
  "printCompact": true
});
