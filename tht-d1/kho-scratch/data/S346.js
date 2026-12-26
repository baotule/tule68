makeLesson("S346", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Bó",
        1
      ],
      [
        "set",
        "Cần đỏ",
        2
      ],
      [
        "set",
        "Cần vàng",
        1
      ],
      [
        "set",
        "Cần tím",
        1
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Bó",
        [
          "-",
          3,
          [
            "var",
            "Bó"
          ]
        ]
      ],
      [
        "set",
        "Cần đỏ",
        [
          "-",
          3,
          [
            "var",
            "Bó"
          ]
        ]
      ],
      [
        "set",
        "Cần vàng",
        [
          "var",
          "Bó"
        ]
      ],
      [
        "set",
        "Cần tím",
        [
          "var",
          "Bó"
        ]
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      5,
      [
        "click"
      ],
      [
        "send",
        "Xóa"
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
        "Đỏ",
        0
      ],
      [
        "set",
        "Vàng",
        0
      ],
      [
        "set",
        "Tím",
        0
      ],
      [
        "set",
        "Thừa",
        0
      ],
      [
        "set",
        "Thừa đỏ",
        0
      ],
      [
        "set",
        "Thừa vàng",
        0
      ],
      [
        "set",
        "Thừa tím",
        0
      ],
      [
        "set",
        "Thiếu",
        [
          "+",
          [
            "+",
            [
              "var",
              "Cần đỏ"
            ],
            [
              "var",
              "Cần vàng"
            ]
          ],
          [
            "var",
            "Cần tím"
          ]
        ]
      ],
      [
        "set",
        "Đủ",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        ""
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Đỏ"
          ],
          [
            "var",
            "Cần đỏ"
          ]
        ],
        [
          [
            "add",
            "Đỏ",
            1
          ],
          [
            "add",
            "Thiếu",
            -1
          ]
        ],
        [
          [
            "add",
            "Thừa",
            1
          ],
          [
            "add",
            "Thừa đỏ",
            1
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
        "either",
        [
          "<",
          [
            "var",
            "Vàng"
          ],
          [
            "var",
            "Cần vàng"
          ]
        ],
        [
          [
            "add",
            "Vàng",
            1
          ],
          [
            "add",
            "Thiếu",
            -1
          ]
        ],
        [
          [
            "add",
            "Thừa",
            1
          ],
          [
            "add",
            "Thừa vàng",
            1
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
        "either",
        [
          "<",
          [
            "var",
            "Tím"
          ],
          [
            "var",
            "Cần tím"
          ]
        ],
        [
          [
            "add",
            "Tím",
            1
          ],
          [
            "add",
            "Thiếu",
            -1
          ]
        ],
        [
          [
            "add",
            "Thừa",
            1
          ],
          [
            "add",
            "Thừa tím",
            1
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
        "wipe",
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          [
            "join",
            "Đỏ thiếu ",
            [
              "-",
              [
                "var",
                "Cần đỏ"
              ],
              [
                "var",
                "Đỏ"
              ]
            ]
          ],
          [
            "join",
            " / thừa ",
            [
              "var",
              "Thừa đỏ"
            ]
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          [
            "join",
            "Vàng thiếu ",
            [
              "-",
              [
                "var",
                "Cần vàng"
              ],
              [
                "var",
                "Vàng"
              ]
            ]
          ],
          [
            "join",
            " / thừa ",
            [
              "var",
              "Thừa vàng"
            ]
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          [
            "join",
            "Tím thiếu ",
            [
              "-",
              [
                "var",
                "Cần tím"
              ],
              [
                "var",
                "Tím"
              ]
            ]
          ],
          [
            "join",
            " / thừa ",
            [
              "var",
              "Thừa tím"
            ]
          ]
        ],
        "Dãy"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Thiếu"
          ],
          0
        ],
        [
          [
            "set",
            "Đủ",
            1
          ],
          [
            "say",
            "Đủ bó"
          ]
        ],
        [
          [
            "set",
            "Đủ",
            0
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
        ]
      ]
    ]
  ],
  "vars": [
    "Bó",
    "Cần đỏ",
    "Cần vàng",
    "Cần tím",
    "Đỏ",
    "Vàng",
    "Tím",
    "Thừa",
    "Thiếu",
    "Đủ",
    "Thừa đỏ",
    "Thừa vàng",
    "Thừa tím"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Thừa đỏ",
    "Thừa vàng",
    "Thừa tím"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          ">",
          [
            "var",
            "Đỏ"
          ],
          [
            "var",
            "Cần đỏ"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bó": 1,
    "Đỏ": 2,
    "Vàng": 1,
    "Tím": 1,
    "Thừa": 1,
    "Thiếu": 0,
    "Đủ": 1,
    "list": "Đỏ thiếu 0 / thừa 1,Vàng thiếu 0 / thừa 0,Tím thiếu 0 / thừa 0"
  },
  "hint": "Bó C:Thử số lượng 3,2,1.",
  "positions": [
    [
      0,
      -125
    ],
    [
      177,
      -125
    ],
    [
      -120,
      5
    ],
    [
      0,
      5
    ],
    [
      120,
      5
    ],
    [
      82,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    28,
    100,
    100,
    100,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bướm đổi bó A (2 đỏ,1 vàng,1 tím) hoặc B (1 đỏ,2 vàng,2 tím). Bấm từng bông để lấy, không vượt hạn màu; nếu đã đủ màu thì tăng Thừa nhưng không lấy thêm. Ong kiểm số thiếu/thừa riêng từng màu. Xóa giỏ giữ mẫu bó.",
    "call": "Bảng bó hoa hiện màu thiếu và thừa",
    "alt": 4,
    "gestures": [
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
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Bó": 1,
          "Đỏ": 2,
          "Vàng": 1,
          "Tím": 1,
          "Thừa": 1,
          "Thiếu": 0,
          "Đủ": 1,
          "list": "Đỏ thiếu 0 / thừa 1,Vàng thiếu 0 / thừa 0,Tím thiếu 0 / thừa 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đỏ": 1,
          "Vàng": 0,
          "Tím": 1,
          "Thiếu": 2,
          "Đủ": 0,
          "list": "Đỏ thiếu 1 / thừa 0,Vàng thiếu 1 / thừa 0,Tím thiếu 0 / thừa 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Bó": 2,
          "Đỏ": 1,
          "Vàng": 2,
          "Tím": 2,
          "Thiếu": 0,
          "Đủ": 1,
          "Thừa": 0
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
            "actor": 5
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đỏ": 0,
          "Vàng": 0,
          "Tím": 0,
          "Thiếu": 4,
          "Thừa": 0,
          "Đủ": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      225,
      195,
      116
    ]
  },
  "varPositions": {
    "Bó": [
      6,
      6
    ],
    "Cần đỏ": [
      6,
      34
    ],
    "Cần vàng": [
      145,
      34
    ],
    "Cần tím": [
      285,
      34
    ],
    "Đỏ": [
      6,
      62
    ],
    "Vàng": [
      145,
      62
    ],
    "Tím": [
      285,
      62
    ],
    "Thừa": [
      6,
      90
    ],
    "Thiếu": [
      145,
      90
    ],
    "Đủ": [
      285,
      90
    ]
  },
  "printCompact": true
});
