makeLesson("S241", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Trang cuối",
        9
      ],
      [
        "set",
        "Một chữ",
        0
      ],
      [
        "set",
        "Hai chữ",
        0
      ],
      [
        "set",
        "Ba chữ",
        0
      ],
      [
        "set",
        "Tổng chữ",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "i",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "i"
            ],
            5
          ]
        ]
      ],
      [
        "set",
        "Trang cuối",
        [
          "item",
          [
            "var",
            "i"
          ],
          "Trang"
        ]
      ],
      [
        "send",
        "Chờ"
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
        "Chờ"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Tính"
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
        "Một chữ",
        [
          "var",
          "Trang cuối"
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Một chữ"
          ],
          9
        ],
        [
          [
            "set",
            "Một chữ",
            9
          ]
        ]
      ],
      [
        "set",
        "Hai chữ",
        0
      ],
      [
        "set",
        "Ba chữ",
        0
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Trang cuối"
          ],
          9
        ],
        [
          [
            "set",
            "Hai chữ",
            [
              "-",
              [
                "var",
                "Trang cuối"
              ],
              9
            ]
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Trang cuối"
          ],
          99
        ],
        [
          [
            "set",
            "Hai chữ",
            90
          ],
          [
            "set",
            "Ba chữ",
            [
              "-",
              [
                "var",
                "Trang cuối"
              ],
              99
            ]
          ]
        ]
      ],
      [
        "set",
        "Tổng chữ",
        [
          "+",
          [
            "+",
            [
              "var",
              "Một chữ"
            ],
            [
              "×",
              2,
              [
                "var",
                "Hai chữ"
              ]
            ]
          ],
          [
            "×",
            3,
            [
              "var",
              "Ba chữ"
            ]
          ]
        ]
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "1 chữ: ",
          [
            "var",
            "Một chữ"
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "2 chữ: ",
          [
            "var",
            "Hai chữ"
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "3 chữ: ",
          [
            "var",
            "Ba chữ"
          ]
        ],
        "Dãy"
      ],
      [
        "say",
        [
          "join",
          "Tổng ",
          [
            "var",
            "Tổng chữ"
          ]
        ]
      ],
      [
        "send",
        "Mở"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mở"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Trang cuối",
    "Một chữ",
    "Hai chữ",
    "Ba chữ",
    "Tổng chữ",
    "i"
  ],
  "lists": {
    "Trang": [
      9,
      10,
      99,
      100,
      123
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        5,
        8,
        2,
        1,
        2
      ],
      "kind": "variable",
      "wrong": [
        "×",
        1,
        [
          "var",
          "Hai chữ"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trang cuối": 10,
    "Một chữ": 9,
    "Hai chữ": 1,
    "Ba chữ": 0,
    "Tổng chữ": 11,
    "list": "1 chữ: 9,2 chữ: 1,3 chữ: 0",
    "thirdWear": 2
  },
  "hint": "Thêm nhóm:Thử trang 1000 rồi thêm nhóm bốn chữ số.",
  "positions": [
    [
      -165,
      -100
    ],
    [
      145,
      -124
    ],
    [
      0,
      -65
    ],
    [
      0,
      105
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    27,
    72,
    95
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ Trang cuối chọn 9,10,99,100,123. Bấm Bạn nhỏ: đếm số trang 1 chữ số (tối đa 9), 2 chữ số (tối đa 90), 3 chữ số (trên 99). Sách mở, Dãy ghi ba nhóm và Cú báo tổng chữ số cần in. Đổi trang cuối và tính lại, không đếm từng chữ số thủ công.",
    "call": "Hiện số chữ số cần in từ trang đầu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trang cuối": 10,
          "Một chữ": 9,
          "Hai chữ": 1,
          "Ba chữ": 0,
          "Tổng chữ": 11,
          "list": "1 chữ: 9,2 chữ: 1,3 chữ: 0",
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trang cuối": 9,
          "Một chữ": 9,
          "Hai chữ": 0,
          "Ba chữ": 0,
          "Tổng chữ": 9
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trang cuối": 99,
          "Một chữ": 9,
          "Hai chữ": 90,
          "Ba chữ": 0,
          "Tổng chữ": 189
        }
      },
      {
        "kind": "timeline",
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
            "actor": 1
          }
        ],
        "expect": {
          "Trang cuối": 100,
          "Một chữ": 9,
          "Hai chữ": 90,
          "Ba chữ": 1,
          "Tổng chữ": 192
        }
      },
      {
        "kind": "timeline",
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
            "actor": 1
          }
        ],
        "expect": {
          "Trang cuối": 123,
          "Một chữ": 9,
          "Hai chữ": 90,
          "Ba chữ": 24,
          "Tổng chữ": 261
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      308,
      150,
      160,
      108
    ]
  },
  "varPositions": {
    "Trang cuối": [
      6,
      6
    ],
    "Một chữ": [
      6,
      34
    ],
    "Hai chữ": [
      6,
      62
    ],
    "Ba chữ": [
      6,
      90
    ],
    "Tổng chữ": [
      6,
      118
    ]
  },
  "printCompact": true
});
