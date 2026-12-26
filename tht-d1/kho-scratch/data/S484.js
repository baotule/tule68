makeLesson("S484", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      1,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "A",
        7
      ],
      [
        "set",
        "B",
        8
      ],
      [
        "set",
        "C",
        0
      ],
      [
        "set",
        "Cần",
        5
      ],
      [
        "set",
        "Báo",
        "Chọn"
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
        "set",
        "A",
        [
          "mod",
          [
            "+",
            [
              "var",
              "A"
            ],
            1
          ],
          10
        ]
      ],
      [
        "send",
        "Sửa"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "B",
        [
          "mod",
          [
            "+",
            [
              "var",
              "B"
            ],
            1
          ],
          10
        ]
      ],
      [
        "send",
        "Sửa"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "C",
        [
          "mod",
          [
            "+",
            [
              "var",
              "C"
            ],
            1
          ],
          10
        ]
      ],
      [
        "send",
        "Sửa"
      ]
    ],
    [
      1,
      [
        "receive",
        "Sửa"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "set",
        "Báo",
        "Chọn"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Cần",
        [
          "mod",
          [
            "+",
            [
              "var",
              "A"
            ],
            [
              "var",
              "B"
            ]
          ],
          10
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "C"
          ],
          [
            "var",
            "Cần"
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Mở"
          ],
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "set",
            "Báo",
            [
              "join",
              "C = ",
              [
                "var",
                "Cần"
              ]
            ]
          ],
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "C",
    "Cần",
    "Báo"
  ],
  "lists": {},
  "hiddenVars": [
    "Cần"
  ],
  "bugs": [
    {
      "path": [
        7,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "mod",
        [
          "-",
          [
            "var",
            "A"
          ],
          [
            "var",
            "B"
          ]
        ],
        10
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 7,
    "B": 8,
    "C": 0,
    "Cần": 5,
    "Báo": "C = 5",
    "otherWear": 1
  },
  "hint": "Mã khác:Thử tổng có phần dư 0 rồi kiểm Ổ khóa.",
  "positions": [
    [
      -155,
      -100
    ],
    [
      155,
      -100
    ],
    [
      -120,
      15
    ],
    [
      0,
      15
    ],
    [
      120,
      15
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    34,
    85,
    85,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba ô A/B/C có chữ số 0–9, bấm từng ô để tăng một (sau 9 về 0). Ban đầu 7,8,0. Bấm Ổ khóa: cần C bằng phần dư của A+B khi chia 10. Khớp thì mở, sai báo đúng số cần thay ở ô C; chọn lại được. Thẻ số đặt lại.",
    "call": "Khóa chỉ ô sai và số cần thay",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": 7,
          "B": 8,
          "C": 0,
          "Cần": 5,
          "Báo": "C = 5",
          "otherWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": 7,
          "B": 8,
          "C": 5,
          "Cần": 5,
          "Báo": "Mở",
          "otherWear": 2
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
            "actor": 1
          }
        ],
        "expect": {
          "A": 8,
          "B": 9,
          "C": 0,
          "Cần": 7,
          "Báo": "C = 7"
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
          "A": 7,
          "B": 0,
          "C": 0,
          "Cần": 7,
          "Báo": "C = 7"
        }
      }
    ]
  },
  "printCompact": true
});
