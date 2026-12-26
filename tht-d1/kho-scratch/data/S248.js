makeLesson("S248", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Vào",
        5
      ],
      [
        "set",
        "Ra",
        1
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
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
            "Vào",
            [
              "-",
              6,
              [
                "var",
                "Vào"
              ]
            ]
          ],
          [
            "nextCostume"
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
            "Ra",
            [
              "-",
              6,
              [
                "var",
                "Ra"
              ]
            ]
          ],
          [
            "nextCostume"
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
            "send",
            "Xóa"
          ]
        ]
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
        "Nước",
        6
      ],
      [
        "set",
        "Tổng vào",
        0
      ],
      [
        "set",
        "Tổng ra",
        0
      ],
      [
        "set",
        "Tràn",
        0
      ],
      [
        "set",
        "Cạn",
        0
      ],
      [
        "set",
        "Phút",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Mực"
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
            "together",
            "Chạy"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Chạy"
      ],
      [
        "send",
        "Xóa"
      ],
      [
        "repeat",
        6,
        [
          [
            "add",
            "Phút",
            1
          ],
          [
            "add",
            "Tổng vào",
            [
              "var",
              "Vào"
            ]
          ],
          [
            "add",
            "Nước",
            [
              "var",
              "Vào"
            ]
          ],
          [
            "set",
            "Thực ra",
            [
              "var",
              "Ra"
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Nước"
              ],
              [
                "var",
                "Thực ra"
              ]
            ],
            [
              [
                "set",
                "Thực ra",
                [
                  "var",
                  "Nước"
                ]
              ]
            ]
          ],
          [
            "add",
            "Tổng ra",
            [
              "var",
              "Thực ra"
            ]
          ],
          [
            "add",
            "Nước",
            [
              "-",
              0,
              [
                "var",
                "Thực ra"
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Nước"
              ],
              12
            ],
            [
              [
                "add",
                "Tràn",
                [
                  "-",
                  [
                    "var",
                    "Nước"
                  ],
                  12
                ]
              ],
              [
                "set",
                "Nước",
                12
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Nước"
              ],
              0
            ],
            [
              [
                "add",
                "Cạn",
                1
              ]
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                "Phút ",
                [
                  "var",
                  "Phút"
                ]
              ],
              [
                "join",
                ": ",
                [
                  "var",
                  "Nước"
                ]
              ]
            ],
            "Dãy"
          ],
          [
            "send",
            "Mực"
          ],
          [
            "wait",
            0.25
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
      5,
      [
        "receive",
        "Mực"
      ],
      [
        "sety",
        [
          "+",
          -85,
          [
            "×",
            12,
            [
              "var",
              "Nước"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Vào",
    "Ra",
    "Nước",
    "Tổng vào",
    "Tổng ra",
    "Tràn",
    "Cạn",
    "Phút",
    "Thực ra",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Thực ra",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        8,
        3,
        2,
        7,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Nước",
        13
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Vào": 5,
    "Ra": 1,
    "Nước": 12,
    "Tổng vào": 30,
    "Tổng ra": 6,
    "Tràn": 18,
    "Cạn": 0,
    "Phút": 6,
    "sixthY": 59,
    "list": "Phút 1: 10,Phút 2: 12,Phút 3: 12,Phút 4: 12,Phút 5: 12,Phút 6: 12"
  },
  "hint": "Bể rộng hơn:Đổi sức chứa 15 và dự đoán lượng tràn mới.",
  "positions": [
    [
      -175,
      -125
    ],
    [
      55,
      -125
    ],
    [
      0,
      -15
    ],
    [
      -145,
      35
    ],
    [
      145,
      35
    ],
    [
      0,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    22,
    100,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    1,
    3,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bể tối đa 12, có 6 đơn vị ban đầu. Bấm hai van chọn tốc độ vào/ra 1 hoặc 5 mỗi phút. Bấm Ếch chạy 6 phút: tính nước ròng, nếu trên 12 cộng tràn, nếu dưới 0 giảm lượng ra thực tế còn đủ để bể cạn. Ghi số phút chạm 0, tổng vào/ra và mực thật. Cá xóa lượt.",
    "call": "Ghi tổng nước tràn và số phút cạn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Vào": 5,
          "Ra": 1,
          "Nước": 12,
          "Tổng vào": 30,
          "Tổng ra": 6,
          "Tràn": 18,
          "Cạn": 0,
          "Phút": 6,
          "sixthY": 59,
          "list": "Phút 1: 10,Phút 2: 12,Phút 3: 12,Phút 4: 12,Phút 5: 12,Phút 6: 12"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Vào": 1,
          "Ra": 5,
          "Nước": 0,
          "Tổng vào": 6,
          "Tổng ra": 12,
          "Tràn": 0,
          "Cạn": 5,
          "sixthY": -85
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Vào": 5,
          "Ra": 5,
          "Nước": 6,
          "Tổng vào": 30,
          "Tổng ra": 30,
          "Tràn": 0,
          "Cạn": 0,
          "sixthY": -13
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
              "Phút": 6
            }
          },
          {
            "delay": 0.5
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Nước": 6,
          "Tràn": 0,
          "Cạn": 0,
          "Phút": 0,
          "list": "",
          "sixthY": -13
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      326,
      190,
      148,
      125
    ]
  },
  "varPositions": {
    "Vào": [
      6,
      6
    ],
    "Ra": [
      6,
      34
    ],
    "Nước": [
      180,
      6
    ],
    "Tổng vào": [
      180,
      34
    ],
    "Tổng ra": [
      180,
      62
    ],
    "Tràn": [
      6,
      62
    ],
    "Cạn": [
      6,
      90
    ],
    "Phút": [
      180,
      90
    ]
  },
  "printCompact": true
});
