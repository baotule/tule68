makeLesson("S141", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Thu",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Nhịp",
        0
      ],
      [
        "set",
        "Đã phát",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "NhịpL"
      ],
      [
        "wear",
        "Một"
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
            "Thu",
            1
          ],
          [
            "set",
            "Nhịp",
            0
          ],
          [
            "set",
            "Đã phát",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "wipe",
            "NhịpL"
          ],
          [
            "wear",
            "Hai"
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
        "if",
        [
          "=",
          [
            "var",
            "Thu"
          ],
          1
        ],
        [
          [
            "set",
            "Nốt",
            1
          ],
          [
            "send",
            "Giữ"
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
            "Thu"
          ],
          1
        ],
        [
          [
            "set",
            "Nốt",
            2
          ],
          [
            "send",
            "Giữ"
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
            "Thu"
          ],
          1
        ],
        [
          [
            "set",
            "Nốt",
            0
          ],
          [
            "send",
            "Giữ"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Giữ"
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
              "length",
              "Dãy"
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
            "set",
            "Nhịp",
            1
          ],
          [
            "until",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "wait",
                0.28
              ],
              [
                "if",
                [
                  "pressed"
                ],
                [
                  [
                    "add",
                    "Nhịp",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Nhịp"
            ],
            "NhịpL"
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "Nốt"
                ],
                ":"
              ],
              [
                "var",
                "Nhịp"
              ]
            ],
            "Dãy"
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
            "set",
            "Thu",
            0
          ],
          [
            "set",
            "Đã phát",
            0
          ],
          [
            "send",
            "Chiếu"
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
        "Chiếu"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "set",
            "Nhịp",
            [
              "item",
              [
                "var",
                "i"
              ],
              "NhịpL"
            ]
          ],
          [
            "say",
            [
              "join",
              "Đang phát ",
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "wait",
            [
              "×",
              0.28,
              [
                "var",
                "Nhịp"
              ]
            ]
          ],
          [
            "add",
            "Đã phát",
            1
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "say",
        "Hết bản ghi"
      ]
    ]
  ],
  "vars": [
    "Thu",
    "Nốt",
    "Nhịp",
    "Bận",
    "i",
    "Đã phát"
  ],
  "lists": {
    "Dãy": [],
    "NhịpL": []
  },
  "hiddenVars": [
    "Bận",
    "i"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "push",
        1,
        "NhịpL"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Thu": 0,
    "Đã phát": 2,
    "list": "1:2,0:3",
    "Nhịp": 3,
    "say": "Hết bản ghi"
  },
  "hint": "Thu dài:Thêm phím 3 và gắn mã màu khác.",
  "positions": [
    [
      -150,
      -80
    ],
    [
      175,
      -110
    ],
    [
      0,
      18
    ],
    [
      -20,
      -80
    ],
    [
      105,
      -80
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    26,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm THU để mở bản ghi mới. Giữ phím hình Nốt (1), thẻ 2 hoặc thẻ NGHỈ (0); mỗi 0,28 giây giữ thêm một nhịp, thả để ghi. Tối đa 6 đoạn. Bấm Bạn nhỏ dừng thu và phát lại tín hiệu trực quan theo đúng số nhịp, kể cả nghỉ; không phát âm.",
    "call": "Phát lại tín hiệu trực quan cả chỗ nghỉ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "hold": {
              "actor": 0,
              "x": -150,
              "y": -80,
              "until": {
                "Nhịp": 2
              }
            }
          },
          {
            "waitVar": {
              "Bận": 0
            }
          },
          {
            "hold": {
              "actor": 4,
              "x": 105,
              "y": -80,
              "until": {
                "Nhịp": 3
              }
            }
          },
          {
            "waitVar": {
              "Bận": 0
            }
          },
          {
            "actor": 1
          },
          {
            "delay": 2.1
          }
        ],
        "expect": {
          "Thu": 0,
          "Đã phát": 2,
          "list": "1:2,0:3",
          "Nhịp": 3,
          "say": "Hết bản ghi"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "hold": {
              "actor": 3,
              "x": -20,
              "y": -80,
              "until": {
                "Nhịp": 3
              }
            }
          },
          {
            "waitVar": {
              "Bận": 0
            }
          },
          {
            "actor": 1
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Thu": 0,
          "Đã phát": 1,
          "list": "2:3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "hold": {
              "actor": 0,
              "x": -150,
              "y": -80,
              "until": {
                "Nhịp": 2
              }
            }
          },
          {
            "waitVar": {
              "Bận": 0
            }
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Thu": 0,
          "Đã phát": 0,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      145,
      105
    ]
  },
  "varPositions": {
    "Thu": [
      165,
      6
    ],
    "Nốt": [
      165,
      34
    ],
    "Nhịp": [
      165,
      62
    ],
    "Đã phát": [
      165,
      90
    ]
  },
  "printCompact": true
});
