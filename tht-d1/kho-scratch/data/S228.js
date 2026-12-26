makeLesson("S228", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Quả",
        8
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "either",
        [
          "=",
          [
            "costume",
            "number"
          ],
          1
        ],
        [
          [
            "set",
            "Quả",
            8
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "costume",
                "number"
              ],
              2
            ],
            [
              [
                "set",
                "Quả",
                10
              ]
            ],
            [
              [
                "set",
                "Quả",
                13
              ]
            ]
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
        "send",
        "Đóng"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đóng"
      ],
      [
        "set",
        "Còn",
        [
          "var",
          "Quả"
        ]
      ],
      [
        "set",
        "Đầy",
        0
      ],
      [
        "set",
        "Giỏ",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "until",
        [
          "<",
          [
            "var",
            "Còn"
          ],
          5
        ],
        [
          [
            "add",
            "Còn",
            -5
          ],
          [
            "add",
            "Đầy",
            1
          ],
          [
            "add",
            "Giỏ",
            1
          ],
          [
            "push",
            5,
            "Dãy"
          ],
          [
            "go",
            -80,
            -20
          ],
          [
            "glide",
            0.35,
            20,
            -20
          ]
        ]
      ],
      [
        "set",
        "Lẻ",
        [
          "var",
          "Còn"
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Lẻ"
          ],
          0
        ],
        [
          [
            "add",
            "Giỏ",
            1
          ],
          [
            "push",
            [
              "var",
              "Lẻ"
            ],
            "Dãy"
          ],
          [
            "go",
            -80,
            -20
          ],
          [
            "glide",
            0.35,
            20,
            -20
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Ít nhất ",
          [
            "var",
            "Giỏ"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Quả",
    "Đầy",
    "Lẻ",
    "Giỏ",
    "Còn"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Còn"
  ],
  "bugs": [
    {
      "path": [
        3,
        8
      ],
      "kind": "condition",
      "wrong": [
        "if",
        [
          "=",
          [
            "var",
            "Lẻ"
          ],
          0
        ],
        [
          [
            "add",
            "Giỏ",
            1
          ],
          [
            "push",
            [
              "var",
              "Lẻ"
            ],
            "Dãy"
          ],
          [
            "go",
            -80,
            -20
          ],
          [
            "glide",
            0.35,
            20,
            -20
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Quả": 8,
    "Đầy": 1,
    "Lẻ": 3,
    "Giỏ": 2,
    "list": "5,3",
    "x": 20
  },
  "hint": "Giỏ 4:Thử sức chứa 4 và so kết quả.",
  "positions": [
    [
      -80,
      -20
    ],
    [
      170,
      -125
    ],
    [
      100,
      55
    ]
  ],
  "upright": true,
  "sizes": [
    43,
    27,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn thẻ 8, 10 hoặc 13 quả. Mỗi giỏ chứa tối đa 5 quả. Bấm Bạn nhỏ để Giỏ sao đóng từng mẻ 5, nếu còn lẻ thì thêm một giỏ nhỏ. Danh sách ghi số quả từng giỏ. Chờ hết lượt trước khi đổi số quả.",
    "call": "Tính số giỏ ít nhất phải mang",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Quả": 8,
          "Đầy": 1,
          "Lẻ": 3,
          "Giỏ": 2,
          "list": "5,3",
          "x": 20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 1.5
          }
        ],
        "expect": {
          "Quả": 10,
          "Đầy": 2,
          "Lẻ": 0,
          "Giỏ": 2,
          "list": "5,5"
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
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Quả": 13,
          "Đầy": 2,
          "Lẻ": 3,
          "Giỏ": 3,
          "list": "5,5,3"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      170,
      130,
      140
    ]
  },
  "printCompact": true
});
