makeLesson("S224", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Giây",
        0
      ],
      [
        "set",
        "Vạch",
        20
      ],
      [
        "set",
        "Vòi",
        7
      ],
      [
        "set",
        "Mực",
        0
      ],
      [
        "set",
        "Chạm",
        0
      ],
      [
        "set",
        "Lần",
        0
      ],
      [
        "say",
        "Chọn giây"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Giây"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "send",
                "Rót"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Rót"
      ],
      [
        "repeat",
        [
          "var",
          "Giây"
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Chạm"
              ],
              0
            ],
            [
              [
                "add",
                "Mực",
                [
                  "var",
                  "Vòi"
                ]
              ],
              [
                "add",
                "Lần",
                1
              ],
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Mực"
                  ],
                  [
                    "var",
                    "Vạch"
                  ]
                ],
                [
                  [
                    "set",
                    "Chạm",
                    [
                      "var",
                      "Lần"
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Chạm"
          ],
          0
        ],
        [
          [
            "send",
            "Báo"
          ]
        ],
        [
          [
            "say",
            "Chưa tới"
          ]
        ]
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
          "Giây ",
          [
            "var",
            "Chạm"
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
        "go",
        20,
        -50
      ]
    ],
    [
      3,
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
        "receive",
        "Báo"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "add",
        "Giây",
        1
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Giây",
    "Vạch",
    "Vòi",
    "Mực",
    "Chạm",
    "Lần"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        0,
        5
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Vòi",
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -100,
    "y": 30,
    "startX": -100,
    "Giây": 4,
    "Mực": 21,
    "Chạm": 3,
    "Lần": 3,
    "Vòi": 7,
    "Vạch": 20,
    "Khóa": 1,
    "say": "Giây 3"
  },
  "hint": "Mỗi giây chỉ 5:Đổi Vòi từ 7 thành 5.",
  "positions": [
    [
      -100,
      30
    ],
    [
      130,
      -40
    ],
    [
      20,
      -50
    ],
    [
      20,
      50
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    70,
    55
  ],
  "layers": [
    4,
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Giọt nước để chọn số giây, rồi bấm Ếch. Bốn giây thì mực vượt vạch ở giây 3. Hai giây thì chưa tới. Bấm Ếch khi chưa chọn thì được nhắc.",
    "call": "Báo giây đầu tiên chạm vạch",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -100,
          "y": 30,
          "startX": -100,
          "Giây": 4,
          "Mực": 21,
          "Chạm": 3,
          "Lần": 3,
          "Vòi": 7,
          "Vạch": 20,
          "Khóa": 1,
          "say": "Giây 3"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -100,
          "y": 30,
          "startX": -100,
          "Giây": 2,
          "Mực": 14,
          "Chạm": 0,
          "Lần": 2,
          "Vòi": 7,
          "Vạch": 20,
          "Khóa": 1,
          "say": "Chưa tới"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -100,
          "y": 30,
          "startX": -100,
          "Giây": 0,
          "Mực": 0,
          "Chạm": 0,
          "Lần": 0,
          "Vòi": 7,
          "Vạch": 20,
          "Khóa": 0,
          "say": "Chưa chọn"
        }
      }
    ]
  }
});
