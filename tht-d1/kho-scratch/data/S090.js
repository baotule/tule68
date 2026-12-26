makeLesson("S090", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Người",
        "Chưa"
      ],
      [
        "set",
        "Sự việc",
        1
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
      ],
      [
        "set",
        "Biết",
        "Chưa đủ"
      ],
      [
        "wipe",
        "Dãy"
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
        "set",
        "Sự việc",
        [
          "-",
          3,
          [
            "var",
            "Sự việc"
          ]
        ]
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
      ],
      [
        "set",
        "Biết",
        "Chưa đủ"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Cảnh"
      ]
    ],
    [
      2,
      [
        "receive",
        "Cảnh"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Sự việc"
          ],
          1
        ],
        [
          [
            "go",
            0,
            -90
          ],
          [
            "wear",
            "Một"
          ]
        ],
        [
          [
            "go",
            0,
            -15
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
        "receive",
        "Cảnh"
      ],
      [
        "say",
        ""
      ]
    ],
    [
      1,
      [
        "receive",
        "Cảnh"
      ],
      [
        "say",
        ""
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Người",
        "Trái"
      ],
      [
        "set",
        "A",
        1
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Sự việc"
          ],
          1
        ],
        [
          [
            "say",
            "Thấy vết chân"
          ]
        ],
        [
          [
            "say",
            "Thấy bạn đi xa"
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
        "set",
        "Người",
        "Phải"
      ],
      [
        "set",
        "B",
        1
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Sự việc"
          ],
          1
        ],
        [
          [
            "say",
            "Thấy gió mạnh"
          ]
        ],
        [
          [
            "say",
            "Thấy thư trên bàn"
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
        "wipe",
        "Dãy"
      ],
      [
        "either",
        [
          "=",
          [
            "+",
            [
              "var",
              "A"
            ],
            [
              "var",
              "B"
            ]
          ],
          2
        ],
        [
          [
            "set",
            "Biết",
            "Đủ hai phía"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Sự việc"
              ],
              1
            ],
            [
              [
                "push",
                "Trái: vết chân",
                "Dãy"
              ],
              [
                "push",
                "Phải: gió mạnh",
                "Dãy"
              ],
              [
                "push",
                "Chưa rõ ai làm rơi",
                "Dãy"
              ]
            ],
            [
              [
                "push",
                "Trái: bạn đi xa",
                "Dãy"
              ],
              [
                "push",
                "Phải: thư trên bàn",
                "Dãy"
              ],
              [
                "push",
                "Chưa rõ ai đặt",
                "Dãy"
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Biết",
            "Chưa đủ"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Người",
    "Sự việc",
    "A",
    "B",
    "Biết"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "A",
    "B"
  ],
  "bugs": [
    {
      "path": [
        7,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "+",
          [
            "var",
            "A"
          ],
          [
            "var",
            "B"
          ]
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Sự việc": 1,
    "A": 1,
    "B": 0,
    "Biết": "Chưa đủ",
    "list": ""
  },
  "hint": "Thêm góc nhìn:Thêm người ở giữa, chỉ ghép khi cả ba đã kể.",
  "positions": [
    [
      -135,
      5
    ],
    [
      135,
      5
    ],
    [
      0,
      -90
    ],
    [
      0,
      125
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    70,
    60
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cùng một sự việc: lá thư rơi cạnh cờ. Bấm Bạn nhỏ kể từ phía trái, Bạn đồng hành kể từ phía phải; mỗi người chỉ thấy một phần (vết chân hoặc gió). Bấm Cờ đổi sự việc giữa lá thư rơi và lá thư được đặt. Bấm Lá thư khi cả hai đã kể để ghép lời, phân biệt điều quan sát và kết luận.",
    "call": "Đặt hai lời kể cạnh nhau tìm hiểu lầm",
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
          }
        ],
        "expect": {
          "Sự việc": 1,
          "A": 1,
          "B": 0,
          "Biết": "Chưa đủ",
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Người": "Trái",
          "Biết": "Đủ hai phía",
          "list": "Trái: vết chân,Phải: gió mạnh,Chưa rõ ai làm rơi"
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
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Sự việc": 2,
          "thirdY": -15,
          "Biết": "Đủ hai phía",
          "list": "Trái: bạn đi xa,Phải: thư trên bàn,Chưa rõ ai đặt"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      300,
      5,
      174,
      118
    ]
  },
  "printCompact": true
});
