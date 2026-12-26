makeLesson("S234", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Màu",
        1
      ],
      [
        "set",
        "Dài",
        5
      ],
      [
        "set",
        "Đỏ",
        0
      ],
      [
        "set",
        "Xanh",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Chọn màu và đoạn"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Màu",
        [
          "-",
          3,
          [
            "var",
            "Màu"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Màu"
          ],
          1
        ],
        [
          [
            "say",
            "Đỏ đầu"
          ]
        ],
        [
          [
            "say",
            "Xanh đầu"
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
        "set",
        "Dài",
        [
          "+",
          5,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Dài"
              ],
              3
            ],
            6
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Đoạn ",
          [
            "var",
            "Dài"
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
        "set",
        "i",
        0
      ],
      [
        "set",
        "Đỏ",
        0
      ],
      [
        "set",
        "Xanh",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        [
          "var",
          "Dài"
        ],
        [
          [
            "add",
            "i",
            1
          ],
          [
            "either",
            [
              "=",
              [
                "mod",
                [
                  "var",
                  "i"
                ],
                2
              ],
              1
            ],
            [
              [
                "set",
                "Mã",
                [
                  "var",
                  "Màu"
                ]
              ]
            ],
            [
              [
                "set",
                "Mã",
                [
                  "-",
                  3,
                  [
                    "var",
                    "Màu"
                  ]
                ]
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Mã"
              ],
              1
            ],
            [
              [
                "add",
                "Đỏ",
                1
              ],
              [
                "push",
                "Đỏ",
                "Dãy"
              ]
            ],
            [
              [
                "add",
                "Xanh",
                1
              ],
              [
                "push",
                "Xanh",
                "Dãy"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Đếm"
      ],
      [
        "say",
        [
          "join",
          "Đỏ ",
          [
            "var",
            "Đỏ"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Đếm"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Xanh"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đếm"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Màu"
          ],
          1
        ],
        [
          [
            "wear",
            "Một"
          ]
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Màu",
    "Dài",
    "i",
    "Đỏ",
    "Xanh",
    "Giờ",
    "Mã"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Mã",
    "Giờ"
  ],
  "bugs": [
    {
      "path": [
        3,
        6,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "mod",
          [
            "var",
            "i"
          ],
          2
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Màu": 1,
    "Dài": 7,
    "Đỏ": 4,
    "Xanh": 3,
    "Giờ": 3,
    "list": "Đỏ,Xanh,Đỏ,Xanh,Đỏ,Xanh,Đỏ",
    "say": "Đỏ 4"
  },
  "hint": "Đảo lẻ/chẵn:Đổi 1 thành 0.",
  "positions": [
    [
      -45,
      -80
    ],
    [
      -130,
      -65
    ],
    [
      140,
      -90
    ],
    [
      165,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    50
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
    "guide": "Bấm Bướm để chọn đỏ hoặc xanh cho vị trí đầu. Bấm Đồng hồ để chọn đoạn 5, 7 hoặc 9 vị trí. Bấm Thẻ số tạo dãy; vị trí lẻ dùng màu đã chọn, vị trí chẵn dùng màu kia. Danh sách và hai bộ đếm hiển thị kết quả.",
    "call": "Đếm từng màu trong đoạn chỉ định",
    "alt": 4,
    "gestures": [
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
          "Màu": 1,
          "Dài": 7,
          "Đỏ": 4,
          "Xanh": 3,
          "Giờ": 3,
          "list": "Đỏ,Xanh,Đỏ,Xanh,Đỏ,Xanh,Đỏ",
          "say": "Đỏ 4"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Màu": 2,
          "Dài": 5,
          "Đỏ": 2,
          "Xanh": 3,
          "Giờ": 3,
          "list": "Xanh,Đỏ,Xanh,Đỏ,Xanh",
          "say": "Đỏ 2"
        }
      },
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
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Màu": 2,
          "Dài": 9,
          "Đỏ": 4,
          "Xanh": 5,
          "Giờ": 5,
          "list": "Xanh,Đỏ,Xanh,Đỏ,Xanh,Đỏ,Xanh,Đỏ,Xanh",
          "say": "Đỏ 4"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      238,
      5,
      105,
      248
    ]
  },
  "dense": true
});
