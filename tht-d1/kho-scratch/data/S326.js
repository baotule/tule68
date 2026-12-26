makeLesson("S326", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Trang",
        1
      ],
      [
        "set",
        "Dấu",
        0
      ],
      [
        "set",
        "Lệch",
        0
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
        "set",
        "Trang",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Trang"
            ],
            9
          ]
        ]
      ],
      [
        "send",
        "Đọc"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Dấu",
        [
          "var",
          "Trang"
        ]
      ],
      [
        "send",
        "Đọc"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Dấu"
          ],
          0
        ],
        [
          [
            "set",
            "Trang",
            [
              "var",
              "Dấu"
            ]
          ],
          [
            "send",
            "Đọc"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Đọc"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Dấu"
          ],
          0
        ],
        [
          [
            "set",
            "Lệch",
            [
              "-",
              [
                "var",
                "Trang"
              ],
              [
                "var",
                "Dấu"
              ]
            ]
          ],
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "set",
            "Lệch",
            0
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Trang ",
          [
            "var",
            "Trang"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trang",
    "Dấu",
    "Lệch"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Trang",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trang": 2,
    "Dấu": 2,
    "Lệch": 0,
    "thirdWear": 2,
    "say": "Trang 2"
  },
  "hint": "Đổi sách:Thử 12 trang và kiểm khi qua trang cuối.",
  "positions": [
    [
      -145,
      15
    ],
    [
      145,
      10
    ],
    [
      0,
      -25
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ lật trang 1..9, qua 9 về 1. Bấm Cú để đặt dấu ở trang đang đọc. Bấm Sách để trở về đúng dấu, nếu chưa có dấu không đổi trang. Sau khi lật, Lệch là Trang trừ Dấu; khi tìm lại, Lệch=0.",
    "call": "Báo số trang lệch khỏi dấu",
    "alt": 4,
    "gestures": [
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
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Trang": 2,
          "Dấu": 2,
          "Lệch": 0,
          "thirdWear": 2,
          "say": "Trang 2"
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
            "actor": 2
          }
        ],
        "expect": {
          "Trang": 3,
          "Dấu": 0,
          "Lệch": 0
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
            "actor": 1
          }
        ],
        "expect": {
          "Trang": 3,
          "Dấu": 1,
          "Lệch": 2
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
            "actor": 1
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
          "Trang": 3,
          "Dấu": 3,
          "Lệch": 0
        }
      }
    ]
  }
});
