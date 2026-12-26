makeLesson("S076", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Chọn",
        1
      ],
      [
        "set",
        "Câu",
        [
          "item",
          1,
          "CâuHỏi"
        ]
      ],
      [
        "set",
        "Từ",
        ""
      ],
      [
        "set",
        "Đáp",
        ""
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
          [
            "mod",
            [
              "var",
              "Chọn"
            ],
            3
          ],
          1
        ]
      ],
      [
        "set",
        "Câu",
        [
          "item",
          [
            "var",
            "Chọn"
          ],
          "CâuHỏi"
        ]
      ],
      [
        "say",
        [
          "var",
          "Câu"
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "say",
        [
          "var",
          "Câu"
        ]
      ],
      [
        "wait",
        0.8
      ],
      [
        "say",
        ""
      ],
      [
        "send",
        "Đáp"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đáp"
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
        "Đáp"
      ],
      [
        "set",
        "Từ",
        ""
      ],
      [
        "set",
        "i",
        [
          "strLen",
          [
            "var",
            "Câu"
          ]
        ]
      ],
      [
        "until",
        [
          "hoặc",
          [
            "=",
            [
              "var",
              "i"
            ],
            0
          ],
          [
            "=",
            [
              "letter",
              [
                "var",
                "i"
              ],
              [
                "var",
                "Câu"
              ]
            ],
            " "
          ]
        ],
        [
          [
            "set",
            "Từ",
            [
              "join",
              [
                "letter",
                [
                  "var",
                  "i"
                ],
                [
                  "var",
                  "Câu"
                ]
              ],
              [
                "var",
                "Từ"
              ]
            ]
          ],
          [
            "add",
            "i",
            -1
          ]
        ]
      ],
      [
        "set",
        "Đáp",
        [
          "join",
          [
            "var",
            "Từ"
          ],
          " - mình sẽ kể cho bạn!"
        ]
      ],
      [
        "say",
        [
          "var",
          "Đáp"
        ]
      ]
    ]
  ],
  "vars": [
    "Chọn",
    "Câu",
    "i",
    "Từ",
    "Đáp"
  ],
  "lists": {
    "CâuHỏi": [
      "Bạn thích đọc sách",
      "Bạn có thích toán",
      "Bạn chơi cùng ai"
    ]
  },
  "hiddenVars": [
    "Câu",
    "Đáp",
    "i"
  ],
  "bugs": [
    {
      "path": [
        4,
        4,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Từ",
        [
          "join",
          [
            "var",
            "Từ"
          ],
          [
            "letter",
            [
              "var",
              "i"
            ],
            [
              "var",
              "Câu"
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chọn": 1,
    "Từ": "sách",
    "Đáp": "sách - mình sẽ kể cho bạn!",
    "say": "sách - mình sẽ kể cho bạn!"
  },
  "hint": "Câu mới:Thay một câu hỏi trong danh sách và kiểm từ cuối.",
  "positions": [
    [
      -125,
      -60
    ],
    [
      115,
      -60
    ],
    [
      0,
      95
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    32,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Lá thư để đổi câu hỏi; bấm Bạn nhỏ đọc câu. Bạn đồng hành dò từ cuối bằng cách đi lùi từ ký tự cuối đến dấu cách, rồi mở lời đáp bằng từ đó. Thử ba câu, không gõ sẵn từ cuối.",
    "call": "Đọc đoạn đối thoại nối từ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Chọn": 1,
          "Từ": "sách",
          "Đáp": "sách - mình sẽ kể cho bạn!",
          "say": "sách - mình sẽ kể cho bạn!"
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
            "delay": 1.4
          }
        ],
        "expect": {
          "Chọn": 2,
          "Từ": "toán",
          "Đáp": "toán - mình sẽ kể cho bạn!"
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
            "actor": 0
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Chọn": 3,
          "Từ": "ai",
          "Đáp": "ai - mình sẽ kể cho bạn!"
        }
      }
    ]
  },
  "printCompact": true
});
