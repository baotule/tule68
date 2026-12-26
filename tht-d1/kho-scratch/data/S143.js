makeLesson("S143", {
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
        "Gốc",
        60
      ],
      [
        "set",
        "Dịch",
        0
      ],
      [
        "set",
        "Tìm",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        62,
        "Dãy"
      ],
      [
        "push",
        66,
        "Dãy"
      ],
      [
        "push",
        69,
        "Dãy"
      ],
      [
        "say",
        "Câu đã nâng"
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
            "Dịch"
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
                "tempo",
                120
              ],
              [
                "send",
                "Tìm"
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
        "Tìm"
      ],
      [
        "set",
        "Nốt",
        [
          "item",
          1,
          "Dãy"
        ]
      ],
      [
        "note",
        [
          "var",
          "Nốt"
        ],
        0.25
      ],
      [
        "set",
        "Nốt",
        [
          "item",
          2,
          "Dãy"
        ]
      ],
      [
        "note",
        [
          "var",
          "Nốt"
        ],
        0.25
      ],
      [
        "set",
        "Nốt",
        [
          "item",
          3,
          "Dãy"
        ]
      ],
      [
        "note",
        [
          "var",
          "Nốt"
        ],
        0.25
      ],
      [
        "set",
        "Đầu",
        [
          "-",
          [
            "item",
            1,
            "Dãy"
          ],
          [
            "var",
            "Dịch"
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Đầu"
          ],
          [
            "var",
            "Gốc"
          ]
        ],
        [
          [
            "set",
            "Tìm",
            [
              "var",
              "Dịch"
            ]
          ]
        ]
      ],
      [
        "set",
        "Khớp",
        [
          "-",
          [
            "item",
            1,
            "Dãy"
          ],
          [
            "var",
            "Tìm"
          ]
        ]
      ],
      [
        "note",
        [
          "var",
          "Khớp"
        ],
        0.25
      ],
      [
        "note",
        [
          "var",
          "Gốc"
        ],
        0.25
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Khớp"
          ],
          [
            "var",
            "Gốc"
          ]
        ],
        [
          [
            "send",
            "Xong"
          ]
        ],
        [
          [
            "say",
            "Lệch"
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
        "add",
        "Dịch",
        1
      ],
      [
        "say",
        [
          "join",
          "Độ ",
          [
            "var",
            "Dịch"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        90,
        40
      ]
    ],
    [
      1,
      [
        "receive",
        "Xong"
      ],
      [
        "say",
        "Hai nốt đầu"
      ]
    ],
    [
      2,
      [
        "receive",
        "Xong"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Tìm"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Xong"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Tìm"
        ]
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        130,
        -50
      ]
    ],
    [
      4,
      [
        "receive",
        "Xong"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Gốc",
    "Dịch",
    "Đầu",
    "Tìm",
    "Khớp",
    "Nốt",
    "Giờ",
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "Dịch",
    "Nốt"
  ],
  "bugs": [
    {
      "path": [
        0,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Gốc",
        58
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gốc": 60,
    "Tìm": 2,
    "Khớp": 60,
    "Số": 2,
    "Giờ": 2,
    "notes": 5,
    "say": "Hai nốt đầu",
    "list": "62,66,69",
    "tempo": 120
  },
  "hint": "Đổi nốt mở đầu:Đổi Gốc từ 60 thành 58.",
  "positions": [
    [
      -30,
      0
    ],
    [
      90,
      40
    ],
    [
      -140,
      95
    ],
    [
      150,
      105
    ],
    [
      130,
      -50
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    25,
    24,
    36
  ],
  "layers": [
    5,
    4,
    2,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để chọn độ dịch, rồi bấm Nốt nhạc. Hai lần là độ dịch 2, nốt đầu về 60 và hai nốt mở đầu trùng. Một lần thì lệch. Chưa chọn thì chưa nghe.",
    "call": "Hai nốt đầu vang trùng nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Gốc": 60,
          "Dịch": 2,
          "Tìm": 2,
          "Khớp": 60,
          "Số": 2,
          "Giờ": 2,
          "notes": 5,
          "say": "Hai nốt đầu",
          "list": "62,66,69",
          "tempo": 120
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Gốc": 60,
          "Dịch": 1,
          "Tìm": 0,
          "Khớp": 62,
          "Số": 0,
          "Giờ": 0,
          "notes": 5,
          "say": "Lệch",
          "list": "62,66,69",
          "tempo": 120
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
          "Gốc": 60,
          "Dịch": 0,
          "Tìm": 0,
          "notes": 0,
          "say": "Chưa chọn",
          "list": "62,66,69"
        }
      }
    ]
  },
  "printBreak": {
    "2": 8
  },
  "music": true
});
