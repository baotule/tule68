makeLesson("S390", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Màn",
        1
      ],
      [
        "set",
        "Đã khôi phục",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Khuyết",
        0
      ],
      [
        "set",
        "Chọn",
        1
      ],
      [
        "set",
        "Pha",
        0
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
        "set",
        "Chọn",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Chọn"
            ],
            5
          ]
        ]
      ],
      [
        "nextCostume"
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
              "Pha"
            ],
            0
          ],
          [
            "<",
            [
              "var",
              "Màn"
            ],
            4
          ]
        ],
        [
          [
            "set",
            "Pha",
            1
          ],
          [
            "together",
            "Xem"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xem"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        5,
        [
          [
            "push",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Mẫu"
            ],
            "Dãy"
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "wait",
        1
      ],
      [
        "set",
        "Khuyết",
        1
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Màn"
          ],
          1
        ],
        [
          [
            "replace",
            2,
            "?",
            "Dãy"
          ]
        ],
        [
          [
            "set",
            "Khuyết",
            2
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Màn"
              ],
              2
            ],
            [
              [
                "replace",
                1,
                "?",
                "Dãy"
              ],
              [
                "replace",
                4,
                "?",
                "Dãy"
              ]
            ],
            [
              [
                "replace",
                3,
                "?",
                "Dãy"
              ],
              [
                "replace",
                5,
                "?",
                "Dãy"
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "Pha",
        2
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
            "Pha"
          ],
          2
        ],
        [
          [
            "set",
            "Vị trí",
            [
              "itemnum",
              "?",
              "Dãy"
            ]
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
                "replace",
                [
                  "var",
                  "Vị trí"
                ],
                [
                  "var",
                  "Chọn"
                ],
                "Dãy"
              ],
              [
                "add",
                "Đã khôi phục",
                1
              ],
              [
                "add",
                "Khuyết",
                -1
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Khuyết"
                  ],
                  0
                ],
                [
                  [
                    "add",
                    "Màn",
                    1
                  ],
                  [
                    "set",
                    "Pha",
                    0
                  ],
                  [
                    "say",
                    "Khôi phục đủ"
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
                "say",
                "Chưa đúng"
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
        "send",
        "Báo"
      ]
    ],
    [
      1,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Còn khuyết ",
          [
            "var",
            "Khuyết"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Màn",
    "Đã khôi phục",
    "Sai",
    "Khuyết",
    "Chọn",
    "Pha",
    "i",
    "Vị trí"
  ],
  "lists": {
    "Mẫu": [
      3,
      1,
      4,
      2,
      5
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Pha",
    "Vị trí"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        0,
        2
      ],
      "kind": "variable",
      "wrong": [
        "itemnum",
        1,
        "Dãy"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Màn": 3,
    "Đã khôi phục": 3,
    "Sai": 0,
    "Khuyết": 0,
    "Pha": 0,
    "list": "3,1,4,2,5"
  },
  "hint": "Màn 4:Thử ba ô khuyết cùng lúc.",
  "positions": [
    [
      -170,
      45
    ],
    [
      170,
      -110
    ],
    [
      -155,
      -104
    ],
    [
      0,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    27,
    100,
    95
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Xem dãy: ghi nhớ 5 số trong 1 giây rồi ô khuyết biến mất. Màn 1 khuyết ô 2; màn 2 khuyết ô 1 và 4; màn 3 khuyết ô 3 và 5. Bấm thẻ chọn số 1–5, bấm Bạn để điền ô ? đầu tiên. Sai không thay dãy, đúng hết mở màn sau; không xóa khi chưa khôi phục.",
    "call": "Báo số ô khuyết phục hồi cùng lúc",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.5
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.5
          },
          {
            "actor": 2
          },
          {
            "actor": 2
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
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Màn": 3,
          "Đã khôi phục": 3,
          "Sai": 0,
          "Khuyết": 0,
          "Pha": 0,
          "list": "3,1,4,2,5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.5
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Màn": 1,
          "Đã khôi phục": 0,
          "Sai": 1,
          "Khuyết": 1,
          "Pha": 2,
          "list": "3,?,4,2,5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.5
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Màn": 2,
          "Đã khôi phục": 1,
          "Khuyết": 2,
          "list": "?,1,4,?,5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.5
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Màn": 2,
          "Đã khôi phục": 1,
          "Sai": 0,
          "Khuyết": 0,
          "list": "3,1,4,2,5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 1.5
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.5
          },
          {
            "actor": 2
          },
          {
            "actor": 2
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
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.5
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Màn": 4,
          "Đã khôi phục": 5,
          "Sai": 0,
          "Khuyết": 0,
          "Pha": 0,
          "list": "3,1,4,2,5",
          "thirdWear": 5
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      160,
      90,
      170,
      160
    ]
  },
  "varPositions": {
    "Màn": [
      6,
      6
    ],
    "Đã khôi phục": [
      145,
      6
    ],
    "Sai": [
      285,
      6
    ],
    "Khuyết": [
      6,
      34
    ],
    "Chọn": [
      145,
      34
    ]
  },
  "printCompact": true
});
