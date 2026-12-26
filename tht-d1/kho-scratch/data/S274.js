makeLesson("S274", {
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
        "Cân",
        4
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Thiếu",
        0
      ],
      [
        "set",
        "Phí",
        0
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        10,
        "Dãy"
      ],
      [
        "push",
        5,
        "Dãy"
      ],
      [
        "push",
        5,
        "Dãy"
      ],
      [
        "say",
        "Dán tem"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "add",
        "i",
        1
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "i"
          ],
          4
        ],
        [
          [
            "add",
            "Tổng",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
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
        "either",
        [
          "=",
          [
            "var",
            "i"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa dán"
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
                "Tính"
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
        "Tính"
      ],
      [
        "set",
        "Phí",
        [
          "×",
          [
            "var",
            "Cân"
          ],
          6
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Tổng"
          ],
          [
            "var",
            "Phí"
          ]
        ],
        [
          [
            "set",
            "Thiếu",
            [
              "-",
              [
                "var",
                "Phí"
              ],
              [
                "var",
                "Tổng"
              ]
            ]
          ],
          [
            "send",
            "Thiếu"
          ]
        ],
        [
          [
            "say",
            "Đủ tem"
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
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Thiếu"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        [
          "join",
          "Thiếu ",
          [
            "var",
            "Thiếu"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Thiếu"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Thiếu"
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Cân",
    "Tổng",
    "Thiếu",
    "Phí",
    "i",
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i"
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
        "Cân",
        6
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -60,
    "startX": -60,
    "Cân": 4,
    "Tổng": 20,
    "Phí": 24,
    "Thiếu": 4,
    "Số": 4,
    "i": 3,
    "Khóa": 1,
    "say": "Thiếu 4",
    "list": "10,5,5"
  },
  "hint": "Cân thành 6:Đổi Cân từ 4 thành 6.",
  "positions": [
    [
      -60,
      30
    ],
    [
      110,
      20
    ],
    [
      10,
      -20
    ],
    [
      -60,
      -70
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    70,
    80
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
    "guide": "Bấm Tem để dán lần lượt 10, 5 và 5, rồi bấm Bạn nhỏ. Ba tem thì thiếu 4. Hai tem thì thiếu 9. Chưa dán thì bạn nhắc.",
    "call": "Thư hiện số tiền tem còn thiếu",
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
            "actor": 0
          }
        ],
        "expect": {
          "x": -60,
          "startX": -60,
          "Cân": 4,
          "Tổng": 20,
          "Phí": 24,
          "Thiếu": 4,
          "Số": 4,
          "i": 3,
          "Khóa": 1,
          "say": "Thiếu 4",
          "list": "10,5,5"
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
          "x": -60,
          "startX": -60,
          "Cân": 4,
          "Tổng": 15,
          "Phí": 24,
          "Thiếu": 9,
          "Số": 9,
          "i": 2,
          "Khóa": 1,
          "say": "Thiếu 9",
          "list": "10,5,5"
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
          "x": -60,
          "startX": -60,
          "Cân": 4,
          "Tổng": 0,
          "Phí": 0,
          "Thiếu": 0,
          "Số": 0,
          "i": 0,
          "Khóa": 0,
          "say": "Chưa dán",
          "list": "10,5,5"
        }
      }
    ]
  }
});
