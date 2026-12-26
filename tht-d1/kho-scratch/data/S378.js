makeLesson("S378", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tầng",
        1
      ],
      [
        "set",
        "Mật",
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
        "Chữ",
        "A"
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chữ",
        "B"
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      1,
      [
        "receive",
        "Kiểm"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Tầng"
          ],
          4
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Chữ"
              ],
              [
                "item",
                [
                  "var",
                  "Tầng"
                ],
                "Mẫu"
              ]
            ],
            [
              [
                "set",
                "Mật",
                [
                  "join",
                  [
                    "var",
                    "Mật"
                  ],
                  [
                    "var",
                    "Chữ"
                  ]
                ]
              ],
              [
                "add",
                "Tầng",
                1
              ]
            ],
            [
              [
                "set",
                "Mật",
                ""
              ],
              [
                "set",
                "Tầng",
                1
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tầng",
    "Chữ",
    "Mật"
  ],
  "lists": {
    "Mẫu": [
      "A",
      "B",
      "A"
    ]
  },
  "hiddenVars": [
    "Chữ"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        0,
        1,
        2
      ],
      "kind": "variable",
      "wrong": [
        "item",
        1,
        "Mẫu"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tầng": 4,
    "Mật": "ABA"
  },
  "hint": "Mã mới:Đổi Mẫu thành B–A–B.",
  "positions": [
    [
      -160,
      -120
    ],
    [
      160,
      -120
    ],
    [
      -90,
      25
    ],
    [
      90,
      25
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    90,
    90
  ],
  "layers": [
    3,
    3,
    4,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cửa mặt trời là A, cửa trăng là B. Mật mã ba tầng theo gợi ý: A, B, A. Bấm từng chữ đúng để ghép Mật và qua tầng; sai xóa Mật và về tầng 1. Tầng 4 nghĩa là ba khóa đã mở.",
    "call": "Ba khóa mở khi đọc đúng thứ tự",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tầng": 4,
          "Mật": "ABA"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tầng": 1,
          "Mật": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Tầng": 3,
          "Mật": "AB"
        }
      },
      {
        "kind": "timeline",
        "steps": [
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
            "actor": 2
          }
        ],
        "expect": {
          "Tầng": 2,
          "Mật": "A"
        }
      }
    ]
  }
});
