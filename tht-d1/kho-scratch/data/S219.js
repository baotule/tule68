makeLesson("S219", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "B",
        5
      ],
      [
        "set",
        "D",
        4
      ],
      [
        "send",
        "So"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "B",
        [
          "-",
          11,
          [
            "var",
            "B"
          ]
        ]
      ],
      [
        "send",
        "So"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "D",
        [
          "-",
          9,
          [
            "var",
            "D"
          ]
        ]
      ],
      [
        "send",
        "So"
      ]
    ],
    [
      1,
      [
        "receive",
        "So"
      ],
      [
        "set",
        "Trái",
        [
          "+",
          2,
          [
            "var",
            "B"
          ]
        ]
      ],
      [
        "set",
        "Phải",
        [
          "+",
          3,
          [
            "var",
            "D"
          ]
        ]
      ],
      [
        "go",
        80,
        [
          "+",
          10,
          [
            "×",
            25,
            [
              "-",
              [
                "var",
                "Trái"
              ],
              [
                "var",
                "Phải"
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
            "Trái"
          ],
          [
            "var",
            "Phải"
          ]
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "Cân"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ],
          [
            "say",
            "Lệch"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "B",
    "D",
    "Trái",
    "Phải"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "+",
        4,
        [
          "var",
          "D"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "B": 6,
    "D": 5,
    "Trái": 8,
    "Phải": 8,
    "otherWear": 2,
    "otherY": 10,
    "say": "Cân"
  },
  "hint": "Thêm chấm:Đổi 3 thành 4 ở tổng phải.",
  "positions": [
    [
      -70,
      10
    ],
    [
      80,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36
  ],
  "layers": [
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thẻ trái có 2 chấm và B chấm, thẻ phải có 3 chấm và D chấm. Bấm Thẻ số để đổi B (5/6); bấm Cáo để đổi D (4/5). Mỗi lựa chọn đều tính lại tổng. Cáo nâng/hạ theo độ lệch; hai tổng bằng nhau thì hai thẻ ngang nhau.",
    "call": "Cân ngang khi hai tổng bằng nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "B": 6,
          "D": 5,
          "Trái": 8,
          "Phải": 8,
          "otherWear": 2,
          "otherY": 10,
          "say": "Cân"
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
          "B": 6,
          "D": 4,
          "Trái": 8,
          "Phải": 7,
          "otherY": 35,
          "otherWear": 1,
          "say": "Lệch"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "B": 5,
          "D": 5,
          "Trái": 7,
          "Phải": 8,
          "otherY": -15,
          "otherWear": 1,
          "say": "Lệch"
        }
      }
    ]
  }
});
