makeLesson("S338", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đang",
        0
      ],
      [
        "set",
        "i",
        0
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
        "Vị",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        0,
        25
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
            "Đang"
          ],
          0
        ],
        [
          [
            "set",
            "Đang",
            1
          ],
          [
            "send",
            "Đổi"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đổi"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "set",
        "Vị",
        0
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
        "wipe",
        "Dãy"
      ],
      [
        "go",
        0,
        25
      ],
      [
        "repeat",
        5,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Chọn",
            0
          ],
          [
            "set",
            "Nốt",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Đề"
            ]
          ],
          [
            "reset"
          ],
          [
            "waitFor",
            [
              "hoặc",
              [
                ">",
                [
                  "var",
                  "Chọn"
                ],
                0
              ],
              [
                ">",
                [
                  "timer"
                ],
                3
              ]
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
                "+",
                1,
                [
                  ">",
                  [
                    "var",
                    "Nốt"
                  ],
                  60
                ]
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
                  "var",
                  "Chọn"
                ],
                "Dãy"
              ],
              [
                "dx",
                [
                  "×",
                  30,
                  [
                    "-",
                    [
                      "×",
                      2,
                      [
                        "var",
                        "Chọn"
                      ]
                    ],
                    3
                  ]
                ]
              ],
              [
                "set",
                "Vị",
                [
                  "pos"
                ]
              ],
              [
                "together",
                "Sáng"
              ]
            ],
            [
              [
                "add",
                "Sai",
                1
              ],
              [
                "push",
                0,
                "Dãy"
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "Đang",
        0
      ],
      [
        "say",
        [
          "join",
          "Đúng ",
          [
            "var",
            "Đúng"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Sáng"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "wait",
        0.2
      ],
      [
        "wear",
        "Một"
      ]
    ]
  ],
  "vars": [
    "i",
    "Nốt",
    "Chọn",
    "Đúng",
    "Sai",
    "Vị",
    "Đang"
  ],
  "lists": {
    "Đề": [
      70,
      40,
      70,
      40,
      70
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn",
    "Đang"
  ],
  "bugs": [
    {
      "path": [
        4,
        8,
        2,
        5,
        1,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        ">",
        [
          "var",
          "Nốt"
        ],
        80
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đúng": 5,
    "Sai": 0,
    "Vị": 30,
    "x": 30,
    "i": 5,
    "list": "2,1,2,1,2",
    "say": "Đúng 5"
  },
  "hint": "Ngưỡng sai:Đổi 60 thành 80.",
  "positions": [
    [
      0,
      25
    ],
    [
      -75,
      95
    ],
    [
      -140,
      -90
    ],
    [
      140,
      -90
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    48
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Nốt nhạc để bắt đầu. Mỗi lượt hiện tín hiệu 70 (cao/phải) hoặc 40 (thấp/trái) trong tối đa 3 giây; nhịp chốt ngay khi chọn; không cần loa. Bấm Thẻ số cho trái, Hoa cho phải trong thời gian đó. Ong chỉ đổi vị trí khi đúng. Danh sách đánh dấu đáp án theo lượt.",
    "call": "Chuỗi hoa sáng theo đáp án nhạc",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "waitVar": {
              "i": 1,
              "Nốt": 70,
              "Chọn": 0
            }
          },
          {
            "actor": 3
          },
          {
            "waitVar": {
              "i": 2,
              "Nốt": 40,
              "Chọn": 0
            }
          },
          {
            "actor": 2
          },
          {
            "waitVar": {
              "i": 3,
              "Nốt": 70,
              "Chọn": 0
            }
          },
          {
            "actor": 3
          },
          {
            "waitVar": {
              "i": 4,
              "Nốt": 40,
              "Chọn": 0
            }
          },
          {
            "actor": 2
          },
          {
            "waitVar": {
              "i": 5,
              "Nốt": 70,
              "Chọn": 0
            }
          },
          {
            "actor": 3
          },
          {
            "waitVar": {
              "Đang": 0
            }
          }
        ],
        "expect": {
          "Đúng": 5,
          "Sai": 0,
          "Vị": 30,
          "x": 30,
          "i": 5,
          "list": "2,1,2,1,2",
          "say": "Đúng 5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "waitVar": {
              "i": 1,
              "Nốt": 70,
              "Chọn": 0
            }
          },
          {
            "actor": 2
          },
          {
            "waitVar": {
              "i": 2,
              "Nốt": 40,
              "Chọn": 0
            }
          },
          {
            "actor": 2
          },
          {
            "waitVar": {
              "i": 3,
              "Nốt": 70,
              "Chọn": 0
            }
          },
          {
            "actor": 3
          },
          {
            "waitVar": {
              "i": 4,
              "Nốt": 40,
              "Chọn": 0
            }
          },
          {
            "actor": 2
          },
          {
            "waitVar": {
              "i": 5,
              "Nốt": 70,
              "Chọn": 0
            }
          },
          {
            "actor": 3
          },
          {
            "waitVar": {
              "Đang": 0
            }
          }
        ],
        "expect": {
          "Đúng": 4,
          "Sai": 1,
          "Vị": 0,
          "x": 0,
          "i": 5,
          "list": "0,1,2,1,2",
          "say": "Đúng 4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "waitVar": {
              "Đang": 0
            }
          }
        ],
        "expect": {
          "Đúng": 0,
          "Sai": 5,
          "Vị": 0,
          "x": 0,
          "i": 5,
          "list": "0,0,0,0,0",
          "say": "Đúng 0"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      355,
      5,
      100,
      178
    ]
  },
  "dense": true
});
