makeLesson("S231", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Lớn",
        1
      ],
      [
        "set",
        "Trẻ",
        0
      ],
      [
        "set",
        "Vé lẻ",
        0
      ],
      [
        "set",
        "Vé nhóm",
        0
      ],
      [
        "set",
        "Tiết kiệm",
        0
      ],
      [
        "set",
        "Chọn",
        "Chờ"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Lớn",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Lớn"
            ],
            3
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
        "Trẻ",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Trẻ"
            ],
            1
          ],
          4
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
        "Vé lẻ",
        [
          "+",
          [
            "×",
            [
              "var",
              "Lớn"
            ],
            40
          ],
          [
            "×",
            [
              "var",
              "Trẻ"
            ],
            25
          ]
        ]
      ],
      [
        "set",
        "Vé nhóm",
        [
          "var",
          "Vé lẻ"
        ]
      ],
      [
        "if",
        [
          "và",
          [
            ">",
            [
              "var",
              "Lớn"
            ],
            1
          ],
          [
            ">",
            [
              "var",
              "Trẻ"
            ],
            1
          ]
        ],
        [
          [
            "set",
            "Vé nhóm",
            [
              "+",
              100,
              [
                "+",
                [
                  "×",
                  [
                    "-",
                    [
                      "var",
                      "Lớn"
                    ],
                    2
                  ],
                  40
                ],
                [
                  "×",
                  [
                    "-",
                    [
                      "var",
                      "Trẻ"
                    ],
                    2
                  ],
                  25
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "Tiết kiệm",
        [
          "-",
          [
            "var",
            "Vé lẻ"
          ],
          [
            "var",
            "Vé nhóm"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Tiết kiệm"
          ],
          0
        ],
        [
          [
            "set",
            "Chọn",
            "Nhóm"
          ]
        ],
        [
          [
            "set",
            "Chọn",
            "Lẻ"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          [
            "var",
            "Chọn"
          ],
          [
            "join",
            " · ",
            [
              "var",
              "Tiết kiệm"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Lớn",
    "Trẻ",
    "Vé lẻ",
    "Vé nhóm",
    "Tiết kiệm",
    "Chọn"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        4,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Vé nhóm",
        [
          "var",
          "Vé lẻ"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lớn": 2,
    "Trẻ": 2,
    "Vé lẻ": 130,
    "Vé nhóm": 100,
    "Tiết kiệm": 30,
    "Chọn": "Nhóm"
  },
  "hint": "Gói mới:Thử giá gói 110 và so kết quả.",
  "positions": [
    [
      -155,
      -90
    ],
    [
      150,
      -90
    ],
    [
      0,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    30,
    100
  ],
  "layers": [
    3,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ chọn 1–3 người lớn, Xe chọn 0–3 trẻ. Vé lẻ: lớn 40, trẻ 25 (nghìn). Một gói gia đình gồm 2 lớn và 2 trẻ giá 100, người dư mua vé lẻ. Chỉ đủ cả hai mới dùng gói. Bấm Vé để tính phương án, số tiền tiết kiệm.",
    "call": "In phương án ít tiền hơn và phần tiết kiệm",
    "alt": 4,
    "gestures": [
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
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lớn": 2,
          "Trẻ": 2,
          "Vé lẻ": 130,
          "Vé nhóm": 100,
          "Tiết kiệm": 30,
          "Chọn": "Nhóm"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lớn": 3,
          "Trẻ": 3,
          "Vé lẻ": 195,
          "Vé nhóm": 165,
          "Tiết kiệm": 30,
          "Chọn": "Nhóm"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lớn": 1,
          "Trẻ": 3,
          "Vé lẻ": 115,
          "Vé nhóm": 115,
          "Tiết kiệm": 0,
          "Chọn": "Lẻ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lớn": 3,
          "Trẻ": 1,
          "Vé lẻ": 145,
          "Vé nhóm": 145,
          "Tiết kiệm": 0,
          "Chọn": "Lẻ"
        }
      }
    ]
  },
  "varPositions": {
    "Lớn": [
      6,
      6
    ],
    "Trẻ": [
      130,
      6
    ],
    "Vé lẻ": [
      6,
      34
    ],
    "Vé nhóm": [
      130,
      34
    ],
    "Tiết kiệm": [
      6,
      62
    ],
    "Chọn": [
      130,
      62
    ]
  },
  "printCompact": true
});
