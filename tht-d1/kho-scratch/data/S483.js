makeLesson("S483", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Trước",
        0
      ],
      [
        "set",
        "Khoảng",
        0
      ],
      [
        "set",
        "Dài nhất",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Giây",
        0
      ],
      [
        "set",
        "Đỉnh",
        0
      ],
      [
        "set",
        "Chạy",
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
          "=",
          [
            "var",
            "Chạy"
          ],
          0
        ],
        [
          [
            "reset"
          ],
          [
            "set",
            "Chạy",
            1
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Chạy"
              ],
              1
            ],
            [
              [
                "set",
                "Giây",
                [
                  "math",
                  "floor",
                  [
                    "timer"
                  ]
                ]
              ],
              [
                "if",
                [
                  "contains",
                  [
                    "var",
                    "Giây"
                  ],
                  "Mốc"
                ],
                [
                  [
                    "set",
                    "Đỉnh",
                    [
                      "var",
                      "Giây"
                    ]
                  ],
                  [
                    "go",
                    0,
                    65
                  ]
                ]
              ],
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Giây"
                  ],
                  [
                    "+",
                    [
                      "var",
                      "Đỉnh"
                    ],
                    1
                  ]
                ],
                [
                  [
                    "set",
                    "Đỉnh",
                    0
                  ],
                  [
                    "go",
                    0,
                    -35
                  ]
                ]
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
          ">",
          [
            "var",
            "Đỉnh"
          ],
          0
        ],
        [
          [
            "if",
            [
              ">",
              [
                "var",
                "Đỉnh"
              ],
              [
                "var",
                "Trước"
              ]
            ],
            [
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Trước"
                  ],
                  0
                ],
                [
                  [
                    "set",
                    "Khoảng",
                    [
                      "-",
                      [
                        "var",
                        "Đỉnh"
                      ],
                      [
                        "var",
                        "Trước"
                      ]
                    ]
                  ],
                  [
                    "push",
                    [
                      "var",
                      "Khoảng"
                    ],
                    "Dãy"
                  ],
                  [
                    "if",
                    [
                      ">",
                      [
                        "var",
                        "Khoảng"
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
                          "Khoảng"
                        ]
                      ]
                    ]
                  ]
                ]
              ],
              [
                "set",
                "Trước",
                [
                  "var",
                  "Đỉnh"
                ]
              ],
              [
                "add",
                "Số",
                1
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giây",
    "Đỉnh",
    "Trước",
    "Khoảng",
    "Dài nhất",
    "Số",
    "Chạy"
  ],
  "lists": {
    "Mốc": [
      2,
      6,
      11,
      15
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Trước",
    "Chạy"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        0,
        2,
        0,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Khoảng",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Số": 3,
    "Khoảng": 5,
    "Dài nhất": 5,
    "list": "4,5"
  },
  "hint": "Đổi sóng:Thay các mốc trong danh sách.",
  "positions": [
    [
      -10,
      -125
    ],
    [
      145,
      -90
    ],
    [
      0,
      -35
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thuyền một lần để bắt đầu. Phao nhô lên ở các đỉnh sóng vào giây 2, 6, 11, 15, ở trên đỉnh khoảng hai giây. Bấm lúc phao cao; ghi thời điểm bắt đầu đỉnh, không phải lúc bấm. Không tính bấm thấp hoặc bấm hai lần cùng đỉnh. Cá báo khoảng giữa hai đỉnh liên tiếp đã bấm, giữ khoảng dài nhất.",
    "call": "Báo khoảng nghỉ dài nhất giữa hai sóng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Đỉnh": 2
            }
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Phao"
          },
          {
            "waitVar": {
              "Đỉnh": 6
            }
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Phao"
          },
          {
            "waitVar": {
              "Đỉnh": 11
            }
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Phao"
          }
        ],
        "expect": {
          "Số": 3,
          "Khoảng": 5,
          "Dài nhất": 5,
          "list": "4,5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Đỉnh": 2
            }
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Phao"
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Phao"
          },
          {
            "waitVar": {
              "Đỉnh": 6
            }
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Phao"
          }
        ],
        "expect": {
          "Số": 2,
          "Dài nhất": 4,
          "list": "4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Giây": 4
            }
          },
          {
            "point": [
              0,
              -35
            ],
            "name": "Phao"
          },
          {
            "waitVar": {
              "Đỉnh": 6
            }
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Phao"
          },
          {
            "waitVar": {
              "Đỉnh": 11
            }
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Phao"
          }
        ],
        "expect": {
          "Số": 2,
          "Dài nhất": 5,
          "list": "5"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      12,
      150,
      145
    ]
  },
  "printCompact": true
});
