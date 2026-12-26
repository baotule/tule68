makeLesson("S391", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Trước"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "Trạm",
        1
      ],
      [
        "set",
        "Giờ",
        8
      ],
      [
        "set",
        "Kết quả",
        "Chờ"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        3,
        [
          [
            "replace",
            [
              "var",
              "i"
            ],
            0,
            "Đã"
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "go",
        -140,
        -65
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
            "wipe",
            "Trước"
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
                "push",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Dãy"
                ],
                "Trước"
              ],
              [
                "add",
                "i",
                1
              ]
            ]
          ],
          [
            "send",
            "Mới"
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
        "set",
        "Chọn",
        1
      ],
      [
        "send",
        "Nạp"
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
        "Nạp"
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
        "Nạp"
      ]
    ],
    [
      0,
      [
        "receive",
        "Nạp"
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
                "Bận"
              ],
              0
            ],
            [
              "=",
              [
                "var",
                "Chọn"
              ],
              [
                "var",
                "Trạm"
              ]
            ]
          ],
          [
            "=",
            [
              "item",
              [
                "var",
                "Chọn"
              ],
              "Đã"
            ],
            0
          ]
        ],
        [
          [
            "replace",
            [
              "var",
              "Chọn"
            ],
            1,
            "Đã"
          ],
          [
            "add",
            "Giờ",
            3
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
              "Trạm"
            ],
            4
          ]
        ],
        [
          [
            "either",
            [
              "not",
              [
                "<",
                [
                  "var",
                  "Giờ"
                ],
                [
                  "item",
                  [
                    "var",
                    "Trạm"
                  ],
                  "Chi"
                ]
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
                "Giờ",
                [
                  "×",
                  -1,
                  [
                    "item",
                    [
                      "var",
                      "Trạm"
                    ],
                    "Chi"
                  ]
                ]
              ],
              [
                "add",
                "Trạm",
                1
              ],
              [
                "glide",
                0.3,
                [
                  "item",
                  [
                    "var",
                    "Trạm"
                  ],
                  "XX"
                ],
                -65
              ],
              [
                "push",
                [
                  "var",
                  "Giờ"
                ],
                "Dãy"
              ],
              [
                "set",
                "Kết quả",
                "Đi"
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Trạm"
                  ],
                  4
                ],
                [
                  [
                    "set",
                    "Kết quả",
                    "Đích"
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
              [
                "set",
                "Kết quả",
                "Thiếu giờ"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trạm",
    "Giờ",
    "Kết quả",
    "Bận",
    "i",
    "Chọn"
  ],
  "lists": {
    "Đã": [
      0,
      0,
      0
    ],
    "Chi": [
      5,
      6,
      4
    ],
    "XX": [
      -140,
      0,
      140,
      195
    ],
    "Dãy": [],
    "Trước": []
  },
  "hiddenVars": [
    "Bận",
    "i",
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "replace",
        [
          "var",
          "Chọn"
        ],
        0,
        "Đã"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trạm": 4,
    "Giờ": 2,
    "Kết quả": "Đích",
    "list": "6,3,2",
    "x": 195
  },
  "hint": "Chi phí khác:Thử chặng giữa 8 giờ.",
  "positions": [
    [
      -140,
      -65
    ],
    [
      175,
      -125
    ],
    [
      -140,
      15
    ],
    [
      0,
      15
    ],
    [
      140,
      15
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    25,
    100,
    100,
    100
  ],
  "layers": [
    4,
    3,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thỏ bắt đầu trạm 1 với 8 giờ mô phỏng. Bấm trạm đang đứng để nhận +3 giờ một lần (trạm khác không tính). Bấm Thỏ đi chặng kế với chi phí 5,6,4 giờ; thiếu thì dừng, có thể nhận tiếp sức chưa dùng rồi thử. Xe bắt đầu lượt mới, lưu Dãy giờ còn từng chặng vào Trước.",
    "call": "So thời gian từng chặng với lượt trước",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Trạm": 4,
          "Giờ": 2,
          "Kết quả": "Đích",
          "list": "6,3,2",
          "x": 195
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
          },
          {
            "delay": 0.6
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Trạm": 2,
          "Giờ": 3,
          "Kết quả": "Thiếu giờ",
          "list": "3",
          "x": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Trạm": 2,
          "Giờ": 3,
          "list": "3",
          "previousList": "6,3",
          "x": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      95,
      90
    ],
    "Trước": [
      375,
      6,
      95,
      90
    ]
  },
  "varPositions": {
    "Trạm": [
      112,
      6
    ],
    "Giờ": [
      225,
      6
    ],
    "Kết quả": [
      112,
      34
    ]
  },
  "printCompact": true
});
