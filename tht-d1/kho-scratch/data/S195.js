makeLesson("S195", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bước",
        30
      ],
      [
        "set",
        "Mẫu",
        0
      ],
      [
        "set",
        "Cạnh",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Dư",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn mẫu"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "up"
      ],
      [
        "clear"
      ],
      [
        "go",
        -120,
        -80
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Bước",
        [
          "+",
          30,
          [
            "mod",
            [
              "-",
              [
                "+",
                [
                  "var",
                  "Bước"
                ],
                10
              ],
              30
            ],
            30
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
        "set",
        "Mẫu",
        [
          "-",
          1,
          [
            "var",
            "Mẫu"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Mẫu ",
          [
            "var",
            "Mẫu"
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
        "send",
        "Viền"
      ]
    ],
    [
      0,
      [
        "receive",
        "Viền"
      ],
      [
        "clear"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "up"
      ],
      [
        "go",
        -120,
        -80
      ],
      [
        "dir",
        90
      ],
      [
        "set",
        "Cạnh",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Dư",
        [
          "mod",
          160,
          [
            "var",
            "Bước"
          ]
        ]
      ],
      [
        "set",
        "Đoạn",
        [
          "/",
          [
            "-",
            160,
            [
              "var",
              "Dư"
            ]
          ],
          [
            "var",
            "Bước"
          ]
        ]
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "repeat",
        4,
        [
          [
            "add",
            "Cạnh",
            1
          ],
          [
            "repeat",
            [
              "var",
              "Đoạn"
            ],
            [
              [
                "turn",
                -90
              ],
              [
                "move",
                [
                  "+",
                  8,
                  [
                    "×",
                    5,
                    [
                      "var",
                      "Mẫu"
                    ]
                  ]
                ]
              ],
              [
                "turn",
                90
              ],
              [
                "move",
                [
                  "var",
                  "Bước"
                ]
              ],
              [
                "turn",
                90
              ],
              [
                "move",
                [
                  "+",
                  8,
                  [
                    "×",
                    5,
                    [
                      "var",
                      "Mẫu"
                    ]
                  ]
                ]
              ],
              [
                "turn",
                -90
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Dư"
              ],
              0
            ],
            [
              [
                "move",
                [
                  "var",
                  "Dư"
                ]
              ]
            ]
          ],
          [
            "add",
            "Tổng",
            [
              "var",
              "Dư"
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                "Cạnh ",
                [
                  "var",
                  "Cạnh"
                ]
              ],
              [
                "join",
                " dư ",
                [
                  "var",
                  "Dư"
                ]
              ]
            ],
            "Dãy"
          ],
          [
            "turn",
            -90
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "set",
        "Báo",
        [
          "join",
          "Dư cuối ",
          [
            "var",
            "Dư"
          ]
        ]
      ],
      [
        "send",
        "Xong"
      ]
    ],
    [
      4,
      [
        "receive",
        "Xong"
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ]
  ],
  "vars": [
    "Bước",
    "Cạnh",
    "Đoạn",
    "Dư",
    "Tổng",
    "i",
    "Báo",
    "Mẫu"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Mẫu",
    "Cạnh",
    "Đoạn",
    "Tổng",
    "Báo"
  ],
  "bugs": [
    {
      "path": [
        4,
        9
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Dư",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 30,
    "Cạnh": 4,
    "Dư": 10,
    "Tổng": 40,
    "x": -120,
    "y": -80,
    "lines": 64,
    "penLength": 960,
    "list": "Cạnh 1 dư 10,Cạnh 2 dư 10,Cạnh 3 dư 10,Cạnh 4 dư 10"
  },
  "hint": "Khung khác:Đổi cạnh 160 thành 180.",
  "positions": [
    [
      -120,
      -80
    ],
    [
      -170,
      -132
    ],
    [
      70,
      -130
    ],
    [
      170,
      -125
    ],
    [
      -10,
      110
    ]
  ],
  "upright": true,
  "sizes": [
    14,
    25,
    25,
    27,
    42
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để chọn bước mẫu 30,40,50. Bấm Đồng hồ đổi mẫu vuông/nhô. Bấm Bạn nhỏ: Bút đi bốn cạnh hình vuông dài 160. Mỗi cạnh lặp mẫu theo số đoạn nguyên vừa đủ; vẽ phần dư bằng nét thẳng, quay 90° chính xác. Cờ báo tổng phần dư, cờ xanh xóa.",
    "call": "Báo khoảng thừa ở cạnh cuối",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "Bước": 30,
          "Cạnh": 4,
          "Dư": 10,
          "Tổng": 40,
          "x": -120,
          "y": -80,
          "lines": 64,
          "penLength": 960,
          "list": "Cạnh 1 dư 10,Cạnh 2 dư 10,Cạnh 3 dư 10,Cạnh 4 dư 10"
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
            "delay": 5
          }
        ],
        "expect": {
          "Bước": 40,
          "Cạnh": 4,
          "Dư": 0,
          "Tổng": 0,
          "x": -120,
          "y": -80,
          "lines": 48,
          "penLength": 896
        }
      },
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
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "Bước": 50,
          "Cạnh": 4,
          "Dư": 10,
          "Tổng": 40,
          "x": -120,
          "y": -80,
          "lines": 40,
          "penLength": 952
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      340,
      110,
      125,
      145
    ]
  },
  "printCompact": true,
  "pen": true
});
