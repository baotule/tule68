makeLesson("S489", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "-",
          1,
          [
            "var",
            "A"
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
        "B",
        [
          "-",
          1,
          [
            "var",
            "B"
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
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -80,
        30
      ],
      [
        "width",
        20
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Dài nhất",
        0
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        8,
        [
          [
            "either",
            [
              ">",
              [
                "+",
                [
                  "×",
                  [
                    "var",
                    "A"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "SA"
                  ]
                ],
                [
                  "×",
                  [
                    "var",
                    "B"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "SB"
                  ]
                ]
              ],
              0
            ],
            [
              [
                "set",
                "Dài",
                0
              ],
              [
                "push",
                "Bận",
                "Dãy"
              ],
              [
                "penColor",
                "#bf655c"
              ]
            ],
            [
              [
                "add",
                "Dài",
                1
              ],
              [
                "push",
                "Trống",
                "Dãy"
              ],
              [
                "penColor",
                "#4bb8a0"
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
                      "Dài"
                    ]
                  ],
                  [
                    "set",
                    "Cuối",
                    [
                      "+",
                      8,
                      [
                        "var",
                        "i"
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "down"
          ],
          [
            "dx",
            25
          ],
          [
            "up"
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
        160,
        -80
      ],
      [
        "set",
        "Đầu",
        [
          "-",
          [
            "var",
            "Cuối"
          ],
          [
            "var",
            "Dài nhất"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "i",
    "Dài",
    "Dài nhất",
    "Đầu",
    "Cuối"
  ],
  "lists": {
    "Dãy": [],
    "SA": [
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "SB": [
      0,
      0,
      1,
      1,
      1,
      0,
      0,
      0
    ]
  },
  "hiddenVars": [
    "i",
    "Dài"
  ],
  "bugs": [
    {
      "path": [
        3,
        10,
        2,
        0,
        3,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Dài",
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 1,
    "B": 1,
    "Dài nhất": 3,
    "Đầu": 13,
    "Cuối": 16,
    "lines": 8,
    "penLength": 200,
    "list": "Bận,Bận,Bận,Bận,Bận,Trống,Trống,Trống"
  },
  "hint": "Hẹn thứ ba:Thử thêm một hẹn 14–15h.",
  "positions": [
    [
      -155,
      -135
    ],
    [
      160,
      -80
    ],
    [
      0,
      -115
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    29,
    100
  ],
  "layers": [
    3,
    4,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "8 ô giờ từ 8h đến 16h (ô1=8–9h). Bấm Bạn bật/tắt hẹn A 8–11h; bấm Sách bật/tắt hẹn B 10–13h. Bấm Đồng hồ: mỗi ô chỉ tính bận một lần dù trùng hai hẹn, tô đỏ ô bận, xanh ô trống và quét đoạn trống liên tiếp dài nhất, báo giờ đầu/cuối. Nếu bằng nhau giữ đoạn sớm hơn.",
    "call": "Lịch khoanh cả điểm đầu và cuối giờ nghỉ",
    "alt": 4,
    "gestures": [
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
            "actor": 1
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "A": 1,
          "B": 1,
          "Dài nhất": 3,
          "Đầu": 13,
          "Cuối": 16,
          "lines": 8,
          "penLength": 200,
          "list": "Bận,Bận,Bận,Bận,Bận,Trống,Trống,Trống"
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
            "delay": 0.7
          }
        ],
        "expect": {
          "A": 1,
          "B": 0,
          "Dài nhất": 5,
          "Đầu": 11,
          "Cuối": 16,
          "lines": 8,
          "penLength": 200,
          "list": "Bận,Bận,Bận,Trống,Trống,Trống,Trống,Trống"
        }
      },
      {
        "kind": "timeline",
        "steps": [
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
          "A": 0,
          "B": 1,
          "Dài nhất": 3,
          "Đầu": 13,
          "Cuối": 16,
          "lines": 8,
          "penLength": 200,
          "list": "Trống,Trống,Bận,Bận,Bận,Trống,Trống,Trống"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "A": 0,
          "B": 0,
          "Dài nhất": 8,
          "Đầu": 8,
          "Cuối": 16,
          "lines": 8,
          "penLength": 200,
          "list": "Trống,Trống,Trống,Trống,Trống,Trống,Trống,Trống"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      140,
      245
    ]
  },
  "varPositions": {
    "A": [
      160,
      6
    ],
    "B": [
      275,
      6
    ],
    "Dài nhất": [
      160,
      34
    ],
    "Đầu": [
      160,
      62
    ],
    "Cuối": [
      275,
      62
    ]
  },
  "printCompact": true,
  "pen": true
});
